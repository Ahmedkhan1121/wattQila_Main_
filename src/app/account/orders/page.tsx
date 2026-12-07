"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { orderWhatsappLink } from "@/lib/whatsappMessage";
import { Order, OrderStatus } from "@/types";

export default function MyOrdersPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/account/login");
      return;
    }

    if (user) {
      // The API derives ownership from the signed session; no email is sent.
      fetch("/api/orders")
        .then((res) => res.json())
        .then((data) => {
          if (data.orders) {
            setOrders(data.orders);
            if (data.orders.length > 0) {
              setSelectedOrder(data.orders[0]);
            }
          }
        })
        .catch((err) => console.error("Error fetching orders:", err))
        .finally(() => setLoadingOrders(false));
    }
  }, [user, isAuthenticated, isLoading, router]);

  const filteredOrders = orders.filter((o) => {
    const status = String(o.status).toLowerCase();
    const statusMatch =
      filterStatus === "ALL"
        ? true
        : filterStatus === "ACTIVE"
        ? status !== "delivered" && status !== "cancelled"
        : status === filterStatus.toLowerCase();

    if (!statusMatch) return false;

    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;

    return [o.id, o.shipping?.fullName, ...(o.items || []).map((i) => i.name)]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(query));
  });

  const updateOrderLocally = (updated: Order) => {
    setOrders((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    setSelectedOrder((current) => (current?.id === updated.id ? updated : current));
  };

  const handleConfirm = async (order: Order) => {
    setBusyOrderId(order.id);
    setOrderError(null);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(order.id)}/confirm`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not confirm the order");
      updateOrderLocally(data.order as Order);
      if (data.whatsappUrl) window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setOrderError((err as Error).message || "Could not confirm the order");
    } finally {
      setBusyOrderId(null);
    }
  };

  const handleCancel = async (order: Order) => {
    setBusyOrderId(order.id);
    setOrderError(null);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(order.id)}/cancel`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not cancel the order");
      updateOrderLocally(data.order as Order);
    } catch (err) {
      setOrderError((err as Error).message || "Could not cancel the order");
    } finally {
      setBusyOrderId(null);
    }
  };

  if (isLoading || loadingOrders) {
    return (
      <div className="flex min-h-[70vh] w-full items-center justify-center bg-[#f9faf7]">
        <div className="flex items-center gap-3 text-sm text-[#6b6e70]">
          <span className="material-symbols-outlined animate-spin text-[24px] text-[#191c1b]">
            progress_activity
          </span>
          <span>Loading your order shipments...</span>
        </div>
      </div>
    );
  }

  const activeCount = orders.filter((o) => {
    const status = String(o.status).toLowerCase();
    return status !== "delivered" && status !== "cancelled";
  }).length;
  const deliveredCount = orders.filter(
    (o) => String(o.status).toLowerCase() === "delivered"
  ).length;
  const cancelledCount = orders.filter(
    (o) => String(o.status).toLowerCase() === "cancelled"
  ).length;

  return (
    <>
      {/* Mobile portal header */}
      <div className="fixed inset-x-0 top-0 z-[60] flex h-16 items-center justify-between border-b border-[#c5c6ca]/30 bg-[#f9faf7]/90 px-margin-mobile backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2">
          <Link href="/account" aria-label="Back to account" className="flex h-11 w-11 items-center justify-center -ml-2 text-[#191c1b]">
            <span className="material-symbols-outlined text-[22px]">arrow_back</span>
          </Link>
          <span className="text-[14px] font-bold text-[#191c1b]">Order History</span>
        </div>
        <div className="flex items-center gap-1">
          <label className="flex h-11 w-11 items-center justify-center text-[#6b6e70]">
            <span className="material-symbols-outlined text-[20px]">search</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search orders"
              aria-label="Search orders"
              className="sr-only"
            />
          </label>
          <Link href="/contact" aria-label="Support" className="flex h-11 w-11 items-center justify-center text-[#6b6e70]">
            <span className="material-symbols-outlined text-[20px]">support_agent</span>
          </Link>
        </div>
      </div>

      <main className="min-h-screen w-full bg-[#f9faf7] pb-28 lg:pb-20">
        {/* Desktop grid-status ribbon */}
        <div className="hidden border-b border-[#c5c6ca]/30 bg-[#191c1b] text-white lg:block">
          <div className="mx-auto flex h-9 max-w-[1360px] items-center justify-between px-margin text-[10px] font-semibold uppercase tracking-[0.08em]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#b9f208]" />
              Grid Sync: DHA Karachi Hub
            </span>
            <span className="text-white/50">Client Fleet Logistics &amp; Invoicing</span>
          </div>
        </div>

        <div className="mx-auto max-w-[1360px] wq-gutter pt-20 lg:pt-8">
          {orderError && (
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-[#ffdad6] px-4 py-3 text-[12px] font-semibold text-[#93000a]">
              <span className="material-symbols-outlined text-[18px]">error</span>
              {orderError}
            </div>
          )}
          {/* Header + filters */}
          <section data-motion-reveal className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
                  <Link href="/account" className="hover:text-[#191c1b]">My Account</Link>
                  <span>/</span>
                  <span className="text-[#191c1b]">Order Shipments</span>
                </div>
                <h1 className="mt-2 text-[28px] font-semibold leading-9 tracking-[-0.02em] text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
                  My Orders
                </h1>
                <p className="mt-1 text-[13px] leading-5 text-[#6b6e70]">
                  Review your hardware purchase history, track active dispatches, and access order details.
                </p>
              </div>

              <div className="hidden items-center gap-3 sm:flex">
                <label className="relative block">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#75777a]">search</span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search reference or product"
                    className="h-11 w-64 rounded-lg border border-[#c5c6ca]/60 bg-[#f9faf7] pl-10 pr-3 text-[12px] outline-none focus:border-[#000000] focus:bg-white"
                  />
                </label>
                <span className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#c5c6ca]/50 px-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
                  <span className="material-symbols-outlined text-[18px]">tune</span>
                  Filters
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#c5c6ca]/30 pt-5">
              {[
                { value: "ALL", label: "All", count: orders.length },
                { value: "ACTIVE", label: "Active", count: activeCount },
                { value: "DELIVERED", label: "Delivered", count: deliveredCount },
                { value: "CANCELLED", label: "Cancelled", count: cancelledCount },
              ].map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilterStatus(tab.value)}
                  className={`inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                    filterStatus === tab.value
                      ? "bg-[#000000] text-white"
                      : "bg-[#edeeeb] text-[#6b6e70] hover:text-[#191c1b]"
                  }`}
                >
                  {tab.label}
                  <span className={filterStatus === tab.value ? "text-[#bcf511]" : "text-[#4d6700]"}>
                    ({tab.count})
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Spec bar */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { icon: "bolt", label: "Deployed Storage", value: `${orders.reduce((n, o) => n + (o.items?.length || 0), 0)} Units` },
              { icon: "verified_user", label: "Warranty Status", value: "Protected" },
              { icon: "local_shipping", label: "Logistics", value: "Insured Cargo" },
            ].map((spec) => (
              <div key={spec.label} className="flex items-center gap-3 rounded-lg border border-[#c5c6ca]/40 bg-white p-3">
                <span className="material-symbols-outlined text-[20px] text-[#4d6700]">{spec.icon}</span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">{spec.label}</p>
                  <p className="text-[12px] font-semibold text-[#191c1b]">{spec.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Orders */}
          <section data-motion-reveal className="mt-6">
            {filteredOrders.length === 0 ? (
              <div className="rounded-xl border border-[#c5c6ca]/40 bg-white py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f3f4f1] text-[#6b6e70]">
                  <span className="material-symbols-outlined text-[32px]">inventory_2</span>
                </div>
                <h2 className="mt-4 text-[18px] font-semibold text-[#191c1b]">No Orders Found</h2>
                <p className="mx-auto mt-1 max-w-sm text-[12px] leading-5 text-[#6b6e70]">
                  There are currently no purchase records matching your selected filter or search parameter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilterStatus("ALL");
                    setSearchQuery("");
                  }}
                  className="mt-5 inline-flex h-11 items-center rounded-lg bg-[#bcf511] px-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#b9f208]"
                >
                  Reset Order Filters
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredOrders.map((order) => {
                  const status = String(order.status).toLowerCase();
                  const milestoneIndex =
                    status === "delivered" || status === "done"
                      ? 3
                      : status === "dispatched" || status === "confirmed" || status === "processing"
                      ? 2
                      : status === "pending verification"
                      ? 0
                      : 1;

                  return (
                    <article
                      key={order.id}
                      className="overflow-hidden rounded-xl border border-[#c5c6ca]/40 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
                    >
                      {/* Order header */}
                      <div className="flex flex-col gap-4 border-b border-[#c5c6ca]/30 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f3f4f1] text-[#191c1b]">
                            <span className="material-symbols-outlined text-[20px]">package_2</span>
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-mono text-[14px] font-bold text-[#191c1b]">#{order.id}</h3>
                              <span className="text-[11px] text-[#6b6e70]">
                                • {new Date(order.createdAt).toLocaleDateString("en-PK", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#6b6e70]">
                              Payment:{" "}
                              <strong className="text-[#191c1b] capitalize">
                                {order.paymentMethod === "whatsapp" ? "WhatsApp" : order.paymentMethod.replace("_", " ")}
                              </strong>
                              {order.paymentReference && ` (Ref: ${order.paymentReference})`}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] ${
                              status === "delivered" || status === "done"
                                ? "bg-[#bcf511] text-[#151f00]"
                                : status === "dispatched" || status === "confirmed"
                                ? "bg-[#000000] text-white"
                                : status === "cancelled"
                                ? "bg-[#ffdad6] text-[#93000a]"
                                : "bg-[#edeeeb] text-[#191c1b]"
                            }`}
                          >
                            {order.status}
                          </span>
                          <span className="font-mono text-[14px] font-bold text-[#191c1b]">
                            PKR {order.total.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="grid grid-cols-4 gap-1.5 border-b border-[#c5c6ca]/30 bg-[#f9faf7] px-5 py-3 sm:px-6">
                        {["Placed", "Verified", "Dispatched", "Delivered"].map((label, index) => (
                          <div key={label}>
                            <div
                              className={`h-1.5 rounded-full ${
                                index <= milestoneIndex ? "bg-[#b9f208]" : "bg-[#e2e3e0]"
                              }`}
                            />
                            <p
                              className={`mt-1.5 text-[10px] font-bold uppercase tracking-[0.08em] ${
                                index <= milestoneIndex ? "text-[#191c1b]" : "text-[#75777a]"
                              }`}
                            >
                              {label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
                        {/* Products + destination */}
                        <div className="space-y-4 lg:col-span-7">
                          {order.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-4 rounded-lg border border-[#c5c6ca]/30 bg-[#f9faf7] p-3"
                            >
                              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#c5c6ca]/30 bg-white p-1">
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  width={54}
                                  height={54}
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[13px] font-semibold text-[#191c1b]">{item.name}</p>
                                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#6b6e70]">
                                  <span>Qty: {item.quantity}</span>
                                  {item.expansionTier ? (
                                    <span>+{item.expansionTier} Expansion Pack</span>
                                  ) : null}
                                  <span className="font-mono font-semibold text-[#191c1b]">
                                    PKR {(item.price * item.quantity).toLocaleString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}

                          <div className="rounded-lg border border-[#c5c6ca]/40 bg-white p-4 text-[12px]">
                            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
                              Delivery Destination
                            </p>
                            <p className="mt-1 font-semibold text-[#191c1b]">
                              {order.shipping.fullName} • {order.shipping.phone}
                            </p>
                            <p className="mt-0.5 text-[#6b6e70]">
                              {order.shipping.address}, {order.shipping.city}, {order.shipping.province}
                            </p>
                          </div>
                        </div>

                        {/* Logistics + actions */}
                        <div className="space-y-4 rounded-lg border border-[#c5c6ca]/30 bg-[#f9faf7] p-4 lg:col-span-5">
                          <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">
                              Logistics &amp; Audit Trail
                            </span>
                            <span className="text-[10px] font-bold text-[#4d6700]">
                              {order.courierName || "Insured Cargo"}
                            </span>
                          </div>

                          {order.trackingNumber && (
                            <div className="flex items-center justify-between rounded-lg border border-[#c5c6ca]/30 bg-white p-2.5 text-[11px]">
                              <span className="text-[#6b6e70]">Airway Bill (CN):</span>
                              <span className="font-mono font-bold text-[#191c1b]">{order.trackingNumber}</span>
                            </div>
                          )}

                          <div className="space-y-3 pt-1">
                            {order.history && order.history.length > 0 ? (
                              order.history.map((hist, hIdx) => (
                                <div key={hIdx} className="flex items-start gap-2 text-[11px]">
                                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#000000]" />
                                  <div>
                                    <span className="block font-bold text-[#191c1b]">{hist.status}</span>
                                    <span className="block text-[10px] text-[#6b6e70]">
                                      {new Date(hist.timestamp).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                      })}
                                    </span>
                                    {hist.note && (
                                      <p className="mt-0.5 text-[11px] text-[#44474a]">{hist.note}</p>
                                    )}
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="text-[11px] text-[#6b6e70]">
                                Status: {order.status} (Updated)
                              </div>
                            )}
                          </div>

                          {order.slipUrl && (
                            <div className="border-t border-[#c5c6ca]/30 pt-2">
                              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
                                Attached Payment Slip
                              </p>
                              <a
                                href={order.slipUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#4d6700] hover:underline"
                              >
                                <span className="material-symbols-outlined text-[16px]">image</span>
                                View Receipt Slip
                              </a>
                            </div>
                          )}

                          <div className="flex flex-wrap gap-2 border-t border-[#c5c6ca]/30 pt-4">
                            {order.status === "Pending Verification" && (
                              <button
                                type="button"
                                onClick={() => handleConfirm(order)}
                                disabled={busyOrderId === order.id}
                                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#000000] px-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#4d6700] disabled:opacity-50"
                              >
                                <span className="material-symbols-outlined text-[16px]">send</span>
                                Confirm Order
                              </button>
                            )}
                            {(order.status === "Confirmed" || order.whatsapp) && (
                              <a
                                href={orderWhatsappLink(order)}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 text-[11px] font-semibold text-[#151f00]"
                              >
                                <span className="material-symbols-outlined text-[16px]">chat</span>
                                WhatsApp
                              </a>
                            )}
                            {["Pending Verification", "Confirmed"].includes(order.status) && (
                              <button
                                type="button"
                                onClick={() => handleCancel(order)}
                                disabled={busyOrderId === order.id}
                                title="Cancel this order before fulfillment"
                                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#93000a]/30 px-3.5 text-[11px] font-semibold text-[#93000a] transition-colors hover:bg-[#ffdad6]/50 disabled:opacity-50"
                              >
                                <span className="material-symbols-outlined text-[16px]">cancel</span>
                                Cancel Order
                              </button>
                            )}
                            <details className="group">
                              <summary className="inline-flex h-10 cursor-pointer list-none items-center gap-1.5 rounded-lg border border-[#c5c6ca]/50 px-3.5 text-[11px] font-semibold text-[#191c1b] transition-colors hover:bg-white">
                                <span className="material-symbols-outlined text-[16px]">visibility</span>
                                View Details
                              </summary>
                              <div className="mt-3 space-y-2 rounded-lg border border-[#c5c6ca]/40 bg-white p-3 text-[11px] text-[#6b6e70]">
                                <p><strong className="text-[#191c1b]">Payment:</strong> {order.paymentMethod === "whatsapp" ? "Arrange with our team on WhatsApp" : order.paymentMethod.replace("_", " ")}</p>
                                <p><strong className="text-[#191c1b]">Recipient:</strong> {order.shipping.fullName}</p>
                                <p><strong className="text-[#191c1b]">City:</strong> {order.shipping.city}, {order.shipping.province}</p>
                                {order.estimatedDelivery && (
                                  <p><strong className="text-[#191c1b]">Estimated delivery:</strong> {order.estimatedDelivery}</p>
                                )}
                              </div>
                            </details>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Warranty banner */}
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#b9f208]/40 bg-[#bcf511]/15 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[22px] text-[#4d6700]">verified_user</span>
              <div>
                <p className="text-[13px] font-semibold text-[#191c1b]">Official Hardware Warranty</p>
                <p className="mt-0.5 text-[11px] text-[#6b6e70]">
                  All dispatched systems include warranty registration and live battery diagnostics.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-[#000000] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#1a1c1e]"
            >
              Engineering Desk
            </Link>
          </div>
        </div>

        {/* Mobile bottom navigation */}
        <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-[#c5c6ca]/40 bg-[#f9faf7]/95 backdrop-blur-xl lg:hidden">
          {[
            { icon: "home", label: "Home", href: "/" },
            { icon: "grid_view", label: "Catalog", href: "/power-stations" },
            { icon: "bolt", label: "Calc", href: "/calculator" },
            { icon: "shopping_bag", label: "Cart", href: "/cart" },
            { icon: "person", label: "Account", href: "/account" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex min-w-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                item.label === "Account" ? "text-[#4d6700]" : "text-[#6b6e70]"
              }`}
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
