import React from "react";
import ProductForm from "@/components/admin/ProductForm";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";

export default function NewProductPage() {
  return (
    <main className="space-y-space-lg">
      <section data-motion-reveal>
        <span className={`${eyebrow} text-[#4d6700]`}>Catalog &amp; Brand</span>
        <h1 className="mt-space-xs text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-[#191c1b]">
          Add Product
        </h1>
        <p className="mt-space-xs max-w-2xl text-[14px] leading-6 text-[#6b6e70]">
          New products start as Pending. Publish them when the catalogue entry is ready for the storefront.
        </p>
      </section>
      <ProductForm mode="create" />
    </main>
  );
}
