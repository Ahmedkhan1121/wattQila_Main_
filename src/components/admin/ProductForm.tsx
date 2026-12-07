"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductRecord, ProductStatus } from "@/types";

const inputClass =
  "h-11 w-full rounded-lg border border-[#c5c6ca]/60 bg-[#f9faf7] px-3 text-[13px] text-[#191c1b] outline-none focus:border-[#000000] focus:bg-white";
const labelClass = "mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#6b6e70]";

interface FormState {
  productName: string;
  slug: string;
  price: string;
  description: string;
  images: string;
  warranty: string;
  companyName: string;
  productType: string;
  continuousOutput: string;
  surgeCapacity: string;
  totalOutlets: string;
  unitWeight: string;
  capacityWh: string;
  batteryChemistry: string;
  cycleLife: string;
  upsLatency: string;
  dimensions: string;
  badge: string;
  status: ProductStatus;
  expandable: boolean;
  maxExpandableWh: string;
  features: string;
  recommendedUse: string;
}

function fromRecord(record?: ProductRecord): FormState {
  return {
    productName: record?.productName ?? "",
    slug: record?.slug ?? "",
    price: record ? String(record.price) : "",
    description: record?.description ?? "",
    images: (record?.images?.length ? record.images : record?.image ? [record.image] : []).join("\n"),
    warranty: record?.warranty ?? "",
    companyName: record?.companyName ?? "",
    productType: record?.productType ?? "",
    continuousOutput: record ? String(record.continuousOutput) : "",
    surgeCapacity: record ? String(record.surgeCapacity) : "",
    totalOutlets: record ? String(record.totalOutlets) : "",
    unitWeight: record ? String(record.unitWeight) : "",
    capacityWh: record ? String(record.capacityWh) : "",
    batteryChemistry: record?.batteryChemistry ?? "LiFePO4",
    cycleLife: record?.cycleLife ?? "",
    upsLatency: record?.upsLatency ?? "",
    dimensions: record?.dimensions ?? "",
    badge: record?.badge ?? "",
    status: record?.status ?? "Pending",
    expandable: record?.expandable ?? false,
    maxExpandableWh: record?.maxExpandableWh ? String(record.maxExpandableWh) : "",
    features: (record?.features ?? []).join("\n"),
    recommendedUse: (record?.recommendedUse ?? []).join("\n"),
  };
}

export default function ProductForm({
  initial,
  mode,
}: {
  initial?: ProductRecord;
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => fromRecord(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof FormState, value: string | boolean) =>
    setForm((current) => ({ ...current, [key]: value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      ...form,
      images: form.images
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      features: form.features.split("\n").map((item) => item.trim()).filter(Boolean),
      recommendedUse: form.recommendedUse.split("\n").map((item) => item.trim()).filter(Boolean),
      maxExpandableWh: form.maxExpandableWh ? Number(form.maxExpandableWh) : undefined,
    };

    try {
      const url = mode === "edit" && initial ? `/api/products/${initial.id}` : "/api/products";
      const res = await fetch(url, {
        method: mode === "edit" ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the product");
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError((err as Error).message || "Could not save the product");
    } finally {
      setSaving(false);
    }
  };

  const field = (
    key: keyof FormState,
    label: string,
    options?: { type?: string; placeholder?: string; required?: boolean; span?: boolean }
  ) => (
    <label className={options?.span ? "md:col-span-2" : undefined}>
      <span className={labelClass}>
        {label} {options?.required ? <span className="text-[#93000a]">*</span> : null}
      </span>
      <input
        className={inputClass}
        type={options?.type ?? "text"}
        value={String(form[key] ?? "")}
        placeholder={options?.placeholder}
        required={options?.required}
        onChange={(event) => set(key, event.target.value)}
      />
    </label>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-space-lg">
      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-[#ffdad6] px-4 py-3 text-[12px] font-semibold text-[#93000a]">
          <span className="material-symbols-outlined text-[18px]">error</span>
          {error}
        </div>
      )}

      <section className="rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm">
        <h2 className="text-[16px] font-semibold text-[#191c1b]">Product identity</h2>
        <p className="mt-1 text-[12px] text-[#6b6e70]">
          These fields drive the storefront card, detail page and the WhatsApp order message.
        </p>
        <div className="mt-space-md grid gap-space-sm md:grid-cols-2">
          {field("productName", "Products name", { required: true, placeholder: "EcoFlow DELTA 3" })}
          {field("slug", "Slug", { placeholder: "ecoflow-delta-3" })}
          {field("companyName", "Company name", { placeholder: "EcoFlow" })}
          {field("productType", "Products type", { placeholder: "Power Station" })}
          <label className="md:col-span-2">
            <span className={labelClass}>Description</span>
            <textarea
              className={`${inputClass} h-24 py-2`}
              value={form.description}
              onChange={(event) => set("description", event.target.value)}
              placeholder="Short product description and key selling points"
            />
          </label>
          <label className="md:col-span-2">
            <span className={labelClass}>Image URLs (one per line)</span>
            <textarea
              className={`${inputClass} h-24 py-2`}
              value={form.images}
              required
              onChange={(event) => set("images", event.target.value)}
              placeholder={"/images/products/delta-3.webp"}
            />
            <span className="mt-1 block text-[11px] text-[#6b6e70]">
              The first image is used as the storefront thumbnail; the second becomes the hero image.
            </span>
          </label>
          {field("warranty", "Product Warranty", { placeholder: "Official Hardware Warranty" })}
          {field("price", "Price (PKR)", { type: "number", required: true })}
        </div>
      </section>

      <section className="rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm">
        <h2 className="text-[16px] font-semibold text-[#191c1b]">Technical specification</h2>
        <div className="mt-space-md grid gap-space-sm md:grid-cols-2">
          {field("capacityWh", "Battery Capacity (Wh)", { type: "number", required: true })}
          {field("continuousOutput", "Continuous Output (W)", { type: "number" })}
          {field("surgeCapacity", "Surge Capacity (W)", { type: "number" })}
          {field("totalOutlets", "Total Outlets", { type: "number" })}
          {field("unitWeight", "Unit Weight (kg)", { type: "number" })}
          {field("batteryChemistry", "Battery Chemistry")}
          {field("cycleLife", "Cycle Life")}
          {field("upsLatency", "UPS Latency")}
          {field("dimensions", "Dimensions")}
          {field("badge", "Badge")}
          <label className="flex items-center gap-2 self-end pb-3">
            <input
              type="checkbox"
              checked={form.expandable}
              onChange={(event) => set("expandable", event.target.checked)}
              className="h-4 w-4 accent-[#000000]"
            />
            <span className="text-[12px] font-semibold text-[#191c1b]">Expandable with extra batteries</span>
          </label>
          {field("maxExpandableWh", "Max Expandable Capacity (Wh)", { type: "number" })}
          <label>
            <span className={labelClass}>Status</span>
            <select
              className={inputClass}
              value={form.status}
              onChange={(event) => set("status", event.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Published">Published</option>
              <option value="Archived">Archived</option>
            </select>
          </label>
          <label>
            <span className={labelClass}>Features (one per line)</span>
            <textarea
              className={`${inputClass} h-24 py-2`}
              value={form.features}
              onChange={(event) => set("features", event.target.value)}
            />
          </label>
          <label>
            <span className={labelClass}>Recommended uses (one per line)</span>
            <textarea
              className={`${inputClass} h-24 py-2`}
              value={form.recommendedUse}
              onChange={(event) => set("recommendedUse", event.target.value)}
            />
          </label>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#000000] px-5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#4d6700] disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[18px]">save</span>
          {saving ? "Saving..." : mode === "edit" ? "Save Changes" : "Create Product"}
        </button>
        <Link
          href="/admin/products"
          className="inline-flex h-11 items-center rounded-lg border border-[#c5c6ca]/60 px-5 text-[11px] font-bold uppercase tracking-wider text-[#191c1b]"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
