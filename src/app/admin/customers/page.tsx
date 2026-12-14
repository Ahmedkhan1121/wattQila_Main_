import React from "react";
import { getOrders, getUsers } from "@/lib/storage";
import { User } from "@/types";
import { normalizeOrderStatus } from "@/lib/orderWorkflow";

const eyebrow =
  "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const panel = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";

interface CustomerStats {
  orders: number;
  spent: number;
  lastOrder: string;
}

export default async function AdminCustomersPage() {
  const [records, orders] = await Promise.all([getUsers(), getOrders()]);

  // Never expose stored password hashes to the rendered page.
  const customers = records
    .map((record) => record.user)
    .filter((user) => user.role === "customer")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const statsByUser = new Map<string, CustomerStats>();
  const statsByEmail = new Map<string, CustomerStats>();
  for (const order of orders) {
    const email = order.shipping.email.trim().toLowerCase();
    const status = normalizeOrderStatus(order).status;
    const current = (order.userId && statsByUser.get(order.userId)) || statsByEmail.get(email) || {
      orders: 0,
      spent: 0,
      lastOrder: order.createdAt,
    };
    current.orders += 1;
    if (status === "Completed") current.spent += order.total;
    if (order.createdAt > current.lastOrder) current.lastOrder = order.createdAt;
    if (order.userId) statsByUser.set(order.userId, current);
    if (email) statsByEmail.set(email, current);
  }

  const withOrders = customers.filter(
    (customer) => ((statsByUser.get(customer.id) || statsByEmail.get(customer.email.toLowerCase()))?.orders ?? 0) > 0
  ).length;
  const totalSpend = orders
    .filter((order) => normalizeOrderStatus(order).status === "Completed")
    .reduce((sum, order) => sum + order.total, 0);

  const formatDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? "—"
      : date.toLocaleDateString("en-PK", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
  };

  return (
    <main className="space-y-space-xl">
      <section data-motion-reveal>
        <span className={`${eyebrow} text-[#4d6700]`}>Relationships</span>
        <h1 className="mt-space-xs text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-[#191c1b]">
          Customers &amp; VIPs
        </h1>
        <p className="mt-space-xs max-w-2xl text-[14px] leading-6 text-[#6b6e70]">
          Registered customer accounts with order history derived from live
          order records. Password data is never rendered.
        </p>

        <div className="mt-space-md grid grid-cols-1 gap-space-sm sm:grid-cols-3">
          {[
            { label: "Registered customers", value: customers.length, icon: "group" },
            { label: "Customers with orders", value: withOrders, icon: "shopping_bag" },
            {
              label: "Completed customer revenue",
              value: `PKR ${totalSpend.toLocaleString()}`,
              icon: "payments",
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
              <p className="mt-1 text-[22px] font-semibold text-[#191c1b]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section data-motion-reveal className={panel}>
        <div className="flex flex-col justify-between gap-space-sm md:flex-row md:items-end">
          <div>
            <span className={`${eyebrow} text-[#4d6700]`}>Customer Ledger</span>
            <h2 className="mt-space-xs text-[20px] font-semibold text-[#191c1b]">
              Registered accounts
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#edeeeb] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
            Sanitized view
          </span>
        </div>

        {customers.length === 0 ? (
          <p className="mt-space-md rounded-lg bg-[#f3f4f1] p-space-md text-[13px] text-[#6b6e70]">
            No customer accounts have been registered yet.
          </p>
        ) : (
          <div className="mt-space-md overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#c5c6ca]/40 text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">
                  <th className="pb-space-sm pr-space-sm">Customer</th>
                  <th className="pb-space-sm pr-space-sm">Contact</th>
                  <th className="pb-space-sm pr-space-sm">Profile address</th>
                  <th className="pb-space-sm pr-space-sm">Orders</th>
                  <th className="pb-space-sm pr-space-sm">Spend</th>
                  <th className="pb-space-sm">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c5c6ca]/30">
                {customers.map((customer: User) => {
                  const stats = statsByUser.get(customer.id) || statsByEmail.get(customer.email.toLowerCase());
                  return (
                    <tr key={customer.id} className="align-middle">
                      <td className="py-space-sm pr-space-sm">
                        <div className="flex items-center gap-space-sm">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17191b] text-[11px] font-bold text-white">
                            {customer.name.charAt(0).toUpperCase()}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#191c1b]">
                              {customer.name}
                            </p>
                            <p className="truncate text-[11px] text-[#6b6e70]">
                              {customer.id}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-space-sm pr-space-sm text-[#44474a]">
                        <p className="truncate">{customer.email}</p>
                        <p className="truncate text-[11px] text-[#6b6e70]">
                          {customer.phone || "—"}
                        </p>
                      </td>
                      <td className="py-space-sm pr-space-sm text-[#44474a]">
                        {[customer.defaultShipping?.address, customer.defaultShipping?.city, customer.defaultShipping?.province].filter(Boolean).join(", ") || "—"}
                      </td>
                      <td className="py-space-sm pr-space-sm font-semibold text-[#191c1b]">
                        {stats?.orders ?? 0}
                      </td>
                      <td className="py-space-sm pr-space-sm font-semibold text-[#191c1b]">
                        PKR {(stats?.spent ?? 0).toLocaleString()}
                      </td>
                      <td className="py-space-sm text-[#6b6e70]">
                        {formatDate(customer.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
