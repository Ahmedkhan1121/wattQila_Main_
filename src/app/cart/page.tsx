"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { expansionCapacity, expansionPrice } from "@/data/products";

export default function CartPage() {
  const {
    items,
    isLoaded,
    updateQuantity,
    removeFromCart,
    subtotal,
    total,
    promoCode,
    applyPromo,
    clearPromo,
    discount,
  } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState<string | null>(null);

  const promoApplied = !!promoCode;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyPromo(promoInput)) {
      setPromoError("That voucher code is not valid.");
      return;
    }
    setPromoError(null);
    setPromoInput("");
  };

  return (
    <>
      {/* Mobile-only cart header */}
      <div className="fixed inset-x-0 top-0 z-[60] flex h-16 items-center justify-between border-b border-[#c5c6ca]/30 bg-[#f9faf7]/90 px-margin-mobile backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2">
          <Link href="/power-stations" aria-label="Continue shopping" className="flex h-11 w-11 items-center justify-center -ml-2 text-[#191c1b]">
            <span className="material-symbols-outlined text-[22px]">menu</span>
          </Link>
          <img
            src="/images/brand/wattqila-logo-512.png"
            alt="WATTQILA"
            className="h-8 w-auto object-contain"
          />
          <span className="text-[13px] font-bold text-[#191c1b]">Shopping Cart</span>
        </div>
        <Link href="/account" aria-label="Account" className="flex h-11 w-11 items-center justify-center text-[#191c1b]">
          <span className="material-symbols-outlined text-[20px]">person</span>
        </Link>
      </div>

      <main className="w-full bg-[#f9faf7] pb-28 lg:pb-20">
        {/* Header */}
        <section data-motion-reveal className="border-b border-[#c5c6ca]/30 bg-[#f3f4f1]/80 pt-20 lg:pt-0">
          <div className="mx-auto max-w-[1360px] wq-gutter py-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">
                  Your Selection
                </p>
                <h1 className="mt-2 text-[28px] font-semibold leading-9 tracking-[-0.02em] text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
                  Your Shopping Cart
                </h1>
                <p className="mt-1 text-[13px] leading-5 text-[#6b6e70]">
                  Review your items before you continue to checkout.
                </p>
              </div>

              {/* Stepper */}
              <div className="grid w-full grid-cols-3 gap-2 lg:w-auto lg:min-w-[420px]">
                {[
                  { n: "01", label: "Cart", active: true },
                  { n: "02", label: "Checkout", active: false },
                  { n: "03", label: "Confirmation", active: false },
                ].map((step) => (
                  <div key={step.n} className="flex flex-col gap-1.5">
                    <div className={`h-1.5 w-full rounded-full ${step.active ? "bg-[#000000]" : "bg-[#c5c6ca]"}`} />
                    <div className="flex items-center gap-1.5">
                      <span className={`min-w-0 break-words text-[9px] font-bold uppercase leading-tight tracking-[0.04em] sm:text-[10px] sm:tracking-[0.08em] ${step.active ? "text-[#191c1b]" : "text-[#75777a]"}`}>
                        {step.n} {step.label}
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
            {!isLoaded ? (
              <div role="status" className="mx-auto max-w-xl rounded-xl border border-[#c5c6ca]/40 bg-white px-6 py-16 text-center text-[13px] text-[#6b6e70] shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                Checking your saved cart…
              </div>
            ) : items.length === 0 ? (
              <div className="mx-auto max-w-xl rounded-xl border border-[#c5c6ca]/40 bg-white px-6 py-16 text-center shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f3f4f1] text-[#6b6e70]">
                  <span className="material-symbols-outlined text-3xl">remove_shopping_cart</span>
                </div>
                <h2 className="mt-4 text-[22px] font-semibold text-[#191c1b]">Your Cart Is Empty</h2>
                <p className="mx-auto mt-2 max-w-sm text-[13px] leading-5 text-[#44474a]">
                  You haven&apos;t added any products yet. Explore our power stations and find the right one for your home.
                </p>
                <Link
                  href="/power-stations"
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-[#bcf511] px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#b9f208]"
                >
                  Explore Power Stations
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 items-start lg:grid-cols-12">
                {/* Items */}
                <div className="space-y-4 lg:col-span-8">
                  <div className="flex items-center gap-2 rounded-lg border border-[#b9f208]/40 bg-[#bcf511]/15 px-4 py-3 text-[11px] font-semibold text-[#151f00]">
                    <span className="material-symbols-outlined text-[18px] text-[#4d6700]">bolt</span>
                    Karachi Hub Warehouse Inventory Verified — Ready for Dispatch
                  </div>

                  <div className="space-y-4">
                    {items.map(({ product, quantity, expansionTier = 0 }) => (
                      <article
                        key={`${product.id}-${expansionTier}`}
                        className="rounded-xl border border-[#c5c6ca]/40 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-5"
                      >
                        <div className="flex gap-4">
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#c5c6ca]/30 bg-[#f3f4f1] p-1.5 sm:h-28 sm:w-28">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">
                              {product.series}
                            </p>
                            <h3 className="mt-0.5 text-[15px] font-semibold leading-5 text-[#191c1b]">
                              <Link
                                href={`/power-stations/${product.slug}`}
                                className="hover:text-[#4d6700]"
                              >
                                {product.name}
                              </Link>
                            </h3>
                            <p className="mt-1 text-[11px] leading-4 text-[#6b6e70]">
                              {(product.capacityWh + expansionCapacity(expansionTier)).toLocaleString()} Wh • {product.acContinuousW}W Pure Sine Output
                              {expansionTier > 0 && ` • +${expansionTier} Expansion Pack${expansionTier > 1 ? "s" : ""}`}
                            </p>
                            <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#75777a]">Unit</p>
                                <p className="text-[12px] font-semibold text-[#191c1b]">
                                  PKR {(product.price + expansionPrice(expansionTier)).toLocaleString()}
                                </p>
                                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#75777a]">Subtotal</p>
                                <p className="text-[14px] font-bold text-[#191c1b]">
                                  PKR {((product.price + expansionPrice(expansionTier)) * quantity).toLocaleString()}
                                </p>
                              </div>

                              <div className="flex items-center gap-2.5">
                                <div className="flex items-center overflow-hidden rounded-lg border border-[#c5c6ca]/50 bg-[#f9faf7]">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(product.id, quantity - 1, expansionTier)
                                    }
                                    aria-label={`Decrease quantity of ${product.name}`}
                                    className="flex h-11 w-11 items-center justify-center text-[14px] font-bold text-[#191c1b] transition-colors hover:bg-[#edeeeb]"
                                  >
                                    -
                                  </button>
                                  <span className="w-8 text-center text-[13px] font-bold">{quantity}</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(product.id, quantity + 1, expansionTier)
                                    }
                                    aria-label={`Increase quantity of ${product.name}`}
                                    className="flex h-11 w-11 items-center justify-center text-[14px] font-bold text-[#191c1b] transition-colors hover:bg-[#edeeeb]"
                                  >
                                    +
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(product.id, expansionTier)}
                                  aria-label={`Remove ${product.name}`}
                                  className="flex h-11 w-11 items-center justify-center rounded-lg text-[#ba1a1a] transition-colors hover:bg-[#ffdad6]/50"
                                >
                                  <span className="material-symbols-outlined text-[19px]">delete_outline</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href="/power-stations"
                      className="inline-flex h-11 items-center gap-1.5 text-[12px] font-semibold text-[#6b6e70] transition-colors hover:text-[#191c1b]"
                    >
                      <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                      Explore More Power Stations
                    </Link>
                    <span className="text-[11px] text-[#6b6e70]">
                      Prices shown in PKR • taxes included
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
                  <div className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-6">
                    <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-3">
                      <h2 className="text-[16px] font-semibold text-[#191c1b]">Order Summary</h2>
                      <span className="rounded-full bg-[#f3f4f1] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
                        {items.reduce((acc, i) => acc + i.quantity, 0)} items
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5 text-[12px]">
                      <div className="flex justify-between text-[#6b6e70]">
                        <span>Subtotal</span>
                        <span className="font-semibold text-[#191c1b]">PKR {subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[#6b6e70]">
                        <span>Delivery Charges</span>
                        <span className="font-semibold text-[#4d6700]">Calculated at checkout</span>
                      </div>
                      {promoApplied && (
                        <div className="flex justify-between text-[#4d6700]">
                          <span>Promo Discount ({promoCode})</span>
                          <span className="font-bold">- PKR {discount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t border-[#c5c6ca]/30 pt-3">
                        <div className="flex items-baseline justify-between">
                          <span>
                            <span className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Total Amount</span>
                            <span className="text-[12px] text-[#6b6e70]">All taxes and duties factored</span>
                          </span>
                          <span className="text-[24px] font-bold tracking-tight text-[#191c1b]">
                            PKR {total.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Promo code input */}
                    <form onSubmit={handleApplyPromo} className="mt-5 border-t border-[#c5c6ca]/30 pt-4">
                      <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
                        Voucher Code
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="e.g. WATTQILA10"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          className="h-11 min-w-0 flex-1 rounded-lg border border-[#c5c6ca]/50 px-3 text-[12px] outline-none focus:border-[#000000]"
                        />
                        <button
                          type="submit"
                          className="h-11 rounded-lg bg-[#000000] px-4 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1a1c1e]"
                        >
                          Apply
                        </button>
                      </div>
                      {promoApplied && (
                        <span className="mt-1.5 block text-[11px] font-semibold text-[#4d6700]">
                          Promo code applied!{" "}
                          <button type="button" onClick={clearPromo} className="underline">
                            Remove
                          </button>
                        </span>
                      )}
                      {promoError && (
                        <span className="mt-1.5 block text-[11px] font-semibold text-[#93000a]">{promoError}</span>
                      )}
                    </form>

                    <Link
                      href="/checkout"
                      className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#bcf511] text-[12px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#b9f208]"
                    >
                      Proceed to Checkout
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </Link>

                    <p className="mt-3 text-center text-[11px] text-[#6b6e70]">
                      Need help before ordering?{" "}
                      <Link href="/contact" className="font-semibold text-[#191c1b] underline">
                        Talk to our team
                      </Link>
                      .
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#c5c6ca]/40 bg-[#edeeeb]/60 p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Built For Reliability</p>
                    <div className="mt-3 space-y-3">
                      {[
                        { icon: "contact_support", title: "Helpful Product Guidance", copy: "WhatsApp engineering support to review your home appliances." },
                        { icon: "chat", title: "WhatsApp Order Confirmation", copy: "No online payment. Review the order details and contact our team on WhatsApp." },
                        { icon: "verified_user", title: "Support When You Need It", copy: "Local service support with direct technician assistance." },
                      ].map((card) => (
                        <div key={card.title} className="flex gap-3">
                          <span className="material-symbols-outlined text-[20px] text-[#4d6700]">{card.icon}</span>
                          <div>
                            <p className="text-[12px] font-semibold text-[#191c1b]">{card.title}</p>
                            <p className="mt-0.5 text-[11px] leading-4 text-[#6b6e70]">{card.copy}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Mobile bottom navigation */}
        <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-[#c5c6ca]/40 bg-[#f9faf7]/95 backdrop-blur-xl lg:hidden">
          {[
            { icon: "home", label: "Home", href: "/" },
            { icon: "grid_view", label: "Products", href: "/power-stations" },
            { icon: "calculate", label: "Calculate", href: "/calculator" },
            { icon: "shopping_bag", label: "Cart", href: "/cart" },
            { icon: "support", label: "Support", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex min-w-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                item.label === "Cart" ? "text-[#4d6700]" : "text-[#6b6e70]"
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {item.icon === "support" ? "support_agent" : item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
      </main>
    </>
  );
}
