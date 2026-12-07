"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { AdminAnalytics } from "@/types";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const panel = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";

function statusClass(status: string) {
  if (status === "Delivered" || status === "Done") return "bg-[#b9f208]/30 text-[#151f00]";
  if (status === "Dispatched" || status === "Confirmed") return "bg-[#17191b] text-white";
  if (status === "Processing") return "bg-[#edeeeb] text-[#191c1b]";
  return "bg-[#ffdad6] text-[#93000a]";
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [stats, setStats] = useState<AdminAnalytics | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [range, setRange] = useState("Today");
  const [orderTab, setOrderTab] = useState("ALL");

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated || user?.role !== "admin") {
        router.push("/account/login");
        return;
      }

      fetch("/api/admin/stats")
        .then((res) => res.json())
        .then((data) => {
          if (data.stats) {
            setStats(data.stats);
          }
        })
        .catch((err) => console.error("Error loading stats:", err))
        .finally(() => setLoadingStats(false));
    }
  }, [user, isAuthenticated, isLoading, router]);

  if (isLoading || loadingStats || !stats) {
    return (
      <main className="flex min-h-[70vh] w-full items-center justify-center">
        <div className="flex items-center gap-3 text-[13px] text-[#6b6e70]">
          <span className="material-symbols-outlined text-[24px] animate-spin text-[#191c1b]">progress_activity</span>
          <span>Accessing Enterprise Command Center...</span>
        </div>
      </main>
    );
  }

  const chartRows = stats.recentOrders.slice(0, 7).map((order) => ({
    id: order.id,
    total: order.total,
    label: new Date(order.createdAt).toLocaleDateString("en-PK", { month: "short", day: "numeric" }),
  }));
  const chartMax = Math.max(...chartRows.map((row) => row.total), 1);

  const leaderboard = Object.values(
    stats.recentOrders.reduce<Record<string, { name: string; quantity: number; revenue: number }>>((acc, order) => {
      order.items.forEach((item) => {
        const current = acc[item.name] ?? { name: item.name, quantity: 0, revenue: 0 };
        current.quantity += item.quantity;
        current.revenue += item.price * item.quantity;
        acc[item.name] = current;
      });
      return acc;
    }, {})
  )
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 4);

  const visibleOrders = stats.recentOrders.filter((order) => orderTab === "ALL" || order.status === orderTab);

  return (
    <main className="w-full bg-[#f9faf7]">
      {/* Header */}
      <section data-motion-reveal className="w-full pt-space-md pb-space-lg">
        <div className="flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <span className={`${eyebrow} inline-flex items-center gap-2 text-[#4d6700]`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
              Operations Command Center • Karachi Distribution Hub
            </span>
            <h1 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.01em] text-[#191c1b]">
              Executive Telemetry &amp; Logistics Overview
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-space-sm">
            <div className="flex items-center gap-1 rounded-lg bg-[#edeeeb] p-1">
              {["Today", "Last 7 Days", "Month to Date", "Custom"].map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setRange(label)}
                  className={`min-h-9 rounded-md px-space-sm py-1.5 text-[12px] font-semibold transition-colors ${
                    range === label ? "bg-white text-[#151f00] shadow-sm" : "text-[#6b6e70] hover:text-[#191c1b]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#17191b] px-space-md py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white opacity-70"
            >
              <span className="material-symbols-outlined wq-compact text-[18px]">sim_card_download</span>
              Export Report
            </button>
          </div>
        </div>
      </section>

      {/* Live telemetry ribbon */}
      <section className="w-full rounded-xl border border-[#c5c6ca]/30 bg-[#edeeeb] px-space-md py-space-sm">
        <div className="flex flex-wrap items-center gap-x-space-lg gap-y-space-xs text-[12px] text-[#44474a]">
          <span className="inline-flex items-center gap-2 font-semibold text-[#191c1b]">
            <span className={`${eyebrow} rounded bg-[#17191b] px-2 py-0.5 text-white`}>Live Telemetry</span>
            Karachi Hub Online
          </span>
          <span>Active Order Value: <strong className="text-[#191c1b]">PKR {stats.totalRevenue.toLocaleString()}</strong></span>
          <span>Active Orders: <strong className="text-[#191c1b]">{stats.totalOrders} Total</strong></span>
          <span>Orders Awaiting Customer Confirmation: <strong className="text-[#93000a]">{stats.pendingCount}</strong></span>
          <span>Fulfillment Rate: <strong className="text-[#4d6700]">
            {stats.totalOrders > 0 ? Math.round((stats.deliveredCount / stats.totalOrders) * 100) : 0}% delivered
          </strong></span>
        </div>
      </section>

      {/* KPI cards */}
      <section data-motion-stagger className="mt-space-xl grid grid-cols-1 gap-space-md md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Active Order Value",
            value: `PKR ${stats.totalRevenue.toLocaleString()}`,
            icon: "payments",
            tone: "bg-[#b9f208]/25 text-[#151f00]",
            foot: `Avg: PKR ${(stats.totalOrders > 0 ? Math.round(stats.totalRevenue / stats.totalOrders) : 0).toLocaleString()}`,
          },
          {
            label: "All Orders",
            value: `${stats.totalOrders} Orders`,
            icon: "local_shipping",
            tone: "bg-[#f3f4f1] text-[#191c1b]",
            foot: `${stats.deliveredCount} Delivered • ${stats.dispatchedCount} in Transit`,
          },
          {
            label: "Pending Order Confirmations",
            value: `${stats.pendingCount} Pending`,
            icon: "fact_check",
            tone: "bg-[#ffdad6] text-[#93000a]",
            foot: "Waiting for customer on WhatsApp",
          },
          {
            label: "Capacity in Active Orders",
            value: `${stats.totalCapacityWhSold.toLocaleString()} Wh`,
            icon: "battery_charging_full",
            tone: "bg-[#b9f208]/25 text-[#151f00]",
            foot: "LiFePO4 Chemistry",
          },
        ].map((kpi) => (
          <div key={kpi.label} className={panel}>
            <div className="flex items-start justify-between gap-space-sm">
              <div>
                <p className={`${eyebrow} text-[#6b6e70]`}>{kpi.label}</p>
                <p className="mt-space-xs text-[36px] font-bold leading-10 tracking-[-0.02em] text-[#191c1b]">{kpi.value}</p>
              </div>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${kpi.tone}`}>
                <span className="material-symbols-outlined text-[20px]">{kpi.icon}</span>
              </span>
            </div>
            <p className="mt-space-md border-t border-[#c5c6ca]/30 pt-space-sm text-[11px] text-[#6b6e70]">{kpi.foot}</p>
          </div>
        ))}
      </section>

      {/* Analytics grid */}
      <section data-motion-reveal className="mt-space-xl grid grid-cols-1 gap-space-md lg:grid-cols-12">
        <div className={`${panel} lg:col-span-7`}>
          <div className="flex items-start justify-between gap-space-sm">
            <div>
              <span className={`${eyebrow} text-[#4d6700]`}>Power Capacity Sales Flow</span>
              <h2 className="mt-space-xs text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
                Order Value by Recent Order
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">
              <span className="h-2 w-2 rounded-full bg-[#4d6700]" />
              Live Orders
            </span>
          </div>
          <div className="mt-space-lg flex h-48 items-end gap-space-sm">
            {chartRows.length ? (
              chartRows.map((row) => (
                <div key={row.id} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-[10px] font-semibold text-[#6b6e70]">
                    {(row.total / 1000).toFixed(0)}k
                  </span>
                  <div
                    className="w-full rounded-t-lg bg-[#4d6700]"
                    style={{ height: `${Math.max((row.total / chartMax) * 100, 6)}%` }}
                  />
                  <span className="text-[10px] text-[#6b6e70]">{row.label}</span>
                </div>
              ))
            ) : (
              <p className="m-auto text-[13px] text-[#6b6e70]">No recent orders available for charting.</p>
            )}
          </div>
        </div>

        <div className={`${panel} lg:col-span-5`}>
          <span className={`${eyebrow} text-[#4d6700]`}>Active Fleet Deployment Telemetry</span>
          <h2 className="mt-space-xs text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
            Dispatch Status
          </h2>
          <div className="mt-space-lg space-y-space-sm">
            {[
              { label: "Dispatched", value: stats.dispatchedCount, icon: "local_shipping", tone: "bg-[#17191b] text-white" },
              { label: "Processing", value: stats.processingCount, icon: "inventory_2", tone: "bg-[#edeeeb] text-[#191c1b]" },
              { label: "Delivered", value: stats.deliveredCount, icon: "check_circle", tone: "bg-[#b9f208]/25 text-[#151f00]" },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between rounded-lg bg-[#f3f4f1] p-space-md">
                <span className="flex items-center gap-space-sm text-[13px] font-semibold text-[#191c1b]">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${row.tone}`}>
                    <span className="material-symbols-outlined wq-compact text-[18px]">{row.icon}</span>
                  </span>
                  {row.label}
                </span>
                <span className="text-[20px] font-bold text-[#191c1b]">{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`${panel} lg:col-span-7`}>
          <div className="flex items-center justify-between">
            <div>
              <span className={`${eyebrow} text-[#4d6700]`}>Catalog Telemetry</span>
              <h2 className="mt-space-xs text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
                Hardware Leaderboard
              </h2>
            </div>
            <Link href="/power-stations" className="text-[12px] font-semibold text-[#4d6700] hover:underline">
              Open Catalog
            </Link>
          </div>
          <div className="mt-space-md space-y-space-sm">
            {leaderboard.length ? (
              leaderboard.map((item, index) => (
                <div key={item.name} className="flex items-center gap-space-sm rounded-lg bg-[#f3f4f1] p-space-sm">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#17191b] text-[12px] font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="flex-1 truncate text-[13px] font-semibold text-[#191c1b]">{item.name}</span>
                  <span className="text-[12px] text-[#6b6e70]">{item.quantity} units</span>
                  <span className="text-[12px] font-semibold text-[#4d6700]">PKR {item.revenue.toLocaleString()}</span>
                </div>
              ))
            ) : (
              <p className="text-[13px] text-[#6b6e70]">No hardware telemetry available.</p>
            )}
          </div>
        </div>

        <div className={`${panel} lg:col-span-5`}>
          <span className={`${eyebrow} text-[#4d6700]`}>Quick Dispatch</span>
          <h2 className="mt-space-xs text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
            Operator Shortcuts
          </h2>
          <div className="mt-space-md grid grid-cols-1 gap-space-sm sm:grid-cols-2">
            {[
              { icon: "receipt_long", label: "Open Orders Console", href: "/admin/orders", tone: "bg-[#b9f208] text-[#151f00]" },
              { icon: "chat", label: `${stats.pendingCount} Pending Orders`, href: "/admin/orders", tone: "bg-[#ffdad6] text-[#93000a]" },
              { icon: "inventory_2", label: "Products Master", href: "/admin/products", tone: "bg-[#edeeeb] text-[#191c1b]" },
              { icon: "group", label: "Customers & VIPs", href: "/admin/customers", tone: "bg-[#edeeeb] text-[#191c1b]" },
              { icon: "bar_chart", label: "Revenue Reports", href: "/admin/reports", tone: "bg-[#edeeeb] text-[#191c1b]" },
              { icon: "tune", label: "Settings & Logs", href: "/admin/settings", tone: "bg-[#edeeeb] text-[#191c1b]" },
            ].map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex min-h-14 items-center gap-space-sm rounded-lg border border-[#c5c6ca]/30 bg-white px-space-sm py-space-sm text-[12px] font-semibold text-[#191c1b] hover:bg-[#f3f4f1]"
              >
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${action.tone}`}>
                  <span className="material-symbols-outlined wq-compact text-[18px]">{action.icon}</span>
                </span>
                {action.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent operations */}
      <section data-motion-reveal className={`${panel} mt-space-xl`}>
        <div className="flex flex-col justify-between gap-space-md border-b border-[#c5c6ca]/30 pb-space-md md:flex-row md:items-end">
          <div>
            <span className={`${eyebrow} text-[#4d6700]`}>Recent Operations &amp; Dispatch Log</span>
            <h2 className="mt-space-xs text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
              Live feed of orders processed across Pakistan hubs
            </h2>
          </div>
          <Link href="/admin/orders" className="text-[12px] font-semibold text-[#4d6700] hover:underline">
            View Full Orders Console
          </Link>
        </div>
        <div className="mt-space-md flex flex-wrap gap-1.5">
          {[
            { value: "ALL", label: `All Recent (${stats.recentOrders.length})` },
            { value: "Pending Verification", label: `Pending Verification (${stats.pendingCount})` },
            { value: "Confirmed", label: `Confirmed (${stats.confirmedCount})` },
            { value: "Dispatched", label: `Dispatched (${stats.dispatchedCount})` },
            { value: "Delivered", label: `Delivered (${stats.deliveredCount})` },
            { value: "Done", label: `Done (${stats.doneCount})` },
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setOrderTab(tab.value)}
              className={`min-h-9 rounded-full px-space-sm py-1.5 text-[11px] font-semibold transition-colors ${
                orderTab === tab.value
                  ? "bg-[#17191b] text-white"
                  : "bg-[#f3f4f1] text-[#6b6e70] hover:text-[#191c1b]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-space-md hidden overflow-x-auto lg:block">
          <table className="w-full border-collapse text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#c5c6ca]/30 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
                <th className="p-space-sm">Order ID</th>
                <th className="p-space-sm">Customer</th>
                <th className="p-space-sm">Destination</th>
                <th className="p-space-sm">Hardware</th>
                <th className="p-space-sm">Total</th>
                <th className="p-space-sm">Payment</th>
                <th className="p-space-sm">Stage</th>
                <th className="p-space-sm text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c5c6ca]/20">
              {visibleOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#f9faf7]">
                  <td className="p-space-sm font-bold text-[#191c1b]">#{order.id}</td>
                  <td className="p-space-sm">
                    <p className="font-semibold text-[#191c1b]">{order.shipping.fullName}</p>
                    <p className="text-[10px] text-[#6b6e70]">{order.shipping.phone}</p>
                  </td>
                  <td className="p-space-sm text-[#44474a]">{order.shipping.city}, {order.shipping.province}</td>
                  <td className="max-w-[220px] truncate p-space-sm text-[#191c1b]">
                    {order.items.map((item) => `${item.name} (x${item.quantity})`).join(", ")}
                  </td>
                  <td className="p-space-sm font-semibold text-[#191c1b]">PKR {order.total.toLocaleString()}</td>
                  <td className="p-space-sm capitalize text-[#44474a]">{order.paymentMethod === "whatsapp" ? "WhatsApp" : order.paymentMethod.replace("_", " ")}</td>
                  <td className="p-space-sm">
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusClass(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-space-sm text-right">
                    <Link href="/admin/orders" className="text-[12px] font-semibold text-[#4d6700] hover:underline">
                      Inspect
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-space-md space-y-space-sm lg:hidden">
          {visibleOrders.map((order) => (
            <div key={order.id} className="rounded-xl border border-[#c5c6ca]/30 bg-[#f9faf7] p-space-md">
              <div className="flex items-start justify-between gap-space-sm">
                <div>
                  <p className="font-bold text-[#191c1b]">#{order.id}</p>
                  <p className="text-[11px] text-[#6b6e70]">{order.shipping.fullName} • {order.shipping.city}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusClass(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <p className="mt-space-sm truncate text-[12px] text-[#44474a]">
                {order.items.map((item) => `${item.name} x${item.quantity}`).join(", ")}
              </p>
              <div className="mt-space-sm flex items-center justify-between">
                <span className="text-[13px] font-semibold text-[#191c1b]">PKR {order.total.toLocaleString()}</span>
                <Link href="/admin/orders" className="text-[12px] font-semibold text-[#4d6700] hover:underline">
                  Inspect
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-space-md flex items-center justify-between border-t border-[#c5c6ca]/30 pt-space-md text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
          <span>Showing {visibleOrders.length} of {stats.recentOrders.length} entries</span>
          <div className="flex items-center gap-1">
            <button type="button" disabled className="rounded-md bg-[#f3f4f1] px-2 py-1 opacity-60">Prev</button>
            <span className="rounded-md bg-[#17191b] px-2 py-1 text-white">1</span>
            <button type="button" disabled className="rounded-md bg-[#f3f4f1] px-2 py-1 opacity-60">Next</button>
          </div>
        </div>
      </section>
    </main>
  );
}
