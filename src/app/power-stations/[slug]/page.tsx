import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getProductBySlug, listProducts } from "@/lib/catalog";
import ProductDetailClient from "@/components/ProductDetailClient";

// Product details come from the live catalogue and should reflect admin edits
// immediately on the next request, including newly-created product slugs.
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    return {
      title: "Product Not Found | WATTQILA",
    };
  }

  return {
    title: `${product.name} — ${product.capacityWh}Wh Portable Power Station | WATTQILA`,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = (await listProducts())
    .filter((item) => item.id !== product.id)
    .sort(
      (a, b) =>
        Math.abs(a.capacityWh - product.capacityWh) -
        Math.abs(b.capacityWh - product.capacityWh)
    )
    .slice(0, 3);

  return (
    <main className="w-full bg-[#f9faf7] pb-24">
      {/* Breadcrumb Header */}
      <section data-motion-reveal className="w-full bg-[#f3f4f1]/60 py-space-lg border-b border-[#c5c6ca]/20">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
            <Link
              href="/"
              className="text-[#44474a] hover:text-[#191c1b] transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">home</span>
              Home
            </Link>
            <span className="material-symbols-outlined text-[14px] text-[#6b6e70]">
              chevron_right
            </span>
            <Link
              href="/power-stations"
              className="text-[#44474a] hover:text-[#191c1b] transition-colors"
            >
              Power Stations
            </Link>
            <span className="material-symbols-outlined text-[14px] text-[#6b6e70]">
              chevron_right
            </span>
            <span className="text-[#191c1b] font-bold truncate">
              {product.name}
            </span>
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[11px] font-bold text-[#191c1b] shadow-xs border border-[#c5c6ca]/30 wq-compact">
              <span className="material-symbols-outlined text-[15px] text-[#4d6700]">
                verified
              </span>
              Verified technical specifications
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#bcf511]/20 text-[11px] font-bold text-[#394d00] wq-compact">
              <span className="material-symbols-outlined text-[15px]">battery_saver</span>
              {product.batteryChemistry.split(" (")[0]}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[11px] font-bold text-[#191c1b] shadow-xs border border-[#c5c6ca]/30 wq-compact">
              <span className="material-symbols-outlined text-[15px] text-[#4d6700]">
                local_shipping
              </span>
              Insured nationwide delivery
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Client Component */}
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </main>
  );
}
