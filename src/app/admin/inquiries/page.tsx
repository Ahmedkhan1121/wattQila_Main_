"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Inquiry, InquiryStatus } from "@/types";
import { normalizeWhatsappNumber, whatsappLink } from "@/lib/validation";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const panel = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";
const STATUSES: InquiryStatus[] = ["New", "In Progress", "Resolved"];

function statusClass(status: InquiryStatus) {
  if (status === "Resolved") return "bg-[#b9f208]/30 text-[#151f00]";
  if (status === "In Progress") return "bg-[#17191b] text-white";
  return "bg-[#ffdad6] text-[#93000a]";
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-PK", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function emailHref(inquiry: Inquiry) {
  return `mailto:${inquiry.email}?subject=${encodeURIComponent(
    `Re: ${inquiry.id} - WATTQILA Inquiry`
  )}`;
}

function whatsappHref(inquiry: Inquiry) {
  if (!inquiry.phone) return null;
  const digits = normalizeWhatsappNumber(inquiry.phone);
  if (digits.length < 10 || digits.length > 15) return null;
  return whatsappLink(
    `Hello ${inquiry.name}, this is WATTQILA support regarding your inquiry ${inquiry.id}. How can we help you?`,
    digits
  );
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"ALL" | InquiryStatus>("ALL");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [editStatus, setEditStatus] = useState<InquiryStatus>("New");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadInquiries = useCallback(async () => {
    const res = await fetch("/api/admin/inquiries");
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.error || "Could not load inquiries");
    const list: Inquiry[] = Array.isArray(data?.inquiries) ? data.inquiries : [];
    setInquiries(list);
    setSelected((current) =>
      current ? list.find((inquiry) => inquiry.id === current.id) ?? null : null
    );
  }, []);

  useEffect(() => {
    loadInquiries()
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [loadInquiries]);

  const openInquiry = (inquiry: Inquiry) => {
    setSelected(inquiry);
    setEditStatus(inquiry.status || "New");
    setEditNotes(inquiry.adminNotes || "");
    setFeedback(null);
    setError(null);
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selected) return;

    setSaving(true);
    setError(null);
    setFeedback(null);

    try {
      const res = await fetch(
        `/api/admin/inquiries/${encodeURIComponent(selected.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: editStatus, adminNotes: editNotes }),
        }
      );
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || "Could not update inquiry");

      const updated: Inquiry = data.inquiry;
      setInquiries((current) =>
        current.map((inquiry) => (inquiry.id === updated.id ? updated : inquiry))
      );
      setSelected(updated);
      setFeedback("Inquiry updated successfully.");
    } catch (err) {
      setError((err as Error).message || "Could not update inquiry");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    if (
      !window.confirm(
        `Delete inquiry ${selected.id} from ${selected.name}? This cannot be undone.`
      )
    ) {
      return;
    }

    setDeleting(true);
    setError(null);
    setFeedback(null);

    try {
      const res = await fetch(
        `/api/admin/inquiries/${encodeURIComponent(selected.id)}`,
        { method: "DELETE" }
      );
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || "Could not delete inquiry");

      setInquiries((current) =>
        current.filter((inquiry) => inquiry.id !== selected.id)
      );
      setSelected(null);
      setFeedback("Inquiry deleted.");
    } catch (err) {
      setError((err as Error).message || "Could not delete inquiry");
    } finally {
      setDeleting(false);
    }
  };

  const counts = useMemo(
    () => ({
      total: inquiries.length,
      new: inquiries.filter((inquiry) => inquiry.status === "New").length,
      inProgress: inquiries.filter((inquiry) => inquiry.status === "In Progress").length,
      resolved: inquiries.filter((inquiry) => inquiry.status === "Resolved").length,
    }),
    [inquiries]
  );

  const filteredInquiries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return inquiries.filter((inquiry) => {
      const matchesStatus =
        filterStatus === "ALL" || inquiry.status === filterStatus;
      if (!matchesStatus) return false;
      if (!query) return true;
      return [
        inquiry.id,
        inquiry.name,
        inquiry.email,
        inquiry.phone || "",
        inquiry.city || "",
        inquiry.inquiryType || "",
        inquiry.message,
      ].some((value) => value.toLowerCase().includes(query));
    });
  }, [inquiries, filterStatus, searchQuery]);

  const tabs = [
    { value: "ALL" as const, label: "All Inquiries", count: counts.total },
    { value: "New" as const, label: "New", count: counts.new },
    {
      value: "In Progress" as const,
      label: "In Progress",
      count: counts.inProgress,
    },
    { value: "Resolved" as const, label: "Resolved", count: counts.resolved },
  ];

  const selectedWhatsapp = selected ? whatsappHref(selected) : null;

  return (
    <main className="w-full bg-[#f9faf7]">
      <section data-motion-reveal className="w-full pb-space-lg pt-space-md">
        <span className={`${eyebrow} inline-flex items-center gap-2 text-[#4d6700]`}>
          <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
          Relationships // Customer Care
        </span>
        <h1 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.01em] text-[#191c1b]">
          Inquiry Inbox
        </h1>
        <p className="mt-space-sm max-w-3xl text-[13px] leading-5 text-[#6b6e70]">
          Every message submitted from the storefront contact form lands here.
          Review the request, reply by email or WhatsApp, and move it through the
          New / In Progress / Resolved workflow.
        </p>
      </section>

      <section data-motion-stagger className="grid grid-cols-2 gap-space-md md:grid-cols-4">
        {[
          { label: "Total Inquiries", value: counts.total, icon: "inbox", tone: "bg-[#edeeeb] text-[#191c1b]" },
          { label: "New", value: counts.new, icon: "mark_email_unread", tone: "bg-[#ffdad6] text-[#93000a]" },
          { label: "In Progress", value: counts.inProgress, icon: "pending_actions", tone: "bg-[#17191b] text-white" },
          { label: "Resolved", value: counts.resolved, icon: "task_alt", tone: "bg-[#b9f208]/25 text-[#151f00]" },
        ].map((card) => (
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

      {(error || feedback) && (
        <div
          className={`mt-space-md flex items-center gap-2 rounded-lg px-4 py-3 text-[12px] font-semibold ${
            error
              ? "bg-[#ffdad6] text-[#93000a]"
              : "bg-[#bcf511]/30 text-[#151f00]"
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {error ? "error" : "check_circle"}
          </span>
          {error || feedback}
        </div>
      )}

      <section data-motion-reveal className={`${panel} mt-space-xl`}>
        <div className="flex flex-col gap-space-md lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-[#6b6e70]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search ticket, name, email, phone, city, message..."
              className="w-full rounded-lg border border-[#c5c6ca]/50 bg-white py-3 pl-10 pr-space-sm text-[13px] focus:border-[#17191b] focus:outline-none"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#edeeeb] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
            {loading ? "Loading inbox" : "Live contact feed"}
          </span>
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

        <div className="mt-space-xl grid grid-cols-1 items-start gap-space-md lg:grid-cols-12">
          <div className={`${selected ? "lg:col-span-7" : "lg:col-span-12"}`}>
            <div className="mb-space-md flex items-center justify-between">
              <span className={`${eyebrow} text-[#6b6e70]`}>
                Showing {filteredInquiries.length} of {inquiries.length} inquiries
              </span>
              <span className={`${eyebrow} text-[#4d6700]`}>Admin only</span>
            </div>

            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#c5c6ca]/30 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
                    <th className="p-space-sm">Ticket</th>
                    <th className="p-space-sm">Sender</th>
                    <th className="p-space-sm">Subject</th>
                    <th className="p-space-sm">City</th>
                    <th className="p-space-sm">Status</th>
                    <th className="p-space-sm text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c5c6ca]/20 text-[12px]">
                  {filteredInquiries.map((inquiry) => (
                    <tr
                      key={inquiry.id}
                      onClick={() => openInquiry(inquiry)}
                      className={`cursor-pointer transition-colors hover:bg-[#f9faf7] ${
                        selected?.id === inquiry.id ? "bg-[#f3f4f1]" : ""
                      }`}
                    >
                      <td className="p-space-sm">
                        <p className="font-bold text-[#191c1b]">{inquiry.id}</p>
                        <p className="mt-1 text-[10px] text-[#6b6e70]">
                          {formatDate(inquiry.createdAt)}
                        </p>
                      </td>
                      <td className="p-space-sm">
                        <p className="font-semibold text-[#191c1b]">{inquiry.name}</p>
                        <p className="text-[10px] text-[#6b6e70]">{inquiry.email}</p>
                        {inquiry.phone && (
                          <p className="text-[10px] text-[#6b6e70]">{inquiry.phone}</p>
                        )}
                      </td>
                      <td className="p-space-sm text-[#44474a]">
                        {inquiry.inquiryType || "General inquiry"}
                      </td>
                      <td className="p-space-sm text-[#44474a]">
                        {inquiry.city || "—"}
                      </td>
                      <td className="p-space-sm">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusClass(inquiry.status || "New")}`}>
                          {inquiry.status || "New"}
                        </span>
                      </td>
                      <td className="p-space-sm text-right">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            openInquiry(inquiry);
                          }}
                          className="text-[11px] font-semibold uppercase text-[#4d6700] hover:underline"
                        >
                          Open →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-space-sm lg:hidden">
              {filteredInquiries.map((inquiry) => (
                <article
                  key={inquiry.id}
                  onClick={() => openInquiry(inquiry)}
                  className="cursor-pointer rounded-xl border border-[#c5c6ca]/30 bg-[#f9faf7] p-space-md"
                >
                  <div className="flex items-start justify-between gap-space-sm">
                    <div>
                      <p className="font-bold text-[#191c1b]">{inquiry.id}</p>
                      <p className="text-[10px] text-[#6b6e70]">
                        {formatDate(inquiry.createdAt)}
                      </p>
                    </div>
                    <span className={`${eyebrow} rounded-full px-2.5 py-0.5 ${statusClass(inquiry.status || "New")}`}>
                      {inquiry.status || "New"}
                    </span>
                  </div>
                  <p className="mt-space-sm text-[13px] font-semibold text-[#191c1b]">
                    {inquiry.name}
                  </p>
                  <p className="text-[11px] text-[#6b6e70]">{inquiry.email}</p>
                  <p className="mt-space-sm line-clamp-2 text-[12px] leading-5 text-[#44474a]">
                    {inquiry.message}
                  </p>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      openInquiry(inquiry);
                    }}
                    className="mt-space-sm inline-flex min-h-9 w-full items-center justify-center rounded-lg bg-[#17191b] px-space-sm py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
                  >
                    Open Inquiry
                  </button>
                </article>
              ))}
            </div>

            {!loading && filteredInquiries.length === 0 && (
              <div className="rounded-lg bg-[#f3f4f1] p-space-lg text-center">
                <span className="material-symbols-outlined text-[32px] text-[#6b6e70]">
                  inbox
                </span>
                <p className="mt-space-sm text-[13px] font-semibold text-[#191c1b]">
                  {inquiries.length === 0
                    ? "No inquiries yet"
                    : "No inquiries match the current filter"}
                </p>
                <p className="mt-1 text-[12px] text-[#6b6e70]">
                  {inquiries.length === 0
                    ? "Messages submitted from the contact page will appear here."
                    : "Try a different status or clear the search."}
                </p>
              </div>
            )}
          </div>

          {selected && (
            <aside className={`${panel} sticky top-24 space-y-space-md lg:col-span-5`}>
              <div className="flex items-start justify-between gap-space-sm border-b border-[#c5c6ca]/30 pb-space-md">
                <div>
                  <span className={`${eyebrow} text-[#4d6700]`}>Inquiry Dossier</span>
                  <h3 className="mt-space-xs text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
                    {selected.id}
                  </h3>
                  <p className="text-[10px] text-[#6b6e70]">
                    Received {formatDate(selected.createdAt)}
                    {selected.updatedAt ? ` • Updated ${formatDate(selected.updatedAt)}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-lg p-1.5 text-[#6b6e70] hover:bg-[#f3f4f1]"
                  aria-label="Close inquiry dossier"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <div className="rounded-lg bg-[#f3f4f1] p-space-md">
                <div className="flex items-start justify-between gap-space-sm">
                  <div>
                    <p className={`${eyebrow} text-[#6b6e70]`}>Customer</p>
                    <p className="mt-space-xs text-[15px] font-semibold text-[#191c1b]">
                      {selected.name}
                    </p>
                    <p className="text-[12px] text-[#44474a]">{selected.email}</p>
                    <p className="text-[12px] text-[#44474a]">
                      {selected.phone || "No phone provided"}
                    </p>
                    <p className="text-[12px] text-[#44474a]">
                      {selected.city || "No city provided"}
                    </p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusClass(selected.status || "New")}`}>
                    {selected.status || "New"}
                  </span>
                </div>

                <div className="mt-space-sm flex flex-wrap gap-space-sm border-t border-[#c5c6ca]/40 pt-space-sm">
                  <a
                    href={emailHref(selected)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#191c1b] hover:bg-[#f9faf7]"
                  >
                    <span className="material-symbols-outlined text-[16px]">mail</span>
                    Email
                  </a>
                  {selectedWhatsapp && (
                    <a
                      href={selectedWhatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#25D366] px-space-sm py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#151f00]"
                    >
                      <span className="material-symbols-outlined text-[16px]">chat</span>
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>

              <div>
                <p className={`${eyebrow} text-[#191c1b]`}>Inquiry</p>
                <p className="mt-1 text-[11px] font-semibold text-[#4d6700]">
                  {selected.inquiryType || "General inquiry"}
                </p>
                <p className="mt-space-sm whitespace-pre-wrap rounded-lg border border-[#c5c6ca]/30 bg-[#f9faf7] p-space-md text-[13px] leading-6 text-[#44474a]">
                  {selected.message}
                </p>
              </div>

              <form onSubmit={handleSave} className="space-y-space-md border-t border-[#c5c6ca]/30 pt-space-md">
                <p className={`${eyebrow} text-[#191c1b]`}>Update Inquiry</p>

                <div>
                  <label className={`${eyebrow} mb-1.5 block text-[#6b6e70]`}>
                    Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(event) => setEditStatus(event.target.value as InquiryStatus)}
                    className="w-full rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2.5 text-[12px] font-semibold text-[#191c1b] focus:border-[#17191b] focus:outline-none"
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={`${eyebrow} mb-1.5 block text-[#6b6e70]`}>
                    Internal Note
                  </label>
                  <textarea
                    value={editNotes}
                    onChange={(event) => setEditNotes(event.target.value)}
                    rows={3}
                    maxLength={2000}
                    placeholder="Reply sent on WhatsApp, quote prepared, awaiting customer..."
                    className="w-full resize-y rounded-lg border border-[#c5c6ca]/50 bg-white px-space-sm py-2.5 text-[12px] leading-5 text-[#191c1b] focus:border-[#17191b] focus:outline-none"
                  />
                  <p className="mt-1 text-right text-[10px] text-[#6b6e70]">
                    {editNotes.length}/2000
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#17191b] px-space-md py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-black disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Inquiry"}
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#93000a]/30 bg-[#ffdad6]/40 px-space-md py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#93000a] transition-colors hover:bg-[#ffdad6] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                  {deleting ? "Deleting..." : "Delete Inquiry"}
                </button>
              </form>
            </aside>
          )}
        </div>
      </section>
    </main>
  );
}
