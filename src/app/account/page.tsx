"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Order } from "@/types";

export default function CustomerAccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout, updateProfile } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressForm, setAddressForm] = useState({
    city: "",
    province: "",
    address: "",
    postalCode: "",
  });
  const [profilePhone, setProfilePhone] = useState("");
  const [addressSaved, setAddressSaved] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/account/login");
      return;
    }

    if (user) {
      // Deferred so the form state update doesn't cascade inside the effect.
      queueMicrotask(() =>
        setAddressForm({
          city: user.defaultShipping?.city || "Karachi",
          province: user.defaultShipping?.province || "Sindh",
          address: user.defaultShipping?.address || "",
          postalCode: user.defaultShipping?.postalCode || "",
        })
      );
      setProfilePhone(user.phone || "");

      // Fetch customer orders (the API now scopes results to the session user)
      fetch(`/api/orders?email=${encodeURIComponent(user.email)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.orders) {
            setOrders(data.orders);
          }
        })
        .catch((err) => console.error("Error fetching orders:", err))
        .finally(() => setLoadingOrders(false));
    }
  }, [user, isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (!user || window.location.hash !== "#contact-address") return;
    setIsEditingAddress(true);
    window.setTimeout(() => {
      document.getElementById("contact-address")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 50);
  }, [user]);

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const ok = await updateProfile({
      phone: profilePhone.trim(),
      defaultShipping: {
        fullName: user.name,
        email: user.email,
        phone: user.phone,
        city: addressForm.city,
        province: addressForm.province,
        address: addressForm.address,
        postalCode: addressForm.postalCode,
      },
    });

    if (ok) {
      setAddressSaved(true);
      setIsEditingAddress(false);
      setTimeout(() => setAddressSaved(false), 3000);
    }
  };

  if (isLoading || !user) {
    return (
      <main className="flex min-h-[70vh] w-full items-center justify-center bg-[#f9faf7]">
        <div className="flex items-center gap-3 text-sm text-[#6b6e70]">
          <span className="material-symbols-outlined animate-spin text-[24px] text-[#191c1b]">
            progress_activity
          </span>
          <span>Loading your account dashboard...</span>
        </div>
      </main>
    );
  }

  const latestOrder = orders.length > 0 ? orders[0] : null;
  const activeShipments = orders.filter((o) => {
    const status = String(o.status).toLowerCase();
    return status !== "completed" && status !== "cancelled";
  }).length;
  const registeredSystems = orders.reduce(
    (total, order) => total + (order.items?.length || 0),
    0
  );

  return (
    <>
      {/* Mobile portal header */}
      <div className="fixed inset-x-0 top-0 z-[60] flex h-16 items-center justify-between border-b border-[#c5c6ca]/30 bg-[#f9faf7]/90 px-margin-mobile backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#000000] text-[11px] font-bold text-white">
            {user.name ? user.name.slice(0, 2).toUpperCase() : "WQ"}
          </span>
          <div className="flex flex-col">
            <span className="text-[13px] font-bold leading-none text-[#191c1b]">Customer Portal</span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.08em] text-[#4d6700]">Overview</span>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          aria-label="Sign out"
          className="flex h-11 w-11 items-center justify-center text-[#6b6e70] transition-colors hover:text-[#93000a]"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
        </button>
      </div>

      <main className="min-h-screen w-full bg-[#f9faf7] pb-28 lg:pb-20">
        {/* Desktop grid-status ribbon */}
        <div className="hidden border-b border-[#c5c6ca]/30 bg-[#191c1b] text-white lg:block">
          <div className="mx-auto flex h-9 max-w-[1360px] items-center justify-between px-margin text-[10px] font-semibold uppercase tracking-[0.08em]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#b9f208]" />
              Grid Sync: DHA Karachi Hub
            </span>
            <span className="text-white/50">Client Hardware Hub • Tier-1 Account</span>
          </div>
        </div>

        <div className="mx-auto max-w-[1360px] wq-gutter pt-20 lg:pt-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Desktop sidebar */}
            <aside className="hidden lg:col-span-2 lg:block">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-xl border border-[#c5c6ca]/40 bg-white p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Client Hardware Hub</p>
                  <nav className="mt-3 space-y-1">
                    {[
                      { icon: "grid_view", label: "Overview", href: "/account", active: true },
                      { icon: "inventory_2", label: "My Orders", href: "/account/orders" },
                      { icon: "favorite", label: "My Wishlist" },
                      { icon: "pin_drop", label: "My Contact Details" },
                      { icon: "receipt_long", label: "My Invoices" },
                      { icon: "support_agent", label: "Support", href: "/contact" },
                      { icon: "account_circle", label: "My Profile" },
                    ].map((item) => {
                      const content = (
                        <>
                          <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                          <span>{item.label}</span>
                          {item.active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#b9f208]" />}
                        </>
                      );
                      return item.href ? (
                        <Link
                          key={item.label}
                          href={item.href}
                          className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[12px] font-medium transition-colors ${
                            item.active
                              ? "bg-[#f3f4f1] text-[#191c1b]"
                              : "text-[#6b6e70] hover:bg-[#f9faf7] hover:text-[#191c1b]"
                          }`}
                        >
                          {content}
                        </Link>
                      ) : (
                        <span
                          key={item.label}
                          className="flex cursor-default items-center gap-2.5 rounded-lg px-3 py-2.5 text-[12px] font-medium text-[#75777a]/70"
                        >
                          {content}
                        </span>
                      );
                    })}
                  </nav>
                </div>

                <div className="rounded-xl border border-[#b9f208]/40 bg-[#bcf511]/15 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">Warranty Guard</p>
                  <p className="mt-1 text-[14px] font-semibold text-[#191c1b]">ACTIVE</p>
                  <p className="mt-1 text-[11px] leading-4 text-[#6b6e70]">
                    Hardware Warranty Verification Tag
                  </p>
                </div>
              </div>
            </aside>

            {/* Main dashboard */}
            <section className="space-y-8 lg:col-span-10">
              {/* Mobile tab strip */}
              <div className="scrollbar-none -mx-margin-mobile flex gap-2 overflow-x-auto px-margin-mobile pb-1 lg:hidden">
                {["Overview", "Orders", "Order Status", "Wishlist", "Addresses", "Invoices", "Support", "Profile"].map(
                  (tab, idx) => (
                    <span
                      key={tab}
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] ${
                        idx === 0
                          ? "bg-[#000000] text-white"
                          : "bg-[#edeeeb] text-[#6b6e70]"
                      }`}
                    >
                      {tab}
                    </span>
                  )
                )}
              </div>

              {/* Welcome header */}
              <div className="flex flex-col gap-5 rounded-xl border border-[#c5c6ca]/40 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#000000] text-[18px] font-bold tracking-wider text-white">
                    {user.name ? user.name.slice(0, 2).toUpperCase() : "WQ"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-[22px] font-semibold leading-[30px] tracking-[-0.02em] text-[#191c1b]">
                        Welcome Back, {user.name.split(" ")[0]}
                      </h1>
                      <span className="rounded-full bg-[#bcf511]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#151f00]">
                        {user.role === "admin" ? "Admin Staff" : "Official Owner"}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] text-[#6b6e70]">
                      {user.email} • {user.phone || "No phone linked"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#4d6700]">
                      Account ID: {user.id || "WQ-KH-9021"} • Registered to Karachi Hub
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/power-stations"
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#c5c6ca]/50 bg-white px-4 text-[12px] font-semibold text-[#191c1b] transition-colors hover:bg-[#f3f4f1]"
                  >
                    <span className="material-symbols-outlined text-[18px]">storefront</span>
                    Browse Storefront
                  </Link>
                  <Link
                    href="/account/orders"
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#000000] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#1a1c1e]"
                  >
                    <span className="material-symbols-outlined text-[18px]">receipt_long</span>
                    My Orders ({orders.length})
                  </Link>
                  {user.role === "admin" && (
                    <Link
                      href="/admin/dashboard"
                      className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#bcf511] px-4 text-[12px] font-semibold text-[#151f00] transition-colors hover:bg-[#b9f208]"
                    >
                      <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
                      Admin Console
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#c5c6ca]/50 px-4 text-[12px] font-semibold text-[#6b6e70] transition-colors hover:border-[#ba1a1a]/40 hover:text-[#93000a]"
                  >
                    <span className="material-symbols-outlined text-[18px]">logout</span>
                    Sign Out
                  </button>
                </div>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { icon: "inventory_2", label: "Total Orders", value: String(orders.length).padStart(2, "0"), note: "Lifetime orders" },
                  { icon: "receipt_long", label: "Active Orders", value: String(activeShipments).padStart(2, "0"), note: "Awaiting completion" },
                  { icon: "favorite", label: "Registered Systems", value: String(registeredSystems).padStart(2, "0"), note: "Items in order history" },
                  { icon: "verified_user", label: "Warranty Guard", value: "Active", note: "Active hardware coverage" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-[#c5c6ca]/40 bg-white p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <span className="material-symbols-outlined text-[20px] text-[#4d6700]">{stat.icon}</span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">{stat.label}</span>
                    </div>
                    <p className="mt-3 text-[30px] font-bold leading-10 tracking-tight text-[#191c1b]">{stat.value}</p>
                    <p className="text-[11px] text-[#6b6e70]">{stat.note}</p>
                  </div>
                ))}
              </div>              {/* Latest order status */}
              {latestOrder && (
                <section className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 shadow-sm sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">Latest order</p><h2 className="mt-1 text-lg font-semibold">{latestOrder.id}</h2><p className="mt-1 text-xs text-[#6b6e70]">{latestOrder.items.map((item) => `${item.name} × ${item.quantity}`).join(" · ")}</p></div>
                    <span className="rounded-full bg-[#f0f1ee] px-3 py-1 text-xs font-bold">{latestOrder.status}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e8e9e5] pt-4"><span className="font-semibold">PKR {latestOrder.total.toLocaleString()}</span><Link href="/account/orders" className="text-xs font-semibold text-[#4d6700] underline">View order history</Link></div>
                </section>
              )}

              {/* Recent activity + quick modules */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 lg:col-span-7 sm:p-6">
                  <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-3">
                    <h2 className="text-[16px] font-semibold text-[#191c1b]">Recent Orders &amp; Deployments</h2>
                    <Link href="/account/orders" className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#4d6700] hover:underline">
                      View All
                    </Link>
                  </div>
                  <div className="mt-4 divide-y divide-[#c5c6ca]/30">
                    {orders.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="truncate font-mono text-[12px] font-bold text-[#191c1b]">#{order.id}</p>
                          <p className="mt-0.5 text-[11px] text-[#6b6e70]">
                            {order.items?.[0]?.name || "WATTQILA system"} • PKR {order.total.toLocaleString()}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#f3f4f1] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">
                          {order.status}
                        </span>
                      </div>
                    ))}
                    {orders.length === 0 && (
                      <p className="py-6 text-center text-[12px] text-[#6b6e70]">
                        No orders have been placed yet.
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
                  {[
                    { icon: "inventory_2", label: "My Orders", note: "History & invoices", href: "/account/orders" },
                    { icon: "pin_drop", label: "Addresses", note: "Your saved contact address", href: "/account" },
                    { icon: "support_agent", label: "Support", note: "Engineering assistance", href: "/contact" },
                  ].map((module) => (
                    <Link
                      key={module.label}
                      href={module.href}
                      className="flex items-start gap-3 rounded-xl border border-[#c5c6ca]/40 bg-white p-4 transition-colors hover:bg-[#f9faf7]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f3f4f1] text-[#4d6700]">
                        <span className="material-symbols-outlined text-[18px]">{module.icon}</span>
                      </span>
                      <span>
                        <span className="block text-[13px] font-semibold text-[#191c1b]">{module.label}</span>
                        <span className="mt-0.5 block text-[11px] text-[#6b6e70]">{module.note}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Concierge banner */}
              <div className="flex flex-col gap-4 rounded-xl border border-[#b9f208]/40 bg-[#bcf511]/15 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b9f208] text-[#151f00]">
                    <span className="material-symbols-outlined text-[20px]">headset_mic</span>
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-[#191c1b]">24/7 Priority Concierge</p>
                    <p className="mt-0.5 text-[11px] text-[#6b6e70]">
                      Firmware, installation, and warranty assistance from the Karachi engineering desk.
                    </p>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-[#000000] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#1a1c1e]"
                >
                  Contact Support
                </Link>
              </div>

              {/* Address + warranty */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div id="contact-address" className="scroll-mt-24 rounded-xl border border-[#c5c6ca]/40 bg-white p-5 lg:col-span-6 sm:p-7">
                  <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-3">
                    <h2 className="text-[16px] font-semibold text-[#191c1b]">Default Contact Address</h2>
                    <button
                      type="button"
                      onClick={() => setIsEditingAddress(!isEditingAddress)}
                      className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#4d6700] hover:underline"
                    >
                      {isEditingAddress ? "Cancel" : "Edit Address"}
                    </button>
                  </div>

                  {addressSaved && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#bcf511]/30 p-3 text-[12px] font-semibold text-[#151f00]">
                      <span className="material-symbols-outlined text-[16px]">check_circle</span>
                      Delivery address updated successfully!
                    </div>
                  )}

                  {isEditingAddress ? (
                    <form onSubmit={handleSaveAddress} className="mt-5 space-y-4">
                      <div>
                        <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">Phone / WhatsApp</label>
                        <input
                          type="tel"
                          required
                          maxLength={24}
                          autoComplete="tel"
                          value={profilePhone}
                          onChange={(event) => setProfilePhone(event.target.value)}
                          className="h-11 w-full rounded-lg border border-[#c5c6ca]/60 px-3 text-[12px] outline-none focus:border-[#000000]"
                        />
                        <p className="mt-1 text-[11px] text-[#6b6e70]">This profile number is used for order contact and WhatsApp.</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">City</label>
                          <input
                            type="text"
                            value={addressForm.city}
                            onChange={(e) =>
                              setAddressForm({ ...addressForm, city: e.target.value })
                            }
                            className="h-11 w-full rounded-lg border border-[#c5c6ca]/60 px-3 text-[12px] outline-none focus:border-[#000000]"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">Province</label>
                          <input
                            type="text"
                            value={addressForm.province}
                            onChange={(e) =>
                              setAddressForm({
                                ...addressForm,
                                province: e.target.value,
                              })
                            }
                            className="h-11 w-full rounded-lg border border-[#c5c6ca]/60 px-3 text-[12px] outline-none focus:border-[#000000]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">Street Address</label>
                        <textarea
                          rows={2}
                          value={addressForm.address}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, address: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#c5c6ca]/60 px-3 py-2 text-[12px] outline-none focus:border-[#000000]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="h-11 rounded-lg bg-[#000000] px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1a1c1e]"
                      >
                        Save Address
                      </button>
                    </form>
                  ) : (
                    <div className="mt-5 space-y-2 text-[13px] text-[#191c1b]">
                      <p className="font-bold">{user.name}</p>
                      <p className="text-[12px] leading-5 text-[#6b6e70]">
                        {user.defaultShipping?.address || "No default street address registered yet."}
                      </p>
                      <p className="text-[12px] font-semibold">
                        {user.defaultShipping?.city || "City not set"},{" "}
                        {user.defaultShipping?.province || "Pakistan"}
                      </p>
                      <p className="text-[11px] text-[#6b6e70]">
                        Phone: {user.phone || "Not set"}
                      </p>
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-[#c5c6ca]/40 bg-white p-5 lg:col-span-6 sm:p-7">
                  <div className="flex items-center justify-between border-b border-[#c5c6ca]/30 pb-3">
                    <h2 className="text-[16px] font-semibold text-[#191c1b]">
                      Warranty &amp; Engineering Protection
                    </h2>
                    <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">
                      Official Coverage
                    </span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-start gap-3 rounded-lg bg-[#f9faf7] p-4">
                      <span className="material-symbols-outlined text-[24px] text-[#4d6700]">verified_user</span>
                      <div>
                        <h3 className="text-[13px] font-semibold text-[#191c1b]">LiFePO4 Cell Warranty</h3>
                        <p className="mt-0.5 text-[11px] leading-4 text-[#6b6e70]">
                          All systems purchased through WattQila are covered for cell degradation under 80% capacity for 4,000+ cycles.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-lg bg-[#f9faf7] p-4">
                      <span className="material-symbols-outlined text-[24px] text-[#4d6700]">handyman</span>
                      <div>
                        <h3 className="text-[13px] font-semibold text-[#191c1b]">Karachi &amp; Lahore Service Centers</h3>
                        <p className="mt-0.5 text-[11px] leading-4 text-[#6b6e70]">
                          Authorized repairs, firmware upgrades, and expansion battery installations with original OEM components.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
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
