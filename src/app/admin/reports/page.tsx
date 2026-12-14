import React from "react";
import { getAdminAnalytics, getOrders } from "@/lib/storage";
import { WorkflowOrderStatus } from "@/types";
import { normalizeOrderStatus } from "@/lib/orderWorkflow";

const eyebrow =
  "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const panel = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";

const STATUSES: WorkflowOrderStatus[] = ["Pending", "Pending Confirmation", "Confirmed", "Cancelled", "Completed"];

export default async function AdminReportsPage() {
  const [analytics, orders] = await Promise.all([
    getAdminAnalytics(),
    getOrders(),
  ]);
  const normalizedOrders = orders.map(normalizeOrderStatus);

  const statusCounts = STATUSES.map((status) => ({
    status,
    count: normalizedOrders.filter((order) => order.status === status).length,
  }));
  const maxStatus = Math.max(1, ...statusCounts.map((row) => row.count));

  const productRows = new Map<
    string,
    { name: string; units: number; revenue: number }
  >();
  for (const order of normalizedOrders) {
    if (order.status !== "Completed") continue;
    for (const item of order.items) {
      const current = productRows.get(item.productId) ?? {
        name: item.name,
        units: 0,
        revenue: 0,
      };
      current.units += item.quantity;
      current.revenue += item.price * item.quantity;
      productRows.set(item.productId, current);
    }
  }
  const topProducts = [...productRows.values()]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);
  const maxProductRevenue = Math.max(
    1,
    ...topProducts.map((row) => row.revenue)
  );

  const cityRows = new Map<string, number>();
  for (const order of orders) {
    const city = order.shipping.city.trim() || "Unknown";
    cityRows.set(city, (cityRows.get(city) ?? 0) + 1);
  }
  const topCities = [...cityRows.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <main className="space-y-space-xl">
      <section data-motion-reveal>
        <span className={`${eyebrow} text-[#4d6700]`}>Commerce</span>
        <h1 className="mt-space-xs text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-[#191c1b]">
          Orders &amp; Follow-up Reports
        </h1>
        <p className="mt-space-xs max-w-2xl text-[14px] leading-6 text-[#6b6e70]">
          Order values and status counts from stored records. Checkout does not collect payment, so these totals show order value rather than payments received.
        </p>

        <div className="mt-space-md grid grid-cols-2 gap-space-sm lg:grid-cols-4">
          {[
            {
              label: "Active order value",
              value: `PKR ${analytics.activeOrderValue.toLocaleString()}`,
              icon: "payments",
            },
            {
              label: "Total orders",
              value: analytics.totalOrders.toLocaleString(),
              icon: "receipt_long",
            },
            {
              label: "Completed revenue",
              value: `PKR ${analytics.completedRevenue.toLocaleString()}`,
              icon: "task_alt",
            },
            {
              label: "Confirmed & completed capacity",
              value: `${analytics.totalCapacityWhSold.toLocaleString()}Wh`,
              icon: "battery_charging_full",
            },
            {
              label: "Awaiting customer confirmation",
              value: analytics.pendingConfirmationCount.toLocaleString(),
              icon: "fact_check",
            },
          ].map((stat) => (
            <div key={stat.label} className={panel}>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#edeeeb] text-[#4d6700]">
                <span className="material-symbols-outlined text-[20px]">
                  {stat.icon}
                </span>
              </span>
              <p className="mt-space-sm text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
                {stat.label}
              </p>
              <p className="mt-1 text-[20px] font-semibold text-[#191c1b]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        data-motion-reveal
        className="grid grid-cols-1 gap-space-md lg:grid-cols-2"
      >
        <div className={panel}>
          <span className={`${eyebrow} text-[#4d6700]`}>Order Pipeline</span>
          <h2 className="mt-space-xs text-[20px] font-semibold text-[#191c1b]">
            Status distribution
          </h2>
          <div className="mt-space-md space-y-space-sm">
            {statusCounts.map((row) => (
              <div key={row.status}>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-[#191c1b]">
                    {row.status}
                  </span>
                  <span className="text-[#6b6e70]">{row.count} orders</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#edeeeb]">
                  <div
                    className={`h-full rounded-full ${
                      row.status === "Cancelled"
                        ? "bg-[#93000a]"
                        : row.status === "Completed"
                          ? "bg-[#a4d700]"
                          : "bg-[#17191b]"
                    }`}
                    style={{ width: `${Math.round((row.count / maxStatus) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={panel}>
          <span className={`${eyebrow} text-[#4d6700]`}>Demand by Region</span>
          <h2 className="mt-space-xs text-[20px] font-semibold text-[#191c1b]">
            Top customer cities
          </h2>
          <div className="mt-space-md space-y-space-sm">
            {topCities.length ? (
              topCities.map(([city, count], index) => (
                <div
                  key={city}
                  className="flex items-center gap-space-sm rounded-lg bg-[#f3f4f1] p-space-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#17191b] text-[12px] font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="flex-1 truncate text-[13px] font-semibold text-[#191c1b]">
                    {city}
                  </span>
                  <span className="text-[12px] text-[#6b6e70]">
                    {count} order{count === 1 ? "" : "s"}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-[13px] text-[#6b6e70]">
                No customer cities recorded yet.
              </p>
            )}
          </div>
        </div>
      </section>

      <section data-motion-reveal className={panel}>
        <span className={`${eyebrow} text-[#4d6700]`}>Hardware Performance</span>
        <h2 className="mt-space-xs text-[20px] font-semibold text-[#191c1b]">
          Completed order products
        </h2>
        <div className="mt-space-md space-y-space-sm">
          {topProducts.length ? (
            topProducts.map((row) => (
              <div key={row.name} className="rounded-lg border border-[#c5c6ca]/30 p-space-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#191c1b]">
                    {row.name}
                  </span>
                  <span className="text-[12px] font-semibold text-[#4d6700]">
                    PKR {row.revenue.toLocaleString()} · {row.units} unit
                    {row.units === 1 ? "" : "s"}
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#edeeeb]">
                  <div
                    className="h-full rounded-full bg-[#bcf511]"
                    style={{
                      width: `${Math.round((row.revenue / maxProductRevenue) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className="text-[13px] text-[#6b6e70]">
              No completed sales available for reporting.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
