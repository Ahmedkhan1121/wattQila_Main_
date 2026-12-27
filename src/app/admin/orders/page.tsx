"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { normalizeOrderStatus, WORKFLOW_ORDER_STATUSES } from "@/lib/orderWorkflow";
import type { Order, WorkflowOrderStatus } from "@/types";

type OrderTab = "All" | WorkflowOrderStatus;

const tabs: { status: OrderTab; title: string; icon: string }[] = [
  { status: "All", title: "All", icon: "list_alt" },
  { status: "Pending", title: "Pending", icon: "schedule" },
  { status: "Pending Confirmation", title: "Pending Confirmation", icon: "chat" },
  { status: "Confirmed", title: "Confirmed", icon: "task_alt" },
  { status: "Cancelled", title: "Cancelled", icon: "cancel" },
  { status: "Completed", title: "Completed", icon: "done_all" },
];

const money = (amount: number) => `PKR ${amount.toLocaleString("en-PK")}`;
const date = (value: string) => new Date(value).toLocaleString("en-PK", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi",
});

export default function AdminOrdersPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [active, setActive] = useState<OrderTab>("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/orders", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load orders");
      setOrders((data.orders || []).map(normalizeOrderStatus));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load orders");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== "admin")) router.replace("/account/login?next=/admin/orders");
    if (!isLoading && isAuthenticated && user?.role === "admin") void load();
  }, [isLoading, isAuthenticated, user, router, load]);

  const counts = useMemo(() => ({
    All: orders.length,
    ...Object.fromEntries(WORKFLOW_ORDER_STATUSES.map((status) => [
      status,
      orders.filter((order) => normalizeOrderStatus(order).status === status).length,
    ])),
  }) as Record<OrderTab, number>, [orders]);

  const shown = useMemo(() => orders
    .map(normalizeOrderStatus)
    .filter((order) => active === "All" || order.status === active)
    .filter((order) => {
      const q = search.trim().toLocaleLowerCase();
      return !q || [order.id, order.shipping.fullName, order.shipping.email, order.whatsapp, order.shipping.phone, ...order.items.map((item) => item.name)]
        .some((value) => value?.toLocaleLowerCase().includes(q));
    }), [orders, active, search]);

  const changeStatus = async (order: Order, status: WorkflowOrderStatus) => {
    if (busyId) return;
    setBusyId(order.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: order.id, status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Status update failed");
      setOrders((current) => current.map((item) => item.id === order.id ? normalizeOrderStatus(data.order) : item));
      setNotice(`${order.id} moved to ${status}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setBusyId(null);
    }
  };

  const removeOrder = async (order: Order) => {
    if (busyId) return;
    if (!window.confirm(`Permanently delete order ${order.id}? This cannot be undone.`)) return;
    setBusyId(order.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/orders/${encodeURIComponent(order.id)}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Order deletion failed");
      setOrders((current) => current.filter((item) => item.id !== order.id));
      setNotice(`${order.id} was permanently deleted.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order deletion failed");
    } finally {
      setBusyId(null);
    }
  };

  if (isLoading || (!isAuthenticated && loading)) {
    return <main className="flex min-h-[60vh] items-center justify-center text-sm text-[#6b6e70]">Loading orders…</main>;
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] px-4 py-8 text-[#191c1b] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4d6700]">Commerce</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Orders Management</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6b6e70]">Review WhatsApp handoffs, confirm with the customer, and mark the order completed after your team finishes it.</p>
          </div>
          <button onClick={() => void load()} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#d7d9d4] bg-white px-4 text-sm font-semibold hover:bg-[#f3f4f1]">
            <span className="material-symbols-outlined text-lg">refresh</span> Refresh
          </button>
        </div>

        {error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {notice && <p role="status" className="mt-5 rounded-lg border border-lime-200 bg-lime-50 p-3 text-sm text-[#355000]">{notice}</p>}

        <section className="mt-7 rounded-2xl border border-[#e1e3de] bg-white p-4 shadow-sm sm:p-6">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
            {tabs.map((tab) => (
              <button key={tab.status} onClick={() => setActive(tab.status)} aria-pressed={active === tab.status}
                className={`flex min-h-[70px] items-center justify-between gap-2 rounded-xl border px-3 py-3 text-left transition-colors ${active === tab.status ? "border-[#191c1b] bg-[#191c1b] text-white" : "border-[#e1e3de] bg-white hover:bg-[#f7f8f5]"}`}>
                <span className="flex min-w-0 items-center gap-2"><span className="material-symbols-outlined shrink-0 text-lg">{tab.icon}</span><span className="text-xs font-semibold leading-4 sm:text-sm">{tab.title}</span></span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${active === tab.status ? "bg-white/15" : "bg-[#f0f1ee]"}`}>{counts[tab.status]}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3 border-b border-[#e8e9e5] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="text-lg font-semibold">{active}</h2><p className="mt-0.5 text-xs text-[#6b6e70]">{counts[active]} orders</p></div>
            <label className="relative block w-full sm:max-w-sm"><span className="sr-only">Search orders</span><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-lg text-[#75777a]">search</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search order, customer, phone, product" className="h-11 w-full rounded-lg border border-[#d7d9d4] bg-[#fbfcfa] pl-10 pr-3 text-sm outline-none focus:border-[#4d6700]" /></label>
          </div>

          {loading ? <p className="py-12 text-center text-sm text-[#6b6e70]">Loading orders…</p> : shown.length === 0 ? (
            <div className="py-14 text-center"><span className="material-symbols-outlined text-4xl text-[#b2b5ae]">inbox</span><p className="mt-2 font-semibold">No {active === "All" ? "" : `${active.toLowerCase()} `}orders</p><p className="mt-1 text-sm text-[#6b6e70]">Orders will appear here when their status changes.</p></div>
          ) : (
            <div className="mt-4 space-y-4">
              {shown.map((order) => {
                const phone = order.whatsapp || order.shipping.phone;
                return <article key={order.id} className="rounded-xl border border-[#e1e3de] bg-white p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold">{order.id}</h3><span className="rounded-full bg-[#f0f1ee] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">{order.status}</span></div><p className="mt-1 text-xs text-[#6b6e70]">Placed {date(order.createdAt)}</p></div>
                    <p className="text-xl font-bold">{money(order.total)}</p>
                  </div>
                  <div className="mt-4 grid gap-4 border-t border-[#eff0ed] pt-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div><p className="text-[10px] font-bold uppercase tracking-wider text-[#777a74]">Customer</p><p className="mt-1 text-sm font-semibold">{order.shipping.fullName || "Checkout started — details not submitted"}</p><p className="break-all text-xs text-[#656963]">{order.shipping.email || "No email saved"}</p></div>
                    <div><p className="text-[10px] font-bold uppercase tracking-wider text-[#777a74]">WhatsApp</p><p className="mt-1 text-sm font-semibold">{phone || "No number saved"}</p><p className="text-xs text-[#656963]">{[order.shipping.city, order.shipping.province].filter(Boolean).join(", ")}</p></div>
                    <div className="lg:col-span-2"><p className="text-[10px] font-bold uppercase tracking-wider text-[#777a74]">Order details</p><ul className="mt-1 space-y-1">{order.items.map((item, index) => <li key={`${item.productId}-${index}`} className="flex justify-between gap-3 text-sm"><span className="min-w-0 break-words">{item.name}</span><span className="shrink-0 text-[#656963]">× {item.quantity}</span></li>)}</ul></div>
                    <div className="sm:col-span-2 lg:col-span-4"><p className="text-[10px] font-bold uppercase tracking-wider text-[#777a74]">Customer address</p><p className="mt-1 break-words text-sm">{[order.shipping.address, order.shipping.city, order.shipping.province, order.shipping.postalCode].filter(Boolean).join(", ") || "Not provided"}</p>{order.adminNotes && <p className="mt-2 text-xs text-[#656963]">Admin note: {order.adminNotes}</p>}</div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[#eff0ed] pt-4">
                    {order.status === "Pending Confirmation" && <>
                      <button disabled={busyId === order.id} onClick={() => void changeStatus(order, "Confirmed")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#b9f208] px-4 text-sm font-bold text-[#151f00] disabled:opacity-50"><span className="material-symbols-outlined text-lg">check_circle</span>Confirm order</button>
                      <button disabled={busyId === order.id} onClick={() => void changeStatus(order, "Cancelled")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 text-sm font-semibold text-red-800 hover:bg-red-50 disabled:opacity-50"><span className="material-symbols-outlined text-lg">cancel</span>Cancel</button>
                    </>}
                    {order.status === "Pending" && <button disabled={busyId === order.id} onClick={() => void changeStatus(order, "Cancelled")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 text-sm font-semibold text-red-800 hover:bg-red-50 disabled:opacity-50"><span className="material-symbols-outlined text-lg">cancel</span>Cancel stale order</button>}
                    {order.status === "Confirmed" && <button disabled={busyId === order.id} onClick={() => void changeStatus(order, "Completed")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#191c1b] px-4 text-sm font-semibold text-white hover:bg-black disabled:opacity-50"><span className="material-symbols-outlined text-lg">done_all</span>Mark as completed</button>}
                    <button disabled={busyId === order.id} onClick={() => void removeOrder(order)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-red-300 px-4 text-sm font-semibold text-red-800 hover:bg-red-50 disabled:opacity-50"><span className="material-symbols-outlined text-lg">delete</span>Delete order</button>
                    {busyId === order.id && <span className="self-center text-xs text-[#6b6e70]">Updating…</span>}
                  </div>
                </article>;
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
