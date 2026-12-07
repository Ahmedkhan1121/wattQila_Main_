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

  // Bank slip upload on receipt page
  const [uploadingSlip, setUploadingSlip] = useState(false);
  const [slipSuccess, setSlipSuccess] = useState(false);
  const [slipError, setSlipError] = useState<string | null>(null);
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

  const handleSlipUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !order) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File size exceeds 5MB limit.");
      return;
    }

    setUploadingSlip(true);
    setSlipError(null);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      try {
        const res = await fetch("/api/orders/slip", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: order.id,
            email: order.shipping?.email,
            slipUrl: base64,
          }),
        });
        const data = await res.json();

        if (!res.ok) {
          setSlipError(data.error || "Could not attach the payment slip.");
          return;
        }

        setSlipSuccess(true);
        const updated = (data.order as Order) ?? { ...order, slipUrl: base64 };
        setOrder(updated);
        sessionStorage.setItem("latest_order", JSON.stringify(updated));
      } catch (err) {
        setSlipError((err as Error).message || "Could not attach the payment slip.");
      } finally {
        setUploadingSlip(false);
      }
    };
    reader.readAsDataURL(file);
  };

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
    : order && (order.status === "Confirmed" || order.status === "Done")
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
              {order?.status === "Pending Verification" ? "Order Placed & Logged" : "Order Confirmed & Logged"}
            </p>
            <h1 className="mt-2 text-[28px] font-semibold leading-9 tracking-[-0.02em] text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
              Thank You, {recipientName.split(" ")[0]}.
            </h1>
            <p className="mt-2 max-w-xl text-[13px] leading-5 text-[#6b6e70]">
              {order?.status === "Pending Verification"
                ? "Your order is saved and waiting for your confirmation. Confirm below to send the full order details to our team on WhatsApp."
                : "Your order is confirmed. Send the prefilled details to our team on WhatsApp so they can follow up about payment and delivery."}
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Order Reference</p>
              <p className="mt-1 font-mono text-[14px] font-bold text-[#191c1b]">
                {displayId || "Reference unavailable"}
              </p>
            </div>
            <div className="rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Estimated Arrival</p>
              <p className="mt-1 text-[14px] font-semibold text-[#4d6700]">
                {order?.estimatedDelivery || "2 to 3 Business Days"}
              </p>
            </div>
            <div className="rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Current Status</p>
              <p className="mt-1 text-[14px] font-semibold text-[#191c1b]">
                {order?.status || "Pending Verification"}
              </p>
            </div>
          </div>

          {order?.status === "Pending Verification" ? (
            <div className="mt-6 rounded-xl border border-[#b9f208]/60 bg-[#f7ffe6] p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[22px] text-[#4d6700]">send</span>
                  <div>
                    <p className="text-[14px] font-semibold text-[#191c1b]">Confirm your order</p>
                    <p className="mt-1 text-[12px] leading-5 text-[#6b6e70]">
                      Confirming moves the order forward and opens WhatsApp with your complete order details
                      ready to send to our team.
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
                  {confirming ? "Confirming..." : "Confirm Order"}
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
                    <p className="text-[14px] font-semibold text-[#191c1b]">Order confirmed</p>
                    <p className="mt-1 text-[12px] leading-5 text-[#6b6e70]">
                      Send the prefilled order details to our team on WhatsApp to finish processing.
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

      {/* Fulfillment stream */}
      <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-3">
          <h2 className="text-[16px] font-semibold text-[#191c1b]">Active Fulfillment Stream</h2>
          <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">Live</span>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {[
            { icon: "check_circle", title: "Order Placed & Logged", note: "Your order has been recorded and linked to your account." },
            { icon: "refresh", title: "Verification & Calibration", note: "Payment details and hardware configuration are reviewed by our desk." },
            { icon: "local_shipping", title: "Dispatch Preparation", note: "Packaging, labeling, and insured courier allocation are handled in Karachi." },
            { icon: "verified_user", title: "Doorstep Handover", note: "Inspect the sealed crate and verify the unit before final release." },
          ].map((stage, index) => (
            <div key={stage.title} className="flex items-start gap-3 rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7] p-4">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${index === 0 ? "bg-[#b9f208] text-[#151f00]" : "bg-[#edeeeb] text-[#191c1b]"}`}>
                {index + 1}
              </span>
              <div>
                <p className="text-[13px] font-semibold text-[#191c1b]">{stage.title}</p>
                <p className="mt-0.5 text-[11px] leading-4 text-[#6b6e70]">{stage.note}</p>
              </div>
            </div>
          ))}
        </div>

        {order?.history && order.history.length > 0 && (
          <div className="mt-5 space-y-3 border-t border-[#c5c6ca]/30 pt-5">
            {order.history.map((entry, index) => (
              <div key={index} className="flex items-start gap-2 text-[11px]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#000000]" />
                <div>
                  <p className="font-semibold text-[#191c1b]">{entry.status}</p>
                  {entry.note && <p className="text-[#6b6e70]">{entry.note}</p>}
                  <p className="text-[10px] text-[#75777a]">
                    {new Date(entry.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {order?.courierName && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#c5c6ca]/40 bg-[#f3f4f1] p-4 text-[11px]">
            <span className="inline-flex items-center gap-2 text-[#191c1b]">
              <span className="material-symbols-outlined text-[18px] text-[#4d6700]">engineering</span>
              Assigned Logistics: <strong>{order.courierName}</strong>
            </span>
            {order.trackingNumber && (
              <span className="font-mono font-semibold text-[#4d6700]">{order.trackingNumber}</span>
            )}
          </div>
        )}
      </section>

      {/* Delivery + settlement */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 lg:col-span-7 sm:p-7">
          <div className="flex items-center gap-2 border-b border-[#c5c6ca]/30 pb-3">
            <span className="material-symbols-outlined text-[20px] text-[#4d6700]">pin_drop</span>
            <h2 className="text-[16px] font-semibold text-[#191c1b]">Delivery &amp; Protocol Details</h2>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Consignee</p>
              <p className="mt-1 text-[13px] font-semibold text-[#191c1b]">{recipientName}</p>
              <p className="text-[11px] text-[#6b6e70]">{order?.shipping?.phone || "Phone not provided"}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Destination</p>
              <p className="mt-1 text-[13px] font-semibold text-[#191c1b]">
                {order?.shipping?.city || "City not set"}, {order?.shipping?.province || "Pakistan"}
              </p>
              <p className="text-[11px] text-[#6b6e70]">
                {order?.shipping?.address || "Address as provided during checkout"}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Special Delivery Instructions</p>
              <p className="mt-1 text-[12px] leading-5 text-[#44474a]">
                {order?.shipping?.deliveryNotes || "No additional delivery instructions were provided."}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7] p-4">
            <p className="text-[12px] font-semibold text-[#191c1b]">What happens upon delivery?</p>
            <ol className="mt-3 space-y-2 text-[11px] leading-4 text-[#6b6e70]">
              <li>1. Inspect the tamper-evident seal and outer crate before handover.</li>
              <li>2. Verify unit condition, ports, and display readout with the technician.</li>
              <li>3. Confirm receipt using the process required by the delivery team.</li>
            </ol>
          </div>
        </section>

        <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 lg:col-span-5 sm:p-7">
          <div className="flex items-center gap-2 border-b border-[#c5c6ca]/30 pb-3">
            <span className="material-symbols-outlined text-[20px] text-[#4d6700]">account_balance</span>
            <h2 className="text-[16px] font-semibold text-[#191c1b]">Order Total &amp; Contact</h2>
          </div>
          <div className="mt-4 space-y-3 text-[12px]">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Payment Arrangement</p>
              <p className="mt-1 font-semibold capitalize text-[#191c1b]">
                {order?.paymentMethod === "whatsapp" ? "Arrange with our team on WhatsApp" : order?.paymentMethod?.replace("_", " ") || "Pending"}
              </p>
            </div>
            {order?.paymentReference && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Transaction Reference</p>
                <p className="mt-1 font-mono font-semibold text-[#191c1b]">{order.paymentReference}</p>
              </div>
            )}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Confirmation Email</p>
              <p className="mt-1 break-all font-semibold text-[#191c1b]">
                {order?.shipping?.email || "Not provided"}
              </p>
            </div>
            <div className="flex items-baseline justify-between border-t border-[#c5c6ca]/30 pt-3">
              <span className="text-[12px] font-bold text-[#191c1b]">Order Total</span>
              <span className="text-[20px] font-bold text-[#191c1b]">
                PKR {(order?.total || 0).toLocaleString()}
              </span>
            </div>
            <p className="text-[10px] text-[#6b6e70]">All applicable federal and provincial duties are included.</p>
          </div>

          {/* Bank Transfer Slip Upload Section */}
          {order?.paymentMethod === "bank_transfer" && (
            <div className="mt-5 space-y-3 rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase text-[#191c1b]">
                  Bank Transfer Verification Slip
                </span>
                <span className="text-[10px] font-bold text-[#4d6700]">Accounts Desk Review</span>
              </div>

              {slipSuccess && (
                <div className="rounded-lg bg-[#bcf511]/30 p-2.5 text-[12px] font-bold text-[#151f00]">
                  ✓ Bank slip uploaded successfully! Accounts desk will review.
                </div>
              )}

              {slipError && (
                <div className="rounded-lg bg-[#ffdad6] p-2.5 text-[12px] font-bold text-[#93000a]">
                  {slipError}
                </div>
              )}

              {order.slipUrl ? (
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#4d6700]">
                  <span className="inline-flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    Screenshot Attached
                  </span>
                  <a
                    href={order.slipUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#191c1b]"
                  >
                    View Receipt Slip
                  </a>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-[11px] text-[#6b6e70]">
                    Attach your transfer screenshot to fast-track same-day dispatch verification.
                  </p>
                  <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#000000] px-4 text-[11px] font-bold text-white transition-colors hover:bg-[#1a1c1e]">
                    <span className="material-symbols-outlined text-[16px]">upload_file</span>
                    <span>{uploadingSlip ? "Uploading..." : "Attach Payment Slip"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleSlipUpload}
                      disabled={uploadingSlip}
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Order details */}
      <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-3">
          <h2 className="text-[16px] font-semibold text-[#191c1b]">
            Order Details ({itemCount} {itemCount === 1 ? "Item" : "Items"})
          </h2>
          <span className="rounded-full bg-[#f3f4f1] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
            Confirmed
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
            <span>Insured Delivery</span>
            <span className="font-semibold text-[#4d6700]">Included</span>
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
            Dispatch Coordination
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
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">Secure</span>
        </div>
        <span className="inline-flex h-11 items-center text-[#6b6e70]">
          <span className="material-symbols-outlined text-[20px]">help_outline</span>
        </span>
      </div>

      <main data-motion-reveal className="min-h-screen w-full bg-[#f9faf7] pb-20 pt-20 lg:pt-0 lg:py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] wq-gutter">
          {/* Mobile stepper */}
          <div className="mb-6 grid grid-cols-4 gap-2 lg:hidden">
            {["Cart", "Ship", "Pay", "Done"].map((label, index) => (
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
                Loading confirmed order...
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
