"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { expansionPrice, PRODUCTS } from "@/data/products";
import { Product } from "@/types";

function CheckoutProductImage({
  product,
}: {
  product: Product;
}) {
  const [src, setSrc] = useState(product.image);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(product.image);
    setFailed(false);
  }, [product.id, product.image]);

  const catalogImage = PRODUCTS.find((item) => item.id === product.id)?.image;

  if (failed) {
    return (
      <span
        aria-label={`${product.name} image unavailable`}
        className="material-symbols-outlined text-2xl text-[#7a7d78]"
      >
        inventory_2
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={product.name}
      width={60}
      height={60}
      className="max-h-full max-w-full object-contain"
      onError={() => {
        if (catalogImage && src !== catalogImage) setSrc(catalogImage);
        else setFailed(true);
      }}
    />
  );
}

const CITY_PROVINCE: Record<string, string> = {
  Karachi: "Sindh",
  Lahore: "Punjab",
  Islamabad: "Islamabad Capital",
  Rawalpindi: "Punjab",
  Peshawar: "Khyber Pakhtunkhwa",
  Multan: "Punjab",
  Faisalabad: "Punjab",
  Quetta: "Balochistan",
  Sialkot: "Punjab",
  Gujranwala: "Punjab",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, isLoaded, subtotal, total, discount, promoCode } = useCart();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const [step, setStep] = useState<1 | 2>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draftOrderId, setDraftOrderId] = useState<string | null>(null);
  const [isDraftSaving, setIsDraftSaving] = useState(false);
  const draftRequestRef = useRef<string | null>(null);
  const cartSignature = items.map((item) => `${item.product.id}:${item.quantity}:${item.expansionTier ?? 0}`).sort().join("|");

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    whatsapp: "",
    city: "Karachi",
    province: "Sindh",
    address: "",
    postalCode: "",
    paymentMethod: "whatsapp" as const,
  });

  // Auto-fill if user is logged in
  useEffect(() => {
    if (user) {
      // Deferred so autofill doesn't cascade inside the effect.
      queueMicrotask(() =>
        setFormData((prev) => ({
          ...prev,
          fullName: prev.fullName || user.name || "",
          email: prev.email || user.email || "",
          phone: prev.phone || user.phone || "",
          city: user.defaultShipping?.city || prev.city,
          province: user.defaultShipping?.province || prev.province,
          address: user.defaultShipping?.address || prev.address,
          postalCode: user.defaultShipping?.postalCode || prev.postalCode,
        }))
      );
    }
  }, [user]);

  // Save one Pending order as soon as an authenticated customer opens checkout,
  // even if they leave before completing the contact form.
  useEffect(() => {
    if (!isLoaded || authLoading || !user || !items.length || !cartSignature) return;
    const storageKey = `wattqila-checkout:${user.id}:${cartSignature}`;
    if (draftRequestRef.current === storageKey) return;
    draftRequestRef.current = storageKey;
    setIsDraftSaving(true);

    void (async () => {
      try {
        const cachedOrderId = sessionStorage.getItem(`${storageKey}:order`);
        if (cachedOrderId) {
          const existingResponse = await fetch(`/api/orders?id=${encodeURIComponent(cachedOrderId)}`, { cache: "no-store" });
          if (existingResponse.ok) {
            const existingData = await existingResponse.json();
            if (existingData.order?.status === "Pending" && existingData.order?.checkoutDraft) {
              setDraftOrderId(existingData.order.id);
              return;
            }
          }
          sessionStorage.removeItem(`${storageKey}:order`);
        }

        let checkoutKey = sessionStorage.getItem(`${storageKey}:key`);
        if (!checkoutKey) {
          checkoutKey = window.crypto.randomUUID();
          sessionStorage.setItem(`${storageKey}:key`, checkoutKey);
        }
        const response = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            intent: "draft",
            checkoutKey,
            paymentMethod: "whatsapp",
            items: items.map((item) => ({
              productId: item.product.id,
              quantity: item.quantity,
              expansionTier: item.expansionTier ?? 0,
            })),
          }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not save your pending checkout");
        setDraftOrderId(data.order.id);
        sessionStorage.setItem(`${storageKey}:order`, data.order.id);
      } catch (draftError) {
        draftRequestRef.current = null;
        setError((draftError as Error).message || "Could not save your pending checkout");
      } finally {
        setIsDraftSaving(false);
      }
    })();
  }, [isLoaded, authLoading, user, cartSignature]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) ||
      formData.phone.replace(/\D/g, "").length < 7 ||
      !formData.address.trim()
    ) {
      setError("Please enter your name, a valid email and WhatsApp number, and your address.");
      return;
    }
    setError(null);
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const confirmOnWhatsApp = submitter?.dataset.intent === "whatsapp";
    const whatsappWindow = confirmOnWhatsApp ? window.open("about:blank", "_blank") : null;
    setIsSubmitting(true);
    setError(null);

    try {
      const orderItems = items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image,
        expansionTier: item.expansionTier ?? 0,
      }));

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: draftOrderId || undefined,
          items: orderItems,
          shipping: {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            city: formData.city,
            address: formData.address,
            province: formData.province,
            postalCode: formData.postalCode,
          },
          paymentMethod: formData.paymentMethod,
          promoCode: promoCode || undefined,
          userId: user?.id || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to process order");
      }

      let savedOrder = data.order;
      try {
        sessionStorage.setItem("latest_order", JSON.stringify(savedOrder));
      } catch {
        // The receipt page can reload the order through its access cookie.
      }
      if (confirmOnWhatsApp) {
        try {
          const confirmResponse = await fetch(`/api/orders/${encodeURIComponent(savedOrder.id)}/confirm`, {
            method: "POST",
          });
          const confirmation = await confirmResponse.json();
          if (!confirmResponse.ok) throw new Error(confirmation.error || "Could not confirm the order");
          savedOrder = confirmation.order;
          try {
            sessionStorage.setItem("latest_order", JSON.stringify(savedOrder));
          } catch {
            // Continue to the receipt; it can reload the confirmed order.
          }
          if (whatsappWindow && confirmation.whatsappUrl) {
            whatsappWindow.location.href = confirmation.whatsappUrl;
          }
        } catch {
          // The order already exists as pending. Let the receipt page offer a safe retry.
          if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
        }
      }

      // The success page clears the cart once navigation has completed; clearing
      // here would immediately re-render this page into its empty-cart state.
      router.push(`/order-success?orderId=${savedOrder.id}`);
    } catch (err) {
      if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
      setError((err as Error).message || "An unexpected error occurred");
      setIsSubmitting(false);
    }
  };

  const stepper = [
    { n: "01", label: "Cart", state: "done" },
    { n: "02", label: "Details", state: step === 1 ? "active" : "done" },
    { n: "03", label: "Order Review", state: step === 2 ? "active" : "upcoming" },
    { n: "04", label: "Confirmation", state: "upcoming" },
  ];

  if (!isLoaded) {
    return (
      <main role="status" className="flex min-h-[70vh] w-full items-center justify-center bg-[#f9faf7] px-4 pt-20 text-center text-[13px] text-[#6b6e70] lg:pt-0">
        Checking your saved cart…
      </main>
    );
  }

  if (authLoading) {
    return <main role="status" className="flex min-h-[70vh] items-center justify-center bg-[#f9faf7] px-4 text-sm text-[#6b6e70]">Checking your account…</main>;
  }

  if (!isAuthenticated || !user) {
    const next = encodeURIComponent("/checkout");
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f9faf7] px-5 pt-20 text-center">
        <span className="material-symbols-outlined text-4xl text-[#4d6700]">account_circle</span>
        <h1 className="mt-4 text-2xl font-semibold text-[#191c1b]">Sign in to continue</h1>
        <p className="mt-2 max-w-md text-sm leading-6 text-[#6b6e70]">Checkout uses the phone number saved in your WATTQILA profile, so you need an account to place an order.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={`/account/login?next=${next}`} className="inline-flex h-11 items-center rounded-lg bg-[#bcf511] px-5 text-sm font-semibold text-[#151f00]">Sign in</Link>
          <Link href={`/account/register?next=${next}`} className="inline-flex h-11 items-center rounded-lg border border-[#c5c6ca] px-5 text-sm font-semibold text-[#191c1b]">Create account</Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[70vh] w-full flex-col items-center justify-center bg-[#f9faf7] px-4 pt-20 text-center lg:pt-0">
        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#f3f4f1] text-[#6b6e70]">
          <span className="material-symbols-outlined text-[36px]">shopping_bag</span>
        </div>
        <h1 className="mt-6 text-[22px] font-semibold text-[#191c1b]">Your Cart is Empty</h1>
        <p className="mt-2 max-w-md text-[13px] leading-5 text-[#6b6e70]">
          You need at least one power station or accessory in your cart before proceeding to checkout.
        </p>
        <Link
          href="/power-stations"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-[#bcf511] px-7 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#b9f208]"
        >
          Explore Power Stations
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </Link>
      </main>
    );
  }

  const summaryContent = (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-3">
        <h3 className="text-[14px] font-semibold text-[#191c1b]">
          Order Summary ({items.reduce((acc, i) => acc + i.quantity, 0)} Items)
        </h3>
        <span className="rounded-full bg-[#f3f4f1] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
          Secure
        </span>
      </div>

      <div className="max-h-[340px] space-y-4 overflow-y-auto pr-1">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="flex items-center gap-3 border-b border-[#c5c6ca]/20 pb-3"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#c5c6ca]/30 bg-[#f9faf7] p-1">
              <CheckoutProductImage product={item.product} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold text-[#191c1b]">{item.product.name}</p>
              <div className="mt-1 flex items-center gap-2 text-[11px] text-[#6b6e70]">
                <span>Qty: {item.quantity}</span>
                <span>•</span>
                <span className="font-semibold text-[#191c1b]">
                  PKR {((item.product.price + expansionPrice(item.expansionTier ?? 0)) * item.quantity).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 border-t border-[#c5c6ca]/30 pt-2 text-[12px]">
        <div className="flex justify-between text-[#6b6e70]">
          <span>Hardware Subtotal</span>
          <span className="font-semibold text-[#191c1b]">PKR {subtotal.toLocaleString()}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-[#4d6700]">
            <span>Promo Discount ({promoCode})</span>
            <span className="font-bold">- PKR {discount.toLocaleString()}</span>
          </div>
        )}
        <div className="flex justify-between text-[#6b6e70]">
          <span>GST &amp; Duties</span>
          <span className="font-semibold text-[#191c1b]">Included</span>
        </div>
        <div className="flex items-baseline justify-between border-t border-[#c5c6ca]/30 pt-3">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
              Order Total
            </span>
            <span className="text-[11px] text-[#6b6e70]">Inclusive of all local duties</span>
          </span>
          <span className="text-[24px] font-bold tracking-tight text-[#191c1b]">
            PKR {total.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile checkout header */}
      <div className="fixed inset-x-0 top-0 z-[60] flex h-16 items-center justify-between border-b border-[#c5c6ca]/30 bg-[#f9faf7]/90 px-margin-mobile backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => (step === 1 ? router.push("/cart") : setStep(1))}
            aria-label={step === 1 ? "Back to cart" : "Back to contact details"}
            className="flex h-11 w-11 items-center justify-center -ml-2 text-[#191c1b]"
          >
            <span className="material-symbols-outlined text-[22px]">arrow_back</span>
          </button>
          <img
            src="/images/brand/wattqila-logo-512.png"
            alt="WATTQILA"
            className="h-8 w-auto object-contain"
          />
          <span className="text-[13px] font-bold text-[#191c1b]">Checkout</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edeeeb] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">
          <span className="material-symbols-outlined text-[14px]">verified_user</span>
          SSL Secure
        </span>
      </div>

      <main className="min-h-screen w-full bg-[#f9faf7] pb-28 lg:pb-20">
        {/* Desktop secure ribbon */}
        <div className="hidden border-b border-[#c5c6ca]/30 bg-[#191c1b] text-white lg:block">
          <div className="mx-auto flex h-9 max-w-[1360px] items-center justify-between px-margin text-[10px] font-semibold uppercase tracking-[0.08em]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#b9f208]" />
              256-Bit SSL Encrypted Checkout Active
            </span>
            <span className="text-white/50">Secure Checkout Flow</span>
          </div>
        </div>

        {/* Header + stepper */}
        <section data-motion-reveal className="border-b border-[#c5c6ca]/30 bg-white pt-16 lg:pt-0">
          <div className="mx-auto max-w-[1360px] wq-gutter py-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">
                  Secure Checkout
                </p>
                <h1 className="mt-1 text-[28px] font-semibold leading-9 tracking-[-0.02em] text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
                  {step === 1 ? "Contact & Order Details" : "Review & Confirm Order"}
                </h1>
                <p className="mt-1 text-[13px] leading-5 text-[#6b6e70]">
                  {step === 1
                    ? "Enter your regional address and choose a verified transit speed for high-output power equipment."
                    : "Review your order. There is no online payment; confirm to continue on WhatsApp."}
                </p>
              </div>

              <div className="grid w-full grid-cols-4 gap-2 lg:w-auto lg:min-w-[560px]">
                {stepper.map((item) => (
                  <div key={item.n} className="flex flex-col gap-1.5">
                    <div
                      className={`h-1.5 w-full rounded-full ${
                        item.state === "done"
                          ? "bg-[#000000]"
                          : item.state === "active"
                          ? "bg-[#b9f208]"
                          : "bg-[#e2e3e0]"
                      }`}
                    />
                    <div className="flex items-center gap-1.5">
                      {item.state === "done" && (
                        <span className="material-symbols-outlined text-[14px] text-[#4d6700]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          check_circle
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.08em] ${
                          item.state === "upcoming" ? "text-[#75777a]" : "text-[#191c1b]"
                        }`}
                      >
                        {item.n} {item.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section data-motion-reveal className="w-full wq-section">
          <div className="mx-auto max-w-[1360px] wq-gutter">
            {error && (
              <div className="mb-6 flex items-center gap-2 rounded-lg bg-[#ffdad6] p-4 text-[12px] font-semibold text-[#93000a]">
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{error}</span>
              </div>
            )}

            {/* Mobile summary */}
            {step === 1 && (
              <details className="mb-4 rounded-xl border border-[#c5c6ca]/40 bg-white p-4 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[12px] font-semibold text-[#191c1b]">
                  <span className="inline-flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#4d6700]">shopping_bag</span>
                    Order Summary ({items.reduce((acc, i) => acc + i.quantity, 0)} Items)
                  </span>
                  <span className="font-mono text-[13px]">PKR {total.toLocaleString()}</span>
                </summary>
                <div className="mt-4">{summaryContent}</div>
              </details>
            )}

            <div className="grid grid-cols-1 gap-8 items-start lg:grid-cols-12">
              {/* Form column */}
              <div className="lg:col-span-8">
                {step === 1 ? (
                  <form onSubmit={handleNextStep} className="space-y-6">
                    {/* Order contact details are saved to this order only. */}
                    <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
                      <div className="flex items-center gap-3 border-b border-[#c5c6ca]/30 pb-4">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#000000] text-[12px] font-bold text-white">1</span>
                        <h2 className="text-[16px] font-semibold text-[#191c1b]">Contact Information</h2>
                        <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Step 1 of 2</span>
                      </div>

                      <p className="mt-4 text-xs text-[#6b6e70]">These details are for this order only. Editing them here will not change your account profile.</p>
                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="checkout-fullName" className="mb-1.5 block text-[13px] font-medium text-[#191c1b]">Full name</label>
                          <input id="checkout-fullName" name="fullName" type="text" required maxLength={120} autoComplete="name" value={formData.fullName} onChange={handleChange} className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] px-4 text-[14px] outline-none focus:border-[#000000] focus:bg-white" />
                        </div>
                        <div>
                          <label htmlFor="checkout-email" className="mb-1.5 block text-[13px] font-medium text-[#191c1b]">Email</label>
                          <input id="checkout-email" name="email" type="email" required maxLength={254} autoComplete="email" value={formData.email} onChange={handleChange} className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] px-4 text-[14px] outline-none focus:border-[#000000] focus:bg-white" />
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="checkout-phone" className="mb-1.5 block text-[13px] font-medium text-[#191c1b]">WhatsApp / phone number</label>
                          <input id="checkout-phone" name="phone" type="tel" required maxLength={24} autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="03XX XXXXXXX" className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] px-4 text-[14px] outline-none focus:border-[#000000] focus:bg-white" />
                        </div>
                      </div>
                    </section>

                    {/* Address */}
                    <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
                      <div className="flex items-center gap-3 border-b border-[#c5c6ca]/30 pb-4">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#000000] text-[12px] font-bold text-white">2</span>
                        <h2 className="text-[16px] font-semibold text-[#191c1b]">Your Contact Address</h2>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="md:col-span-2">
                          <label htmlFor="checkout-address" className="mb-1.5 block text-[13px] font-medium text-[#191c1b]">Street Address</label>
                          <textarea
                            name="address"
                            id="checkout-address"
                            required
                            rows={2}
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="House / Apartment #, Street, Phase / Block, Area landmark"
                            className="w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] px-4 py-3 text-[14px] outline-none focus:border-[#000000] focus:bg-white"
                          />
                        </div>

                        <div>
                          <label htmlFor="checkout-city" className="mb-1.5 block text-[13px] font-medium text-[#191c1b]">City</label>
                          <select
                            name="city"
                            id="checkout-city"
                            value={formData.city}
                            onChange={(e) => {
                              const city = e.target.value;
                              setFormData((prev) => ({
                                ...prev,
                                city,
                                province: CITY_PROVINCE[city] ?? prev.province,
                              }));
                            }}
                            className="h-[50px] w-full cursor-pointer rounded-lg border border-[#c5c6ca] bg-white px-4 text-[14px] outline-none focus:border-[#000000]"
                          >
                            <option value="Karachi">Karachi</option>
                            <option value="Lahore">Lahore</option>
                            <option value="Islamabad">Islamabad / Rawalpindi</option>
                            <option value="Rawalpindi">Rawalpindi</option>
                            <option value="Peshawar">Peshawar</option>
                            <option value="Multan">Multan</option>
                            <option value="Faisalabad">Faisalabad</option>
                            <option value="Quetta">Quetta</option>
                            <option value="Sialkot">Sialkot</option>
                            <option value="Gujranwala">Gujranwala</option>
                            <option value="Other">Other City</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="checkout-province" className="mb-1.5 block text-[13px] font-medium text-[#191c1b]">Province</label>
                          <select
                            name="province"
                            id="checkout-province"
                            value={formData.province}
                            onChange={handleChange}
                            className="h-[50px] w-full cursor-pointer rounded-lg border border-[#c5c6ca] bg-white px-4 text-[14px] outline-none focus:border-[#000000]"
                          >
                            <option value="Sindh">Sindh</option>
                            <option value="Punjab">Punjab</option>
                            <option value="Islamabad Capital">Islamabad Capital Territory</option>
                            <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa</option>
                            <option value="Balochistan">Balochistan</option>
                            <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                            <option value="AJK">Azad Jammu &amp; Kashmir</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="checkout-postalCode" className="mb-1.5 block text-[13px] font-medium text-[#191c1b]">Sector / Area / Postal Code</label>
                          <input
                            type="text"
                            name="postalCode"
                            id="checkout-postalCode"
                            value={formData.postalCode}
                            onChange={handleChange}
                            placeholder="75500"
                            className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] px-4 text-[14px] outline-none focus:border-[#000000] focus:bg-white"
                          />
                        </div>
                      </div>
                    </section>

                    <div className="flex items-center justify-between gap-3">
                      <Link
                        href="/cart"
                        className="inline-flex h-11 items-center gap-1.5 text-[12px] font-semibold text-[#6b6e70] transition-colors hover:text-[#191c1b]"
                      >
                        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                        Return to Shopping Cart
                      </Link>
                      <button
                        type="submit"
                        className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#bcf511] px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#b9f208]"
                      >
                        Review & Confirm Order
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <form id="payment-form" onSubmit={handlePlaceOrder} className="space-y-6">
                    {/* Destination */}
                    <section className="flex flex-col gap-4 rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f3f4f1] text-[#4d6700]">
                          <span className="material-symbols-outlined text-[19px]">location_on</span>
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Destination</p>
                          <p className="text-[13px] font-semibold text-[#191c1b]">
                            {user.name} • {user.phone || "Add a number in your profile"}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#6b6e70]">
                            {formData.address || "Address pending"}, {formData.city}, {formData.province}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[#c5c6ca]/50 px-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#4d6700] transition-colors hover:bg-[#f9faf7]"
                      >
                        <span className="material-symbols-outlined text-[16px]">edit</span>
                        Edit Contact Details
                      </button>
                    </section>

                    <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b9f208]/30 text-[#4d6700]">
                          <span className="material-symbols-outlined">chat</span>
                        </span>
                        <div>
                          <h2 className="text-[18px] font-semibold text-[#191c1b]">Confirm through WhatsApp</h2>
                          <p className="mt-1 text-[12px] leading-5 text-[#6b6e70]">
                            No online payment is collected here. Your order is saved as Pending; when you confirm, WhatsApp opens with your contact, contact address, products, quantities, and total ready to send.
                          </p>
                        </div>
                      </div>
                      <div className="mt-5 rounded-lg bg-[#f9faf7] p-4 text-[12px]">
                        <div className="flex justify-between text-[#6b6e70]"><span>Payment</span><span className="font-semibold text-[#191c1b]">Arrange with our team on WhatsApp</span></div>
                        <div className="mt-2 flex justify-between border-t border-[#c5c6ca]/30 pt-2 font-bold text-[#191c1b]"><span>Order total</span><span>PKR {total.toLocaleString()}</span></div>
                      </div>
                      <p className="mt-4 flex items-start gap-2 text-[11px] leading-4 text-[#6b6e70]">
                        <span className="material-symbols-outlined text-[16px] text-[#4d6700]">info</span>
                            Opening checkout saves a Pending order automatically. Opening WhatsApp moves it to Pending Confirmation; an admin confirms it after speaking with you.
                      </p>
                    </section>
                    <div className="hidden items-center justify-between gap-3 lg:flex">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex h-11 items-center gap-1.5 text-[12px] font-semibold text-[#6b6e70] transition-colors hover:text-[#191c1b]"
                      >
                        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                        Back to Contact Details
                      </button>
                      <button
                        type="submit"
                        data-intent="pending"
                        disabled={isSubmitting || isDraftSaving}
                        className="inline-flex h-12 items-center gap-2 rounded-lg border border-[#c5c6ca]/50 bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#191c1b] disabled:opacity-50"
                      >
                        Save as Pending
                      </button>
                      <button
                        type="submit"
                        data-intent="whatsapp"
                        disabled={isSubmitting || isDraftSaving}
                        className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#25D366] px-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#102b18] disabled:opacity-50"
                      >
                        {isDraftSaving ? "Saving checkout..." : isSubmitting ? "Processing..." : "Continue to WhatsApp"}
                        <span className="material-symbols-outlined text-[18px]">chat</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Desktop summary */}
              <div className="hidden lg:col-span-4 lg:block">
                <div className="sticky top-24 space-y-6">
                  <div className="rounded-xl border border-[#c5c6ca]/40 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                    {summaryContent}
                  </div>

                  <div className="space-y-3 rounded-xl border border-[#c5c6ca]/40 bg-[#edeeeb]/60 p-5">
                    {[
                      { icon: "verified_user", label: "Official Hardware Warranty" },
                      { icon: "location_on", label: "Product support" },
                      { icon: "support_agent", label: "Local Engineering Support" },
                      { icon: "lock", label: "WhatsApp Order Confirmation" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2.5 text-[11px] font-semibold text-[#191c1b]">
                        <span className="material-symbols-outlined text-[19px] text-[#4d6700]">{item.icon}</span>
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile sticky order action bar */}
        {step === 2 && (
          <div className="fixed inset-x-0 bottom-16 z-40 flex items-center gap-3 border-t border-[#c5c6ca]/40 bg-[#f9faf7]/95 px-margin-mobile py-3 backdrop-blur-xl lg:hidden">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Order Total</p>
              <p className="text-[17px] font-bold text-[#191c1b]">PKR {total.toLocaleString()}</p>
            </div>
            <button
              type="submit"
              form="payment-form"
              data-intent="pending"
              disabled={isSubmitting || isDraftSaving}
              className="inline-flex h-11 shrink-0 items-center rounded-lg border border-[#c5c6ca]/50 bg-white px-3 text-[10px] font-semibold uppercase tracking-[0.04em] text-[#191c1b] disabled:opacity-50"
            >
              Save Pending
            </button>
            <button
              type="submit"
              form="payment-form"
              data-intent="whatsapp"
              disabled={isSubmitting || isDraftSaving}
              className="inline-flex h-11 shrink-0 items-center gap-1 rounded-lg bg-[#25D366] px-3 text-[10px] font-semibold uppercase tracking-[0.04em] text-[#102b18] disabled:opacity-50"
            >
              {isDraftSaving ? "Saving checkout..." : isSubmitting ? "Processing..." : "Go to WhatsApp"}
              <span className="material-symbols-outlined text-[16px]">chat</span>
            </button>
          </div>
        )}

        {/* Mobile bottom navigation */}
        <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-[#c5c6ca]/40 bg-[#f9faf7]/95 backdrop-blur-xl lg:hidden">
          {[
            { icon: "home", label: "Home", href: "/" },
            { icon: "grid_view", label: "Catalog", href: "/power-stations" },
            { icon: "calculate", label: "Calc", href: "/calculator" },
            { icon: "shopping_bag", label: "Cart", href: "/cart" },
            { icon: "person", label: "Account", href: "/account" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex min-w-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]"
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </main>
    </>
  );
}
