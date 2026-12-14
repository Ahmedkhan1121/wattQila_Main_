"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { orderWhatsappLink } from "@/lib/whatsappMessage";
import { Order } from "@/types";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();
  const orderId = searchParams.get("orderId") || searchParams.get("id") || "";
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const [confirming, setConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let confirmed = false;

    const confirmOrder = (found: Order) => {
      if (cancelled || confirmed || (orderId && found.id !== orderId)) return;
      confirmed = true;
      setOrder(found);
      // Only empty the cart once an order has actually been confirmed.
      clearCart();
      setLoading(false);
    };

    // Restore the full order captured at checkout for an instant render.
    try {
      const stored = sessionStorage.getItem("latest_order");
      if (stored) {
        const parsed = JSON.parse(stored) as Order;
        if (parsed?.id && (!orderId || parsed.id === orderId)) {
          confirmOrder(parsed);
        }
      }
    } catch {
      // ignore malformed session storage
    }

    if (orderId) {
      fetch(`/api/orders?id=${encodeURIComponent(orderId)}`)
        .then((res) => res.json())
        .then((data) => {
          // Guest/session-unaware lookups return a redacted summary. Keep the
          // complete order restored from sessionStorage in that case.
          if (data.order && !data.order.redacted) {
            confirmOrder(data.order);
          }
        })
        .catch((err) => console.error("Error fetching order:", err))
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    } else {
      queueMicrotask(() => {
        if (!cancelled) setLoading(false);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [orderId, clearCart]);

  const handleConfirmOrder = async () => {
    if (!order) return;
    setConfirming(true);
    setConfirmError(null);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(order.id)}/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: order.shipping?.email,
          whatsapp: order.whatsapp,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not confirm the order");

      const updated = (data.order as Order) ?? order;
      setOrder(updated);
      setWhatsappUrl(data.whatsappUrl || null);
      sessionStorage.setItem("latest_order", JSON.stringify(updated));
      if (data.whatsappUrl) window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setConfirmError((err as Error).message || "Could not confirm the order");
    } finally {
      setConfirming(false);
    }
  };

  const displayId = order?.id || orderId;
  const recipientName = order?.shipping?.fullName || "Valued Customer";
  const items = order?.items || [];
  const itemCount = items.reduce((acc, item) => acc + (item.quantity || 0), 0);
  const resolvedWhatsappUrl = whatsappUrl
    ? whatsappUrl
    : order && (order.status === "Pending Confirmation" || order.status === "Confirmed" || order.status === "Completed")
    ? orderWhatsappLink(order)
    : null;

  return (
    <div className="space-y-6">
      {/* Success hero */}
      <section className="overflow-hidden rounded-xl border border-[#c5c6ca]/40 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
        <div className="h-1 w-full bg-gradient-to-r from-[#000000] via-[#4d6700] to-[#b9f208]" />
        <div className="p-6 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#bcf511]/20 text-[#4d6700] ring-1 ring-[#b9f208]/30">
              <span className="material-symbols-outlined text-[32px]">check_circle</span>
            </div>
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">
              {order?.status === "Pending" ? "Order Placed & Logged" : order?.status === "Pending Confirmation" ? "Awaiting team confirmation" : "Order status"}
            </p>
            <h1 className="mt-2 text-[28px] font-semibold leading-9 tracking-[-0.02em] text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
              Thank You, {recipientName.split(" ")[0]}.
            </h1>
            <p className="mt-2 max-w-xl text-[13px] leading-5 text-[#6b6e70]">
              {order?.status === "Pending"
                ? "Your order is saved as Pending. Continue to WhatsApp to open the prefilled order message."
                : "Your current status is shown below. The WATTQILA team will confirm the order after speaking with you."}
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Order Reference</p>
              <p className="mt-1 font-mono text-[14px] font-bold text-[#191c1b]">
                {displayId || "Reference unavailable"}
              </p>
            </div>
            <div className="rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Order Status</p>
              <p className="mt-1 text-[14px] font-semibold text-[#4d6700]">
                {order?.status || "Pending"}
              </p>
            </div>
          </div>

          {order?.status === "Pending" ? (
            <div className="mt-6 rounded-xl border border-[#b9f208]/60 bg-[#f7ffe6] p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[22px] text-[#4d6700]">send</span>
                  <div>
                    <p className="text-[14px] font-semibold text-[#191c1b]">Continue on WhatsApp</p>
                    <p className="mt-1 text-[12px] leading-5 text-[#6b6e70]">
                      Opening WhatsApp changes the status to Pending Confirmation. Admin confirms only after speaking with you.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  disabled={confirming}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#17191b] px-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#4d6700] disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  {confirming ? "Opening WhatsApp..." : "Go to WhatsApp"}
                </button>
              </div>
              {confirmError && (
                <p className="mt-3 text-[12px] font-medium text-[#93000a]">{confirmError}</p>
              )}
            </div>
          ) : null}

          {resolvedWhatsappUrl && (
            <div className="mt-6 rounded-xl border border-[#c5c6ca]/40 bg-white p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[22px] text-[#4d6700]">check_circle</span>
                  <div>
                    <p className="text-[14px] font-semibold text-[#191c1b]">WhatsApp handoff</p>
                    <p className="mt-1 text-[12px] leading-5 text-[#6b6e70]">
                      {order?.status === "Pending Confirmation"
                        ? "Your status is Pending Confirmation. This site cannot tell whether you sent the message; our team confirms after speaking with you."
                        : `Current status: ${order?.status}. Contact the team on WhatsApp if you need help.`}
                    </p>
                  </div>
                </div>
                {resolvedWhatsappUrl && (
                  <a
                    href={resolvedWhatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#151f00]"
                  >
                    <span className="material-symbols-outlined text-[18px]">chat</span>
                    Open WhatsApp
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/account/orders"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#000000] px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1a1c1e]"
            >
              <span className="material-symbols-outlined text-[18px]">receipt_long</span>
              View My Orders
            </Link>
            <Link
              href="/power-stations"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#c5c6ca]/50 px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#191c1b] transition-colors hover:bg-[#f3f4f1]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
      {/* What happens next */}
      <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
        <h2 className="text-base font-semibold text-[#191c1b]">What happens next</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["1", "Order saved", "Your order details are linked to your account."],
            ["2", "WhatsApp handoff", "Your message opens ready for you to send."],
            ["3", "Team confirmation", "Our admin confirms after contacting you."],
          ].map(([number, title, note]) => <li key={number} className="rounded-lg bg-[#f7f8f5] p-4"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b9f208] text-sm font-bold">{number}</span><h3 className="mt-3 text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-[#6b6e70]">{note}</p></li>)}
        </ol>
      </section>
      {/* Customer contact details */}
      <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
        <div className="flex items-center gap-2 border-b border-[#c5c6ca]/30 pb-3"><span className="material-symbols-outlined text-xl text-[#4d6700]">person_pin_circle</span><h2 className="text-base font-semibold">Customer contact details</h2></div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div><p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">Name</p><p className="mt-1 text-sm font-semibold">{recipientName}</p></div>
          <div><p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">Phone / WhatsApp</p><p className="mt-1 text-sm font-semibold">{order?.whatsapp || order?.shipping?.phone || "Not provided"}</p></div>
          <div><p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">Email</p><p className="mt-1 break-all text-sm font-semibold">{order?.shipping?.email || "Not provided"}</p></div>
          <div><p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">City</p><p className="mt-1 text-sm font-semibold">{order?.shipping?.city || "Not set"}, {order?.shipping?.province || ""}</p></div>
          <div className="sm:col-span-2 lg:col-span-4"><p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">Contact address</p><p className="mt-1 break-words text-sm">{order?.shipping?.address || "Not provided"}</p></div>
          <div className="sm:col-span-2 lg:col-span-4 border-t border-[#e8e9e5] pt-4"><div className="flex items-baseline justify-between"><span className="text-sm font-bold">Order total</span><span className="text-xl font-bold">PKR {(order?.total || 0).toLocaleString()}</span></div><p className="mt-1 text-[11px] text-[#6b6e70]">No online payment is collected on this website; coordinate payment with our team.</p></div>
        </div>
      </section>

      {/* Order details */}
      <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-3">
          <h2 className="text-[16px] font-semibold text-[#191c1b]">
            Order Details ({itemCount} {itemCount === 1 ? "Item" : "Items"})
          </h2>
          <span className="rounded-full bg-[#f3f4f1] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
            {order?.status || "Pending"}
          </span>
        </div>

        <div className="mt-4 divide-y divide-[#c5c6ca]/30">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 py-3">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#c5c6ca]/30 bg-[#f9faf7] p-1">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={56}
                  height={56}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-[#191c1b]">{item.name}</p>
                <p className="mt-0.5 text-[11px] text-[#6b6e70]">
                  Qty: {item.quantity}
                  {item.expansionTier ? ` • +${item.expansionTier} Expansion Pack` : ""}
                </p>
              </div>
              <p className="font-mono text-[12px] font-bold text-[#191c1b]">
                PKR {(item.price * item.quantity).toLocaleString()}
              </p>
            </div>
          ))}
          {items.length === 0 && (
            <p className="py-6 text-center text-[12px] text-[#6b6e70]">
              Order details are being synchronized.
            </p>
          )}
        </div>

        <div className="mt-4 space-y-2 border-t border-[#c5c6ca]/30 pt-4 text-[12px]">
          <div className="flex justify-between text-[#6b6e70]">
            <span>Hardware Subtotal</span>
            <span className="font-semibold text-[#191c1b]">
              PKR {items.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-[#6b6e70]">
            <span>Payment</span>
            <span className="font-semibold text-[#191c1b]">Coordinate on WhatsApp</span>
          </div>
          <div className="flex items-baseline justify-between border-t border-[#c5c6ca]/30 pt-3">
            <span className="font-bold text-[#191c1b]">Order Total</span>
            <span className="text-[20px] font-bold text-[#191c1b]">
              PKR {(order?.total || 0).toLocaleString()}
            </span>
          </div>
        </div>
      </section>

      {/* Guarantee + support */}
      <section className="rounded-xl border border-[#b9f208]/40 bg-[#bcf511]/15 p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b9f208] text-[#151f00]">
              <span className="material-symbols-outlined text-[20px]">verified_user</span>
            </span>
            <div>
              <p className="text-[13px] font-semibold text-[#191c1b]">WATTQILA Official Pakistan Guarantee</p>
              <p className="mt-0.5 text-[11px] leading-4 text-[#6b6e70]">
                5-year direct factory warranty and local engineering support through our Karachi operations.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#000000] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#1a1c1e]"
          >
            <span className="material-symbols-outlined text-[18px]">headset_mic</span>
            Contact WATTQILA
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <>
      {/* Mobile success header */}
      <div className="fixed inset-x-0 top-0 z-[60] flex h-16 items-center justify-between border-b border-[#c5c6ca]/30 bg-[#f9faf7]/90 px-margin-mobile backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2">
          <Link href="/account/orders" aria-label="Back to orders" className="flex h-11 w-11 items-center justify-center -ml-2 text-[#191c1b]">
            <span className="material-symbols-outlined text-[22px]">arrow_back_ios_new</span>
          </Link>
          <img
            src="/images/brand/wattqila-logo-512.png"
            alt="WATTQILA"
            className="h-8 w-auto object-contain"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">Order status</span>
        </div>
        <span className="inline-flex h-11 items-center text-[#6b6e70]">
          <span className="material-symbols-outlined text-[20px]">help_outline</span>
        </span>
      </div>

      <main data-motion-reveal className="min-h-screen w-full bg-[#f9faf7] pb-20 pt-20 lg:pt-0 lg:py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] wq-gutter">
          {/* Mobile stepper */}
          <div className="mb-6 grid grid-cols-4 gap-2 lg:hidden">
            {["Cart", "Contact", "WhatsApp", "Done"].map((label, index) => (
              <div key={label} className="flex flex-col gap-1.5">
                <div className={`h-1.5 w-full rounded-full ${index === 3 ? "bg-[#b9f208]" : "bg-[#000000]"}`} />
                <span className={`text-[10px] font-bold uppercase tracking-[0.08em] ${index === 3 ? "text-[#4d6700]" : "text-[#6b6e70]"}`}>
                  {index + 1}. {label}
                </span>
              </div>
            ))}
          </div>

          <Suspense
            fallback={
              <div className="rounded-xl border border-[#c5c6ca]/40 bg-white p-12 text-center text-sm text-[#6b6e70]">
                Loading your order...
              </div>
            }
          >
            <OrderSuccessContent />
          </Suspense>
        </div>
      </main>
    </>
  );
}
