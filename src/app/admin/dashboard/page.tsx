"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import type { AdminAnalytics, WorkflowOrderStatus } from "@/types";

const money = (value: number) => `PKR ${value.toLocaleString("en-PK")}`;
const statuses: WorkflowOrderStatus[] = ["Pending", "Pending Confirmation", "Confirmed", "Cancelled", "Completed"];

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [stats, setStats] = useState<AdminAnalytics | null>(null);
  const [status, setStatus] = useState<WorkflowOrderStatus | "All">("All");

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== "admin")) {
      router.replace("/account/login?next=/admin/dashboard");
      return;
    }
    if (!isLoading && isAuthenticated && user?.role === "admin") {
      fetch("/api/admin/stats", { cache: "no-store" }).then((res) => res.json())
        .then((data) => setStats(data.stats || null)).catch(() => setStats(null));
    }
  }, [user, isAuthenticated, isLoading, router]);

  if (isLoading || !stats) return <main className="flex min-h-[60vh] items-center justify-center text-sm text-[#6b6e70]">Loading operations dashboard…</main>;
  const orders = stats.recentOrders.filter((order) => status === "All" || order.status === status);
  const cards = [
    { label: "Active Order Value", value: money(stats.activeOrderValue), detail: `${stats.confirmedCount} confirmed orders`, icon: "payments" },
    { label: "Completed Revenue", value: money(stats.completedRevenue), detail: `${stats.completedCount} completed orders`, icon: "task_alt" },
    { label: "Pending", value: String(stats.pendingCount), detail: "Checkout started; WhatsApp not opened", icon: "schedule" },
    { label: "Pending Confirmation", value: String(stats.pendingConfirmationCount), detail: "WhatsApp handoff opened", icon: "chat" },
  ];

  return <main className="min-h-screen bg-[#f7f8f5] p-4 text-[#191c1b] sm:p-6 lg:p-9">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4d6700]">WATTQILA · Operations</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Dashboard Overview</h1><p className="mt-2 text-sm text-[#6b6e70]">Order follow-up and completed sales, based on the current order workflow.</p></div><Link href="/admin/orders" className="inline-flex h-11 items-center justify-center rounded-lg bg-[#191c1b] px-4 text-sm font-semibold text-white">Manage orders</Link></div>
      <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map((card) => <article key={card.label} className="rounded-xl border border-[#e1e3de] bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-xs font-bold uppercase tracking-wide text-[#6b6e70]">{card.label}</p><span className="material-symbols-outlined text-xl text-[#4d6700]">{card.icon}</span></div><p className="mt-4 break-words text-2xl font-bold">{card.value}</p><p className="mt-2 text-xs leading-5 text-[#6b6e70]">{card.detail}</p></article>)}</section>
      <div className="mt-5 grid gap-4 md:grid-cols-3"><article className="rounded-xl border border-[#e1e3de] bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#6b6e70]">All orders</p><p className="mt-2 text-2xl font-bold">{stats.totalOrders}</p><p className="mt-1 text-xs text-[#6b6e70]">Across all five statuses</p></article><article className="rounded-xl border border-[#e1e3de] bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#6b6e70]">Cancelled</p><p className="mt-2 text-2xl font-bold">{stats.cancelledCount}</p><p className="mt-1 text-xs text-[#6b6e70]">Excluded from revenue totals</p></article><article className="rounded-xl border border-[#e1e3de] bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#6b6e70]">Order value in progress</p><p className="mt-2 text-2xl font-bold">{money(stats.totalCapacityWhSold)} Wh</p><p className="mt-1 text-xs text-[#6b6e70]">Confirmed and completed order capacity</p></article></div>
      <section className="mt-7 rounded-2xl border border-[#e1e3de] bg-white p-4 shadow-sm sm:p-6"><div className="flex flex-col gap-3 border-b border-[#e8e9e5] pb-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-xl font-semibold">Recent orders</h2><p className="mt-1 text-xs text-[#6b6e70]">Quick view of customer, WhatsApp, items and order value.</p></div><div className="flex flex-wrap gap-2">{(["All", ...statuses] as const).map((item) => <button key={item} onClick={() => setStatus(item)} className={`min-h-9 rounded-full px-3 text-xs font-semibold ${status === item ? "bg-[#191c1b] text-white" : "bg-[#f0f1ee] text-[#555852]"}`}>{item}</button>)}</div></div>
        {orders.length ? <div className="mt-4 space-y-3">{orders.map((order) => <article key={order.id} className="grid gap-3 rounded-xl border border-[#e7e9e4] p-4 sm:grid-cols-[1fr_auto] sm:items-center"><div><div className="flex flex-wrap items-center gap-2"><strong>{order.id}</strong><span className="rounded-full bg-[#f0f1ee] px-2 py-1 text-[10px] font-bold">{order.status}</span></div><p className="mt-1 text-sm">{order.shipping.fullName} · {order.whatsapp || order.shipping.phone}</p><p className="mt-1 break-words text-xs text-[#6b6e70]">{order.items.map((item) => `${item.name} × ${item.quantity}`).join(" · ")}</p></div><div className="flex items-center justify-between gap-4 sm:justify-end"><strong>{money(order.total)}</strong><Link href="/admin/orders" className="text-xs font-semibold text-[#4d6700] underline">Open</Link></div></article>)}</div> : <p className="py-12 text-center text-sm text-[#6b6e70]">No recent orders in this status.</p>}
      </section>
      <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[
        ["Products Master", "/admin/products", "inventory_2"], ["Customers", "/admin/customers", "group"], ["Revenue Reports", "/admin/reports", "bar_chart"], ["Settings & Logs", "/admin/settings", "tune"],
      ].map(([label, href, icon]) => <Link key={href} href={href} className="flex min-h-14 items-center gap-3 rounded-xl border border-[#e1e3de] bg-white px-4 text-sm font-semibold hover:bg-[#f3f4f1]"><span className="material-symbols-outlined text-[#4d6700]">{icon}</span>{label}</Link>)}</section>
    </div>
  </main>;
}
