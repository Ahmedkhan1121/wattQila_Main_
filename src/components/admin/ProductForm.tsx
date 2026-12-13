"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ProductRecord, ProductStatus } from "@/types";

const inputClass = "h-11 w-full min-w-0 rounded-lg border border-[#d6d8d5] bg-[#fbfcfa] px-3 text-sm text-[#191c1b] outline-none transition focus:border-[#263900] focus:bg-white focus:ring-2 focus:ring-[#bcf511]/30 disabled:opacity-60";
const labelClass = "mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#626762]";
type ImageDraft = { key: string; url: string; previewUrl: string; caption: string; publicId: string; persisted: boolean; uploading: boolean; error: string };
type FormState = {
  productName: string; slug: string; price: string; description: string; warranty: string; companyName: string; productType: string;
  continuousOutput: string; surgeCapacity: string; totalOutlets: string; unitWeight: string; capacityWh: string; batteryChemistry: string;
  cycleLife: string; upsLatency: string; dimensions: string; badge: string; status: ProductStatus; expandable: boolean; maxExpandableWh: string;
  features: string; recommendedUse: string;
};

function fromRecord(record?: ProductRecord): FormState {
  return {
    productName: record?.productName ?? "", slug: record?.slug ?? "", price: record ? String(record.price) : "", description: record?.description ?? "",
    warranty: record?.warranty ?? "", companyName: record?.companyName ?? "", productType: record?.productType ?? "",
    continuousOutput: record ? String(record.continuousOutput) : "", surgeCapacity: record ? String(record.surgeCapacity) : "",
    totalOutlets: record ? String(record.totalOutlets) : "", unitWeight: record ? String(record.unitWeight) : "", capacityWh: record ? String(record.capacityWh) : "",
    batteryChemistry: record?.batteryChemistry ?? "LiFePO4", cycleLife: record?.cycleLife ?? "", upsLatency: record?.upsLatency ?? "",
    dimensions: record?.dimensions ?? "", badge: record?.badge ?? "", status: record?.status ?? "Pending", expandable: record?.expandable ?? false,
    maxExpandableWh: record?.maxExpandableWh ? String(record.maxExpandableWh) : "", features: (record?.features ?? []).join("\n"), recommendedUse: (record?.recommendedUse ?? []).join("\n"),
  };
}

function fromRecordImages(record?: ProductRecord): ImageDraft[] {
  const urls = (record?.images?.length ? record.images : record?.image ? [record.image] : []).slice(0, 9);
  if (!urls.length) return [{ key: crypto.randomUUID(), url: "", previewUrl: "", caption: "", publicId: "", persisted: false, uploading: false, error: "" }];
  return urls.map((url, i) => ({ key: `existing-${i}-${url}`, url, previewUrl: url, caption: record?.imageCaptions?.[i] ?? "", publicId: record?.imagePublicIds?.[i] ?? "", persisted: true, uploading: false, error: "" }));
}

export default function ProductForm({ initial, mode }: { initial?: ProductRecord; mode: "create" | "edit" }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => fromRecord(initial));
  const [images, setImages] = useState<ImageDraft[]>(() => fromRecordImages(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const addPhotoInputRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef(images);
  imagesRef.current = images;
  const updateImages = (next: ImageDraft[] | ((current: ImageDraft[]) => ImageDraft[])) => {
    const value = typeof next === "function" ? next(imagesRef.current) : next;
    imagesRef.current = value;
    setImages(value);
  };

  useEffect(() => () => {
    for (const image of imagesRef.current) if (image.previewUrl.startsWith("blob:")) URL.revokeObjectURL(image.previewUrl);
  }, []);

  const set = (key: keyof FormState, value: string | boolean) => setForm((current) => ({ ...current, [key]: value }));
  const removeCloudImage = async (publicId: string) => {
    if (!publicId) return;
    try { await fetch("/api/admin/product-images", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ publicId }) }); } catch { /* orphan cleanup is best-effort */ }
  };

  const upload = async (file: File, key: string) => {
    const old = imagesRef.current.find((image) => image.key === key);
    if (!old) return;
    if (file.size > 4 * 1024 * 1024) {
      updateImages((current) => current.map((item) => item.key === key ? { ...item, error: "Image must be 4 MB or smaller" } : item));
      return;
    }
    const localPreview = URL.createObjectURL(file);
    updateImages((current) => current.map((item) => item.key === key ? { ...item, previewUrl: localPreview, uploading: true, error: "" } : item));
    try {
      const data = new FormData(); data.set("file", file);
      const response = await fetch("/api/admin/product-images", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok || typeof result.image?.url !== "string" || typeof result.image?.publicId !== "string") throw new Error(result.error || "Image upload failed");
      updateImages((current) => current.map((item) => item.key === key ? { ...item, url: result.image.url, previewUrl: result.image.url, publicId: result.image.publicId, persisted: false, uploading: false } : item));
      URL.revokeObjectURL(localPreview);
      if (old?.publicId && !old.persisted) await removeCloudImage(old.publicId);
      if (old?.previewUrl.startsWith("blob:")) URL.revokeObjectURL(old.previewUrl);
    } catch (err) {
      URL.revokeObjectURL(localPreview);
      updateImages((current) => current.map((item) => item.key === key ? { ...item, previewUrl: old?.previewUrl ?? "", uploading: false, error: err instanceof Error ? err.message : "Image upload failed" } : item));
    }
  };

  const addImage = () => addPhotoInputRef.current?.click();
  const addImageFile = (file: File) => {
    if (imagesRef.current.length >= 9) return;
    const key = crypto.randomUUID();
    const draft: ImageDraft = { key, url: "", previewUrl: "", caption: "", publicId: "", persisted: false, uploading: false, error: "" };
    updateImages((current) => current.length >= 9 ? current : [...current, draft]);
    void upload(file, key);
  };
  const dropImage = (event: React.DragEvent<HTMLElement>, index: number) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      const key = imagesRef.current[index]?.key;
      if (key) void upload(file, key);
      return;
    }
    if (index === 0) return;
    const from = Number(event.dataTransfer.getData("text/plain"));
    if (Number.isInteger(from)) moveImage(from, index);
  };
  const removeImage = async (index: number) => {
    const item = images[index]; if (!item) return;
    if (index === 0) {
      updateImages((current) => current.map((photo, i) => i === 0 ? { ...photo, url: "", previewUrl: "", publicId: "", persisted: false, error: "" } : photo));
    } else {
      updateImages((current) => current.filter((_, i) => i !== index));
    }
    if (!item.persisted) await removeCloudImage(item.publicId);
    if (item.previewUrl.startsWith("blob:")) URL.revokeObjectURL(item.previewUrl);
  };
  const moveImage = (index: number, destination: number) => updateImages((current) => {
    if (index < 1 || destination < 1 || destination >= current.length) return current;
    const next = [...current]; const [item] = next.splice(index, 1); next.splice(destination, 0, item); return next;
  });

  const cancelForm = async () => {
    await Promise.all(images.filter((item) => !item.persisted && item.publicId).map((item) => removeCloudImage(item.publicId)));
    router.push("/admin/products");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault(); setSaving(true); setError(null);
    if (images.some((item) => item.uploading)) { setError("Please wait for image uploads to finish"); setSaving(false); return; }
    if (!images[0]?.url) { setError("Upload a cover photo before creating the product"); setSaving(false); return; }
    const validImages = images.filter((item) => item.url);
    const payload = {
      ...form, images: validImages.map((item) => item.url), imageCaptions: validImages.map((item) => item.caption), imagePublicIds: validImages.map((item) => item.publicId),
      features: form.features.split("\n").map((item) => item.trim()).filter(Boolean), recommendedUse: form.recommendedUse.split("\n").map((item) => item.trim()).filter(Boolean),
      maxExpandableWh: form.maxExpandableWh ? Number(form.maxExpandableWh) : undefined,
    };
    try {
      const url = mode === "edit" && initial ? `/api/products/${initial.id}` : "/api/products";
      const res = await fetch(url, { method: mode === "edit" ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json(); if (!res.ok) throw new Error(data.error || "Could not save the product");
      updateImages((current) => current.map((item) => ({ ...item, persisted: true })));
      // The destination page loads the latest catalogue through its own API
      // request. Refreshing the source route in parallel can interrupt this
      // navigation before the user reaches the product list.
      router.replace("/admin/products");
    } catch (err) { setError((err as Error).message || "Could not save the product"); }
    finally { setSaving(false); }
  };

  const field = (key: keyof FormState, label: string, options: { type?: string; placeholder?: string; required?: boolean; span?: boolean } = {}) => (
    <label className={options.span ? "md:col-span-2 min-w-0" : "min-w-0"}>
      <span className={labelClass}>{label} {options.required && <span className="text-red-700" aria-hidden="true">*</span>}</span>
      <input className={inputClass} type={options.type ?? "text"} min={options.type === "number" ? "0" : undefined} step={options.type === "number" ? "any" : undefined} value={String(form[key] ?? "")} placeholder={options.placeholder} required={options.required} onChange={(event) => set(key, event.target.value)} />
    </label>
  );

  return <form onSubmit={handleSubmit} className="space-y-5 pb-24" noValidate={false}>
    {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{error}</div>}
    <section className="rounded-xl border border-[#dedfdb] bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-base font-semibold text-[#191c1b]">Product identity</h2><p className="mt-1 text-sm text-[#6b6e70]">These fields drive the storefront card, detail page and WhatsApp order message.</p>
      <div className="mt-5 grid min-w-0 gap-4 md:grid-cols-2">
        {field("productName", "Product name", { required: true, placeholder: "EcoFlow DELTA 3" })}{field("slug", "Slug", { placeholder: "ecoflow-delta-3" })}
        {field("companyName", "Company name", { placeholder: "EcoFlow" })}{field("productType", "Product type", { placeholder: "Power Station" })}
        <label className="min-w-0 md:col-span-2"><span className={labelClass}>Description</span><textarea className={`${inputClass} h-28 resize-y py-3`} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Short product description and key selling points" /></label>
      </div>
    </section>

    <section className="min-w-0 rounded-xl border border-[#dedfdb] bg-white p-4 shadow-sm sm:p-6" aria-labelledby="product-images-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h2 id="product-images-title" className="text-base font-semibold text-[#191c1b]">Product photos</h2><p className="mt-1 max-w-2xl text-sm leading-6 text-[#6b6e70]">Add a clear cover photo and up to eight detail photos. JPG, PNG, WebP or AVIF, up to 4 MB each.</p></div>
        <span className="rounded-full bg-[#f3f5ee] px-3 py-1 text-xs font-semibold text-[#3c4e00]">{images.slice(1).filter((image) => image.url).length} / 8 additional</span>
      </div>

      <div className="mt-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-semibold text-[#191c1b]">Cover photo <span className="text-red-700" aria-label="required">*</span></h3><p className="mt-1 text-xs text-[#6b6e70]">Main storefront photo shown on product cards and first in the gallery.</p></div><span className="rounded-full border border-[#dce4c5] bg-[#f8fbeF] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#3c4e00]">Main image</span></div>
        {images[0] && <article onDragOver={(event) => event.preventDefault()} onDrop={(event) => dropImage(event, 0)} className="grid min-w-0 gap-4 rounded-xl border border-[#dce4c5] bg-[#fbfcf8] p-3 sm:p-4 md:grid-cols-[minmax(0,1.15fr)_minmax(220px,.85fr)] md:items-center">
          <div className="relative flex aspect-[16/10] min-w-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#c8cbc5] bg-white">
            {images[0].previewUrl ? <img src={images[0].previewUrl} alt="Product cover photo preview" className="h-full w-full object-contain p-3" /> : <div className="px-4 text-center"><span className="material-symbols-outlined text-4xl text-[#7e8d58]" aria-hidden="true">add_photo_alternate</span><p className="mt-2 text-sm font-medium text-[#626762]">Drop the main product photo here</p></div>}
            {images[0].uploading && <div className="absolute inset-0 grid place-items-center bg-white/85 text-sm font-semibold text-[#191c1b]" aria-live="polite">Uploading cover photo…</div>}
          </div>
          <div className="min-w-0">
            <p className="text-sm leading-6 text-[#626762]">Use a clear product shot with the full unit visible. Drag an image here or choose a file from your device.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <label className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#17191b] px-4 text-sm font-semibold text-white transition hover:bg-[#3c4e00] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#7e9f00]">{images[0].url ? "Replace cover photo" : "+ Upload Cover Photo"}<input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/avif" aria-label="Upload cover photo" disabled={images[0].uploading} onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file, images[0].key); event.currentTarget.value = ""; }} /></label>
              {images[0].url && <button type="button" disabled={images[0].uploading} onClick={() => void removeImage(0)} className="min-h-11 rounded-lg border border-red-200 bg-white px-4 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-40">Remove</button>}
            </div>
            {images[0].error && <p role="alert" className="mt-3 text-sm text-red-700">{images[0].error}</p>}
          </div>
        </article>}
      </div>

      <div className="mt-7 border-t border-[#eceee9] pt-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><h3 className="text-sm font-semibold text-[#191c1b]">Additional photos <span className="font-normal text-[#6b6e70]">(optional)</span></h3><p className="mt-1 text-xs text-[#6b6e70]">Each photo keeps its own caption when you reorder it.</p></div>
          {images.length < 9 && <button type="button" onClick={addImage} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#cdd0ca] bg-white px-4 text-sm font-semibold text-[#263900] transition hover:border-[#93bd00] hover:bg-[#f8fbef]"><span aria-hidden="true" className="text-lg leading-none">+</span> Add Photo</button>}
          <input ref={addPhotoInputRef} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/avif" aria-label="Choose an additional product photo" onChange={(event) => { const file = event.target.files?.[0]; if (file) addImageFile(file); event.currentTarget.value = ""; }} />
        </div>
        {images.length > 1 ? <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {images.slice(1).map((item, photoIndex) => { const index = photoIndex + 1; return <article key={item.key} draggable={!item.uploading} onDragStart={(event) => { event.dataTransfer.setData("text/plain", String(index)); event.dataTransfer.effectAllowed = "move"; }} onDragOver={(event) => event.preventDefault()} onDrop={(event) => dropImage(event, index)} className="min-w-0 rounded-xl border border-[#e0e2de] bg-[#fcfcfb] p-3 transition-shadow hover:shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-2"><div><p className="text-sm font-semibold text-[#191c1b]">Photo {photoIndex + 1}</p><p className="mt-0.5 text-xs text-[#737773]">Drag to reorder</p></div><div className="flex shrink-0 gap-1"><button type="button" aria-label={`Move photo ${photoIndex + 1} up`} disabled={index === 1 || item.uploading} onClick={() => moveImage(index, index - 1)} className="h-9 w-9 rounded-lg border border-[#d9dcd6] bg-white text-sm hover:bg-[#f3f5ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40">↑</button><button type="button" aria-label={`Move photo ${photoIndex + 1} down`} disabled={index === images.length - 1 || item.uploading} onClick={() => moveImage(index, index + 1)} className="h-9 w-9 rounded-lg border border-[#d9dcd6] bg-white text-sm hover:bg-[#f3f5ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40">↓</button><button type="button" aria-label={`Remove photo ${photoIndex + 1}`} disabled={item.uploading} onClick={() => void removeImage(index)} className="h-9 w-9 rounded-lg border border-red-200 bg-white text-lg leading-none text-red-700 hover:bg-red-50 disabled:opacity-40">×</button></div></div>
            <div className="relative flex aspect-[4/3] min-w-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#c8cbc5] bg-white">
              {item.previewUrl ? <img src={item.previewUrl} alt={item.caption || `Product photo ${photoIndex + 1} preview`} className="h-full w-full object-contain p-2" /> : <p className="px-3 text-center text-sm text-[#6b6e70]">Drop or upload a product photo</p>}
              {item.uploading && <div className="absolute inset-0 grid place-items-center bg-white/85 text-sm font-semibold" aria-live="polite">Uploading…</div>}
            </div>
            <label className="mt-3 block"><span className={labelClass}>Image Caption <span className="font-normal normal-case tracking-normal">(optional)</span></span><input className={inputClass} maxLength={120} value={item.caption} placeholder="What does this image show?" onChange={(event) => updateImages((current) => current.map((photo) => photo.key === item.key ? { ...photo, caption: event.target.value } : photo))} /></label>
            <div className="mt-3 flex flex-wrap items-center gap-2"><label className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg border border-[#cdd0ca] bg-white px-3 text-sm font-semibold hover:bg-[#f5f7f1] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2">{item.url ? "Replace photo" : "Upload photo"}<input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/avif" aria-label={`Upload additional product photo ${photoIndex + 1}`} disabled={item.uploading} onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file, item.key); event.currentTarget.value = ""; }} /></label>{item.error && <span role="alert" className="w-full text-xs text-red-700">{item.error}</span>}</div>
          </article>; })}
        </div> : <div className="rounded-xl border border-dashed border-[#d4d7d1] bg-[#fafbf8] px-4 py-7 text-center"><p className="text-sm font-medium text-[#626762]">No additional photos yet</p><p className="mt-1 text-xs text-[#737773]">Add close-ups, ports, dimensions, or real-world views.</p></div>}
      </div>
    </section>

    <section className="rounded-xl border border-[#dedfdb] bg-white p-4 shadow-sm sm:p-6"><h2 className="text-base font-semibold text-[#191c1b]">Pricing &amp; warranty</h2><div className="mt-5 grid min-w-0 gap-4 md:grid-cols-2">{field("warranty", "Product warranty", { placeholder: "Official Hardware Warranty" })}{field("price", "Price (PKR)", { type: "number", required: true })}</div></section>

    <section className="rounded-xl border border-[#dedfdb] bg-white p-4 shadow-sm sm:p-6"><h2 className="text-base font-semibold text-[#191c1b]">Technical specification</h2>
      <div className="mt-5 grid min-w-0 gap-4 md:grid-cols-2">{field("capacityWh", "Battery capacity (Wh)", { type: "number", required: true })}{field("continuousOutput", "Continuous output (W)", { type: "number" })}{field("surgeCapacity", "Surge capacity (W)", { type: "number" })}{field("totalOutlets", "Total outlets", { type: "number" })}{field("unitWeight", "Unit weight (kg)", { type: "number" })}{field("batteryChemistry", "Battery chemistry")}{field("cycleLife", "Cycle life")}{field("upsLatency", "UPS latency")}{field("dimensions", "Dimensions")}{field("badge", "Badge")}
        <label className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={form.expandable} onChange={(e) => set("expandable", e.target.checked)} className="h-5 w-5 accent-[#263900]"/><span className="text-sm font-medium">Expandable with extra batteries</span></label>{field("maxExpandableWh", "Max expandable capacity (Wh)", { type: "number" })}
        <label><span className={labelClass}>Status</span><select className={inputClass} value={form.status} onChange={(e) => set("status", e.target.value)}><option value="Pending">Pending</option><option value="Published">Published</option><option value="Archived">Archived</option></select></label>
        <label><span className={labelClass}>Features (one per line)</span><textarea className={`${inputClass} h-28 resize-y py-3`} value={form.features} onChange={(e) => set("features", e.target.value)} /></label>
        <label><span className={labelClass}>Recommended uses (one per line)</span><textarea className={`${inputClass} h-28 resize-y py-3`} value={form.recommendedUse} onChange={(e) => set("recommendedUse", e.target.value)} /></label>
      </div>
    </section>
    <div className="sticky bottom-3 z-20 flex flex-wrap items-center gap-3 rounded-xl border border-[#d8dad5] bg-white/95 p-3 shadow-lg backdrop-blur sm:p-4">
      <button type="submit" disabled={saving || images.some((item) => item.uploading)} className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-lg bg-[#151715] px-5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#3c4e00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"><span className="material-symbols-outlined text-lg">save</span>{saving ? "Saving…" : mode === "edit" ? "Save changes" : "Create product"}</button>
      <button type="button" onClick={() => void cancelForm()} disabled={saving || images.some((item) => item.uploading)} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#c5c6ca] px-5 text-xs font-bold uppercase tracking-wide text-[#191c1b] hover:bg-[#f5f6f3] disabled:cursor-not-allowed disabled:opacity-50">Cancel</button>
      {images.some((item) => item.uploading) && <span className="text-xs text-[#626762]" aria-live="polite">Image upload in progress</span>}
    </div>
  </form>;
}
