"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { customerWhatsappLink, customerWhatsappNumber } from "@/lib/whatsappMessage";
import { Order, OrderStatus } from "@/types";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const panel = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";
const PAGE_SIZE = 8;

function statusClass(status: string) {
  if (status === "Delivered" || status === "Done") return "bg-[#b9f208]/30 text-[#151f00]";
  if (status === "Dispatched" || status === "Confirmed") return "bg-[#17191b] text-white";
  if (status === "Processing") return "bg-[#edeeeb] text-[#191c1b]";
  if (status === "Cancelled") return "bg-[#ffdad6] text-[#93000a]";
  return "bg-[#edeeeb] text-[#191c1b]";
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-PK", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function tierFor(order: Order) {
  return order.total >= 200000 ? "VIP" : "Standard";
}

export default function AdminOrdersPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState<string | null>(null);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);

  // Status update modal / form state
  const [newStatus, setNewStatus] = useState<OrderStatus>("Processing");
  const [courierName, setCourierName] = useState("TCS Express Cargo");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [adminNotes, setAdminNotes] = useState("");

  // Additional visual filters — existing search/filter state is unchanged.
  const [channelFilter, setChannelFilter] = useState("ALL");
  const [cityFilter, setCityFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("ALL");
  const [page, setPage] = useState(1);

  const fetchOrders = () => {
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        if (data.orders) {
          setOrders(data.orders);
        }
      })
      .catch((err) => console.error("Error fetching orders:", err))
      .finally(() => setLoadingOrders(false));
  };

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated || user?.role !== "admin") {
        router.push("/account/login");
        return;
      }
      fetchOrders();
    }
  }, [user, isAuthenticated, isLoading, router]);

  const handleOpenDetail = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setCourierName(order.courierName || "TCS Express Cargo");
    setTrackingNumber(order.trackingNumber || "");
    setAdminNotes(order.adminNotes || "");
    setUpdateSuccess(null);
    setUpdateError(null);
  };

  const handleSaveStatusUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setIsUpdating(true);
    setUpdateError(null);
    setUpdateSuccess(null);

    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedOrder.id,
          status: newStatus,
          courierName: newStatus === "Dispatched" ? courierName : selectedOrder.courierName,
          trackingNumber: newStatus === "Dispatched" ? trackingNumber : selectedOrder.trackingNumber,
          adminNotes,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setUpdateSuccess("Order status updated successfully!");
        setSelectedOrder(data.order);
        // refresh list
        fetchOrders();
      } else {
        setUpdateError(data.error || "Failed to update the order.");
      }
    } catch (err) {
      console.error("Failed to update status", err);
      setUpdateError((err as Error).message || "Failed to update the order.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancelOrder = async () => {
    if (!selectedOrder) return;
    setCancelling(true);
    setUpdateError(null);
    try {
      const res = await fetch(
        `/api/orders/${encodeURIComponent(selectedOrder.id)}/cancel`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: adminNotes }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not cancel the order");
      setSelectedOrder(data.order);
      setUpdateSuccess("Order cancelled successfully.");
      fetchOrders();
    } catch (err) {
      setUpdateError((err as Error).message || "Could not cancel the order");
    } finally {
      setCancelling(false);
    }
  };

  const cities = Array.from(new Set(orders.map((order) => order.shipping.city))).sort();

  const filteredOrders = orders.filter((o) => {
    const matchesStatus =
      filterStatus === "ALL" ||
      o.status.toLowerCase().includes(filterStatus.toLowerCase());

    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.shipping.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.shipping.phone.includes(searchQuery) ||
      o.shipping.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesChannel = channelFilter === "ALL" || o.paymentMethod === channelFilter;
    const matchesCity = cityFilter === "ALL" || o.shipping.city === cityFilter;
    const matchesDate =
      dateFilter === "ALL" ||
      (dateFilter === "Today"
        ? new Date(o.createdAt).toDateString() === new Date().toDateString()
        : dateFilter === "7d"
        ? Date.now() - new Date(o.createdAt).getTime() <= 7 * 24 * 60 * 60 * 1000
        : dateFilter === "30d"
        ? Date.now() - new Date(o.createdAt).getTime() <= 30 * 24 * 60 * 60 * 1000
        : true);

    return matchesStatus && matchesSearch && matchesChannel && matchesCity && matchesDate;
  });

  useEffect(() => {
    setPage(1);
  }, [filterStatus, searchQuery, channelFilter, cityFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageOrders = filteredOrders.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const counts = {
    total: orders.length,
    pending: orders.filter((order) => order.status === "Pending Verification").length,
    processing: orders.filter((order) => order.status === "Processing").length,
    dispatched: orders.filter((order) => order.status === "Dispatched").length,
    delivered: orders.filter((order) => order.status === "Delivered").length,
    confirmed: orders.filter((order) => order.status === "Confirmed").length,
    done: orders.filter((order) => order.status === "Done").length,
    cancelled: orders.filter((order) => order.status === "Cancelled").length,
  };

  const activeFilters: { label: string; clear: () => void }[] = [];
  if (searchQuery) {
    activeFilters.push({ label: `Search: ${searchQuery}`, clear: () => setSearchQuery("") });
  }
  if (filterStatus !== "ALL") {
    activeFilters.push({ label: filterStatus, clear: () => setFilterStatus("ALL") });
  }
  if (channelFilter !== "ALL") {
    activeFilters.push({
      label: `Channel: ${channelFilter.replace("_", " ")}`,
      clear: () => setChannelFilter("ALL"),
    });
  }
  if (cityFilter !== "ALL") {
    activeFilters.push({ label: `City: ${cityFilter}`, clear: () => setCityFilter("ALL") });
  }
  if (dateFilter !== "ALL") {
    activeFilters.push({
      label: dateFilter === "7d" ? "Last 7 Days" : dateFilter === "30d" ? "Last 30 Days" : "Today",
      clear: () => setDateFilter("ALL"),
    });
  }

  const resetFilters = () => {
    setSearchQuery("");
    setFilterStatus("ALL");
    setChannelFilter("ALL");
    setCityFilter("ALL");
    setDateFilter("ALL");
  };

  const tabs = [
    { value: "ALL", label: "All Orders", count: counts.total },
    { value: "Pending Verification", label: "Awaiting Customer Confirmation", count: counts.pending },
    { value: "Confirmed", label: "Confirmed", count: counts.confirmed },
    { value: "Processing", label: "Processing & QC", count: counts.processing },
    { value: "Dispatched", label: "Out for Delivery", count: counts.dispatched },
    { value: "Delivered", label: "Delivered", count: counts.delivered },
    { value: "Done", label: "Done", count: counts.done },
    { value: "Cancelled", label: "Cancelled / RMA", count: counts.cancelled },
  ];

  const pipeline = [
    { label: "Total Pipeline", value: counts.total, icon: "layers", tone: "bg-[#b9f208]/25 text-[#151f00]" },
    { label: "Pending Approval", value: counts.pending, icon: "fact_check", tone: "bg-[#ffdad6] text-[#93000a]" },
    { label: "In Assembly / QC", value: counts.processing, icon: "inventory_2", tone: "bg-[#edeeeb] text-[#191c1b]" },
    { label: "Active Dispatches", value: counts.dispatched, icon: "local_shipping", tone: "bg-[#17191b] text-white" },
    { label: "Cancelled / RMA", value: counts.cancelled, icon: "assignment_return", tone: "bg-[#f3f4f1] text-[#191c1b]" },
  ];

  if (isLoading || loadingOrders) {
    return (
      <main className="flex min-h-[70vh] w-full items-center justify-center">
        <div className="flex items-center gap-3 text-[13px] text-[#6b6e70]">
          <span className="material-symbols-outlined text-[24px] animate-spin text-[#191c1b]">
            progress_activity
          </span>
          <span>Loading order management console...</span>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full bg-[#f9faf7]">
      {/* Header */}
      <section data-motion-reveal className="w-full pt-space-md pb-space-lg">
        <div className="flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <span className={`${eyebrow} inline-flex items-center gap-2 text-[#4d6700]`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
              Logistics Telemetry // Node KHI-01
            </span>
            <h1 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.01em] text-[#191c1b]">
              Orders &amp; Dispatch Management
            </h1>
            <p className="mt-space-sm max-w-3xl text-[13px] leading-5 text-[#6b6e70]">
              Review customer confirmations, manage order progress, and assign delivery
              courier vans, and generate certified tax invoices across Pakistan hubs.
            </p>
          </div>
          <div className="flex flex-wrap gap-space-sm">
            <button
              type="button"
              disabled
              title="Export is not enabled in this build"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-md py-2.5 text-[12px] font-semibold text-[#191c1b] opacity-70"
            >
              <span className="material-symbols-outlined wq-compact text-[18px]">file_download</span>
              Export Manifests (CSV)
            </button>
            <button
              type="button"
              disabled
              title="Manual entry is not enabled in this build"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#17191b] px-space-md py-2.5 text-[12px] font-semibold text-white opacity-70"
            >
              <span className="material-symbols-outlined wq-compact text-[18px]">add</span>
              Manual B2B Order Entry
            </button>
          </div>
        </div>
      </section>

      {/* Pipeline summary */}
      <section data-motion-stagger className="grid grid-cols-2 gap-space-md md:grid-cols-3 xl:grid-cols-5">
        {pipeline.map((card) => (
          <div key={card.label} className={panel}>
            <div className="flex items-start justify-between gap-space-sm">
              <div>
                <p className={`${eyebrow} text-[#6b6e70]`}>{card.label}</p>
                <p className="mt-space-xs text-[36px] font-bold leading-10 tracking-[-0.02em] text-[#191c1b]">
                  {card.value}
                </p>
              </div>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${card.tone}`}>
                <span className="material-symbols-outlined text-[20px]">{card.icon}</span>
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Control strip */}
      <section data-motion-reveal className={`${panel} mt-space-xl`}>
        <div className="flex flex-col gap-space-md lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-[#6b6e70]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Order ID, customer, phone, city..."
              className="w-full rounded-lg border border-[#c5c6ca]/50 bg-white py-3 pl-10 pr-space-sm text-[13px] focus:border-[#17191b] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-space-sm">
            <label className={`${eyebrow} text-[#6b6e70]`}>
              Channel
              <select
                value={channelFilter}
                onChange={(e) => setChannelFilter(e.target.value)}
                className="ml-space-xs min-h-11 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2 text-[12px] font-semibold text-[#191c1b] focus:border-[#17191b] focus:outline-none"
              >
                <option value="ALL">All Channels</option>
                <option value="whatsapp">WhatsApp Order</option>
                <option value="bank_transfer">Legacy Bank Transfer</option>
                <option value="cod">Cash on Delivery</option>
                <option value="card">Card</option>
              </select>
            </label>
            <label className={`${eyebrow} text-[#6b6e70]`}>
              City
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="ml-space-xs min-h-11 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2 text-[12px] font-semibold text-[#191c1b] focus:border-[#17191b] focus:outline-none"
              >
                <option value="ALL">All Cities</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </label>
            <label className={`${eyebrow} text-[#6b6e70]`}>
              Date
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="ml-space-xs min-h-11 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2 text-[12px] font-semibold text-[#191c1b] focus:border-[#17191b] focus:outline-none"
              >
                <option value="ALL">All Time</option>
                <option value="Today">Today</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
            </label>
            <button
              type="button"
              disabled
              title="QR scanning is not enabled in this build"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2 text-[12px] font-semibold text-[#6b6e70] opacity-70"
            >
              <span className="material-symbols-outlined wq-compact text-[18px]">qr_code_scanner</span>
              Scan QR
            </button>
          </div>
        </div>

        <div className="mt-space-md flex flex-wrap gap-1.5 border-t border-[#c5c6ca]/30 pt-space-md">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilterStatus(tab.value)}
              className={`min-h-9 rounded-full px-space-sm py-1.5 text-[11px] font-semibold transition-colors ${
                filterStatus === tab.value
                  ? "bg-[#17191b] text-white"
                  : "bg-[#f3f4f1] text-[#6b6e70] hover:text-[#191c1b]"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {(activeFilters.length > 0) && (
          <div className="mt-space-sm flex flex-wrap items-center gap-space-sm">
            {activeFilters.map((filter) => (
              <button
                key={filter.label}
                type="button"
                onClick={filter.clear}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#b9f208]/25 px-space-sm py-1 text-[11px] font-semibold text-[#151f00] hover:bg-[#b9f208]/40"
              >
                {filter.label}
                <span className="material-symbols-outlined wq-compact text-[14px]">close</span>
              </button>
            ))}
            <button
              type="button"
              onClick={resetFilters}
              className="text-[11px] font-semibold text-[#4d6700] hover:underline"
            >
              Reset all
            </button>
          </div>
        )}

        <div className="mt-space-md flex flex-wrap items-center gap-space-sm border-t border-[#c5c6ca]/30 pt-space-md">
          <span className={`${eyebrow} text-[#6b6e70]`}>Bulk Actions</span>
          {[
            { label: "Assign Fleet Van", icon: "local_shipping" },
            { label: "Print Tax Manifests", icon: "print" },
            { label: "Mark Dispatched", icon: "task_alt" },
          ].map((action) => (
            <button
              key={action.label}
              type="button"
              disabled
              title="Bulk actions are not enabled in this build"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#c5c6ca]/40 bg-white px-space-sm py-1.5 text-[11px] font-semibold text-[#6b6e70] opacity-70"
            >
              <span className="material-symbols-outlined wq-compact text-[16px]">{action.icon}</span>
              {action.label}
            </button>
          ))}
        </div>
      </section>

      {/* Orders + detail dossier */}
      <section data-motion-reveal className="mt-space-xl grid grid-cols-1 items-start gap-space-md lg:grid-cols-12">
        <div className={`${panel} ${selectedOrder ? "lg:col-span-7" : "lg:col-span-12"}`}>
          <div className="mb-space-md flex items-center justify-between">
            <span className={`${eyebrow} text-[#6b6e70]`}>
              Showing {pageOrders.length} of {filteredOrders.length} Orders
            </span>
            <span className={`${eyebrow} text-[#4d6700]`}>Live Sync Active</span>
          </div>

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#c5c6ca]/30 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
                  <th className="p-space-sm">Order ID &amp; Tier</th>
                  <th className="p-space-sm">Hardware Unit</th>
                  <th className="p-space-sm">Client &amp; Node</th>
                  <th className="p-space-sm">Order channel</th>
                  <th className="p-space-sm">Fulfillment</th>
                  <th className="p-space-sm text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c5c6ca]/20 text-[12px]">
                {pageOrders.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => handleOpenDetail(order)}
                    className={`cursor-pointer transition-colors hover:bg-[#f9faf7] ${
                      selectedOrder?.id === order.id ? "bg-[#f3f4f1]" : ""
                    }`}
                  >
                    <td className="p-space-sm">
                      <p className="font-bold text-[#191c1b]">#{order.id}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className={`${eyebrow} rounded-full bg-[#edeeeb] px-2 py-0.5 text-[#6b6e70]`}>
                          {tierFor(order)}
                        </span>
                        <span className="text-[10px] text-[#6b6e70]">{formatDate(order.createdAt)}</span>
                      </div>
                    </td>
                    <td className="p-space-sm">
                      <div className="flex items-center gap-space-sm">
                        <img
                          src={order.items[0]?.image || "/images/brand/wattqila-logo-512.png"}
                          alt={order.items[0]?.name || "WATTQILA power station"}
                          className="h-10 w-10 shrink-0 rounded-lg bg-[#f3f4f1] object-contain p-1"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#191c1b]">
                            {order.items[0]?.name || "Power station"}
                          </p>
                          <p className="text-[10px] text-[#6b6e70]">
                            {order.items.length} line item{order.items.length === 1 ? "" : "s"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-space-sm">
                      <p className="font-semibold text-[#191c1b]">{order.shipping.fullName}</p>
                      <p className="text-[10px] text-[#6b6e70]">{order.shipping.phone}</p>
                      <p className="text-[10px] text-[#6b6e70]">
                        {order.shipping.city}, {order.shipping.province}
                      </p>
                    </td>
                    <td className="p-space-sm">
                      <p className="font-semibold capitalize text-[#191c1b]">
                        {order.paymentMethod === "whatsapp" ? "WhatsApp" : order.paymentMethod.replace("_", " ")}
                      </p>
                      <p className="text-[10px] text-[#6b6e70]">
                        {order.paymentReference || "No reference recorded"}
                      </p>
                      {order.slipUrl && (
                        <a
                          href={order.slipUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[10px] font-semibold text-[#4d6700] hover:underline"
                        >
                          View slip
                        </a>
                      )}
                    </td>
                    <td className="p-space-sm">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusClass(order.status)}`}>
                        {order.status}
                      </span>
                      <p className="mt-1 text-[10px] text-[#6b6e70]">
                        {order.courierName || "Courier not assigned"}
                      </p>
                      <p className="text-[10px] text-[#6b6e70]">
                        {order.trackingNumber || "Tracking pending"}
                      </p>
                    </td>
                    <td className="p-space-sm text-right">
                      <div className="flex items-center justify-end gap-2">
                        {order.status === "Pending Verification" &&
                          customerWhatsappNumber(order) && (
                            <a
                              href={customerWhatsappLink(order)}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              title="Send WhatsApp confirmation request to customer"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#25D366] text-[#151f00]"
                            >
                              <span className="material-symbols-outlined text-[17px]">chat</span>
                            </a>
                          )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDetail(order);
                          }}
                          className="text-[11px] font-semibold uppercase text-[#4d6700] hover:underline"
                        >
                          Inspect →
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-space-sm lg:hidden">
            {pageOrders.map((order) => (
              <article
                key={order.id}
                onClick={() => handleOpenDetail(order)}
                className="cursor-pointer rounded-xl border border-[#c5c6ca]/30 bg-[#f9faf7] p-space-md"
              >
                <div className="flex items-start justify-between gap-space-sm">
                  <div>
                    <p className="font-bold text-[#191c1b]">#{order.id}</p>
                    <p className="text-[10px] text-[#6b6e70]">{formatDate(order.createdAt)}</p>
                  </div>
                  <span className={`${eyebrow} rounded-full px-2.5 py-0.5 ${statusClass(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <div className="mt-space-sm flex items-center gap-space-sm">
                  <img
                    src={order.items[0]?.image || "/images/brand/wattqila-logo-512.png"}
                    alt={order.items[0]?.name || "WATTQILA power station"}
                    className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain p-1"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-[#191c1b]">
                      {order.items[0]?.name || "Power station"}
                    </p>
                    <p className="text-[11px] text-[#6b6e70]">
                      {order.shipping.fullName} • {order.shipping.city}
                    </p>
                  </div>
                </div>
                <div className="mt-space-sm flex items-center justify-between gap-space-sm border-t border-[#c5c6ca]/30 pt-space-sm">
                  <span className="text-[13px] font-bold text-[#191c1b]">
                    PKR {order.total.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#6b6e70]">
                    {order.courierName || "Courier not assigned"}
                  </span>
                </div>
                {order.status === "Pending Verification" &&
                  customerWhatsappNumber(order) && (
                    <a
                      href={customerWhatsappLink(order)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-space-sm inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-space-sm py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#151f00]"
                    >
                      <span className="material-symbols-outlined text-[16px]">chat</span>
                      Send Confirmation Request
                    </a>
                  )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenDetail(order);
                  }}
                  className="mt-space-sm inline-flex min-h-9 w-full items-center justify-center rounded-lg bg-[#17191b] px-space-sm py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
                >
                  Open Dossier
                </button>
              </article>
            ))}
          </div>

          <div className="mt-space-md flex items-center justify-between border-t border-[#c5c6ca]/30 pt-space-md">
            <span className={`${eyebrow} text-[#6b6e70]`}>
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage(Math.max(1, currentPage - 1))}
                className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-[#f3f4f1] px-space-sm py-1.5 text-[11px] font-semibold text-[#191c1b] disabled:opacity-50"
              >
                <span className="material-symbols-outlined wq-compact text-[16px]">chevron_left</span>
                Prev
              </button>
              <span className="inline-flex min-h-9 items-center rounded-lg bg-[#17191b] px-space-sm py-1.5 text-[11px] font-semibold text-white">
                {currentPage}
              </span>
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
                className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-[#f3f4f1] px-space-sm py-1.5 text-[11px] font-semibold text-[#191c1b] disabled:opacity-50"
              >
                Next
                <span className="material-symbols-outlined wq-compact text-[16px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        {selectedOrder && (
          <aside className={`${panel} sticky top-24 space-y-space-md lg:col-span-5`}>
            <div className="flex items-start justify-between gap-space-sm border-b border-[#c5c6ca]/30 pb-space-md">
              <div>
                <span className={`${eyebrow} text-[#4d6700]`}>Order Dossier</span>
                <h3 className="mt-space-xs text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
                  Order #{selectedOrder.id}
                </h3>
                <p className="text-[10px] text-[#6b6e70]">{formatDate(selectedOrder.createdAt)}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-1.5 text-[#6b6e70] hover:bg-[#f3f4f1]"
                aria-label="Close order dossier"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {updateSuccess && (
              <div className="flex items-center gap-2 rounded-lg bg-[#bcf511]/30 p-space-sm text-[12px] font-semibold text-[#151f00]">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>{updateSuccess}</span>
              </div>
            )}

            {updateError && (
              <div className="flex items-center gap-2 rounded-lg bg-[#ffdad6] p-space-sm text-[12px] font-semibold text-[#93000a]">
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{updateError}</span>
              </div>
            )}

            {/* Active route */}
            <div className="rounded-lg bg-[#f3f4f1] p-space-md">
              <p className={`${eyebrow} text-[#6b6e70]`}>Active Route</p>
              <p className="mt-space-xs text-[13px] font-semibold text-[#191c1b]">
                {selectedOrder.shipping.fullName} ({selectedOrder.shipping.phone})
              </p>
              <p className="mt-1 text-[12px] leading-5 text-[#44474a]">
                {selectedOrder.shipping.address}, {selectedOrder.shipping.city},{" "}
                {selectedOrder.shipping.province}
                {selectedOrder.shipping.postalCode ? ` ${selectedOrder.shipping.postalCode}` : ""}
              </p>
              <p className="mt-space-sm text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">
                Estimated delivery: {selectedOrder.estimatedDelivery}
              </p>
              <div className="mt-space-sm flex flex-wrap items-center justify-between gap-space-sm border-t border-[#c5c6ca]/40 pt-space-sm">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">
                    {selectedOrder.status === "Pending Verification"
                      ? "Customer WhatsApp"
                      : "WhatsApp"}
                  </p>
                  <p className="text-[12px] font-semibold text-[#191c1b]">
                    {customerWhatsappNumber(selectedOrder) || "Not provided"}
                  </p>
                  {selectedOrder.status === "Pending Verification" && (
                    <p className="mt-1 text-[10px] leading-4 text-[#6b6e70]">
                      Customer data is kept on the order so you can send the confirmation request yourself.
                    </p>
                  )}
                </div>
                {customerWhatsappNumber(selectedOrder) && (
                  <a
                    href={customerWhatsappLink(selectedOrder)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#151f00]"
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    {selectedOrder.status === "Pending Verification"
                      ? "Send Confirmation Request"
                      : "Open Customer Chat"}
                  </a>
                )}
              </div>
            </div>

            {/* Hardware manifest */}
            <div>
              <p className={`${eyebrow} text-[#191c1b]`}>Hardware Manifest</p>
              <div className="mt-space-sm space-y-space-sm">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="rounded-lg bg-[#f9faf7] p-space-sm text-[12px]">
                    <div className="flex items-center justify-between">
                      <span className="flex min-w-0 items-center gap-space-sm">
                        <img
                          src={item.image || "/images/brand/wattqila-logo-512.png"}
                          alt={item.name}
                          className="h-9 w-9 shrink-0 rounded-md bg-white object-contain p-1"
                        />
                        <span className="truncate font-semibold text-[#191c1b]">
                          {item.name} × {item.quantity}
                        </span>
                      </span>
                      <span className="shrink-0 font-bold text-[#191c1b]">
                        PKR {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] leading-5 text-[#6b6e70]">
                      {[item.companyName, item.productType, item.warranty].filter(Boolean).join(" • ")}
                    </p>
                    {item.description && (
                      <p className="mt-1 text-[11px] leading-5 text-[#44474a]">{item.description}</p>
                    )}
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-semibold text-[#4d6700]">
                      {item.capacityWh ? <span>{item.capacityWh}Wh</span> : null}
                      {item.continuousOutput ? <span>{item.continuousOutput}W continuous</span> : null}
                      {item.surgeCapacity ? <span>{item.surgeCapacity}W surge</span> : null}
                      {item.totalOutlets ? <span>{item.totalOutlets} outlets</span> : null}
                      {item.unitWeight ? <span>{item.unitWeight}kg</span> : null}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-space-sm flex items-center justify-between rounded-lg border border-[#c5c6ca]/30 px-space-sm py-space-xs text-[11px] text-[#6b6e70]">
                <span>Subtotal</span>
                <span>PKR {selectedOrder.subtotal.toLocaleString()}</span>
              </div>
              <div className="mt-1 flex items-center justify-between rounded-lg border border-[#c5c6ca]/30 px-space-sm py-space-xs text-[11px] text-[#6b6e70]">
                <span>Shipping</span>
                <span>PKR {selectedOrder.shippingFee.toLocaleString()}</span>
              </div>
              {typeof selectedOrder.discount === "number" && selectedOrder.discount > 0 && (
                <div className="mt-1 flex items-center justify-between rounded-lg border border-[#c5c6ca]/30 px-space-sm py-space-xs text-[11px] text-[#4d6700]">
                  <span>Discount</span>
                  <span>- PKR {selectedOrder.discount.toLocaleString()}</span>
                </div>
              )}
              <div className="mt-1 flex items-center justify-between rounded-lg bg-[#b9f208]/20 px-space-sm py-space-xs text-[12px] font-bold text-[#151f00]">
                <span>Order Total</span>
                <span>PKR {selectedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            {/* Payment record */}
            <div className="rounded-lg border border-[#c5c6ca]/30 bg-[#f9faf7] p-space-md">
              <div className="flex items-center justify-between">
                <p className={`${eyebrow} text-[#6b6e70]`}>Order Payment</p>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusClass(selectedOrder.status)}`}>
                  {selectedOrder.status}
                </span>
              </div>
              <p className="mt-space-xs text-[13px] font-semibold capitalize text-[#191c1b]">
                {selectedOrder.paymentMethod === "whatsapp" ? "Arrange payment with customer" : selectedOrder.paymentMethod.replace("_", " ")}
              </p>
              {selectedOrder.paymentReference && (
                <p className="mt-1 break-all text-[11px] text-[#44474a]">
                  Reference: <span className="font-mono font-semibold text-[#191c1b]">{selectedOrder.paymentReference}</span>
                </p>
              )}
              {selectedOrder.slipUrl ? (
                <a
                  href={selectedOrder.slipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-space-sm inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2 text-[11px] font-semibold text-[#4d6700] hover:bg-[#f3f4f1]"
                >
                  <span className="material-symbols-outlined text-[16px]">receipt</span>
                  View Customer Receipt Slip
                </a>
              ) : (
                <p className="mt-space-sm text-[11px] text-[#6b6e70]">{selectedOrder.paymentMethod === "whatsapp" ? "No online payment is collected at checkout." : "No receipt screenshot attached."}</p>
              )}
            </div>

            {/* Dispatch record */}
            <div className="rounded-lg border border-[#c5c6ca]/30 bg-white p-space-md">
              <p className={`${eyebrow} text-[#6b6e70]`}>Dispatch Record</p>
              <div className="mt-space-xs grid grid-cols-2 gap-space-sm text-[11px]">
                <div>
                  <p className="text-[#6b6e70]">Courier Fleet</p>
                  <p className="font-semibold text-[#191c1b]">{selectedOrder.courierName || "Not assigned"}</p>
                </div>
                <div>
                  <p className="text-[#6b6e70]">Tracking Number</p>
                  <p className="font-mono font-semibold text-[#191c1b]">{selectedOrder.trackingNumber || "Pending"}</p>
                </div>
              </div>
            </div>

            {/* Audit log */}
            <div>
              <p className={`${eyebrow} text-[#191c1b]`}>Audit Log</p>
              <div className="mt-space-sm max-h-40 space-y-space-sm overflow-y-auto">
                {selectedOrder.history?.length ? (
                  selectedOrder.history.map((entry, index) => (
                    <div key={index} className="flex items-start gap-space-sm rounded-lg bg-[#f9faf7] p-space-sm text-[11px]">
                      <span className="material-symbols-outlined wq-compact text-[16px] text-[#4d6700]">history</span>
                      <div>
                        <p className="font-semibold text-[#191c1b]">{entry.status}</p>
                        <p className="text-[#6b6e70]">{formatDate(entry.timestamp)}</p>
                        {entry.note && <p className="mt-0.5 text-[#44474a]">{entry.note}</p>}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[11px] text-[#6b6e70]">No audit entries recorded.</p>
                )}
              </div>
            </div>

            <button
              type="button"
              disabled
              title="Invoice generation is not enabled in this build"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-md py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70] opacity-70"
            >
              <span className="material-symbols-outlined wq-compact text-[18px]">picture_as_pdf</span>
              Generate Tax Invoice (PDF)
            </button>

            {/* Status update form — existing PATCH handler unchanged */}
            <form
              onSubmit={handleSaveStatusUpdate}
              className="space-y-space-md border-t border-[#c5c6ca]/30 pt-space-md"
            >
              <p className={`${eyebrow} text-[#191c1b]`}>Update Order Status &amp; Dispatch</p>

              <div>
                <label className={`${eyebrow} mb-1.5 block text-[#6b6e70]`}>Target Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                  className="w-full rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2.5 text-[12px] font-semibold text-[#191c1b] focus:border-[#17191b] focus:outline-none"
                >
                  <option value="Pending Verification">
                    Pending Verification (Awaiting Customer Confirmation)
                  </option>
                  <option value="Confirmed">Confirmed (Customer requested confirmation)</option>
                  <option value="Processing">
                    Processing (Payment Approved / Packing)
                  </option>
                  <option value="Dispatched">
                    Dispatched (Handed to Courier)
                  </option>
                  <option value="Delivered">Delivered (Completed)</option>
                  <option value="Done">Done (WhatsApp conversation complete)</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {newStatus === "Dispatched" && (
                <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-2">
                  <div>
                    <label className={`${eyebrow} mb-1.5 block text-[#6b6e70]`}>Courier Fleet</label>
                    <select
                      value={courierName}
                      onChange={(e) => setCourierName(e.target.value)}
                      className="w-full rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2.5 text-[12px] text-[#191c1b] focus:border-[#17191b] focus:outline-none"
                    >
                      <option value="TCS Express Cargo">TCS Express Cargo</option>
                      <option value="Leopards Courier">Leopards Courier</option>
                      <option value="Trax Logistics">Trax Logistics</option>
                      <option value="Dedicated WattQila Van">
                        WattQila Van (Karachi)
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className={`${eyebrow} mb-1.5 block text-[#6b6e70]`}>Tracking # (CN)</label>
                    <input
                      type="text"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      placeholder="Enter courier tracking number"
                      className="w-full rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2.5 text-[12px] text-[#191c1b] focus:border-[#17191b] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className={`${eyebrow} mb-1.5 block text-[#6b6e70]`}>Internal Audit Note</label>
                <input
                  type="text"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="e.g. Meezan payment verified by accounts desk"
                  className="w-full rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2.5 text-[12px] text-[#191c1b] focus:border-[#17191b] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isUpdating}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#17191b] px-space-md py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-black disabled:opacity-50"
              >
                {isUpdating ? "Saving Changes..." : "Apply & Save Status"}
              </button>

              <button
                type="button"
                onClick={handleCancelOrder}
                disabled={cancelling || selectedOrder.status === "Cancelled"}
                title="Cancel this order at any stage, including after it is Done"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#93000a]/30 bg-[#ffdad6]/40 px-space-md py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#93000a] transition-colors hover:bg-[#ffdad6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="material-symbols-outlined wq-compact text-[16px]">cancel</span>
                {cancelling ? "Cancelling..." : "Cancel Order"}
              </button>
            </form>
          </aside>
        )}
      </section>

      <div className="mt-space-xl flex justify-end">
        <Link
          href="/admin/dashboard"
          className={`${eyebrow} inline-flex min-h-11 items-center gap-1.5 text-[#4d6700] hover:underline`}
        >
          <span className="material-symbols-outlined wq-compact text-[16px]">arrow_back</span>
          Back to Executive Overview
        </Link>
      </div>
    </main>
  );
}
