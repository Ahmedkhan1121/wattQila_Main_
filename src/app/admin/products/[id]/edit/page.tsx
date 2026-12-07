import React from "react";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { getProductRecordById } from "@/lib/catalog";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductRecordById(id);
  if (!product) notFound();

  return (
    <main className="space-y-space-lg">
      <section data-motion-reveal>
        <span className={`${eyebrow} text-[#4d6700]`}>Catalog &amp; Brand</span>
        <h1 className="mt-space-xs text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-[#191c1b]">
          Edit Product
        </h1>
        <p className="mt-space-xs max-w-2xl text-[14px] leading-6 text-[#6b6e70]">
          Updating this record changes the storefront card, calculator recommendation
          and future WhatsApp order snapshots. Existing orders keep their original details.
        </p>
      </section>
      <ProductForm initial={product} mode="edit" />
    </main>
  );
}
