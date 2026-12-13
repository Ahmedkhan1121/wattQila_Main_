"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { slugify } from "@/lib/validation";

interface ProductCardProps {
  product: Product;
  isHero?: boolean;
  /** Homepage cards use Stitch's bullet-led, View Details-first presentation. */
  variant?: "default" | "homepage";
  showCompare?: boolean;
  compareSelected?: boolean;
  onCompareToggle?: (id: string) => void;
  /** Highlighted from the calculator's matched configuration. */
  recommended?: boolean;
}

export default function ProductCard({
  product,
  isHero = false,
  variant = "default",
  showCompare = false,
  compareSelected = false,
  onCompareToggle,
  recommended = false,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const isHomepage = variant === "homepage";
  const detailHref = `/power-stations/${slugify(product.slug)}`;

  return (
    <article
      data-motion-hover
      className={`wq-card wq-card-hover bg-white overflow-hidden flex flex-col border group ${
        recommended
          ? "border-2 border-[#bcf511] shadow-md"
          : isHero
            ? "border-2 border-[#bcf511] shadow-md md:-mt-2"
            : "border-[#c5c6ca]/30"
      }`}
    >
      {/* Recommendation from the sizing tool, otherwise bestseller banner */}
      {recommended ? (
        <div className="bg-[#bcf511] text-[#151f00] text-center py-1.5 text-[10px] tracking-wider uppercase font-bold flex items-center justify-center gap-1.5 shadow-xs wq-compact">
          <span className="material-symbols-outlined text-[14px]">bolt</span>
          Recommended for Your Load
        </div>
      ) : (
        isHero && (
          <div className="bg-[#bcf511] text-[#151f00] text-center py-1.5 text-[10px] tracking-wider uppercase font-bold flex items-center justify-center gap-1.5 shadow-xs wq-compact">
            <span className="material-symbols-outlined text-[14px]">star</span>
            Most Popular Home Backup in Pakistan
          </div>
        )
      )}

      {/* Visual Presentation Area */}
      <div className="relative bg-[#f3f4f1] p-[clamp(1rem,3vw,1.5rem)] aspect-[4/3] flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="px-2.5 py-1 rounded-full bg-white text-[#191c1b] text-[10px] uppercase font-bold shadow-xs border border-[#c5c6ca]/20 wq-compact">
            {product.badge}
          </span>
          <span className="px-2 py-1 rounded-full bg-[#bcf511]/25 text-[#151f00] text-[10px] uppercase font-bold border border-[#bcf511]/40 wq-compact">
            LiFePO4
          </span>
        </div>

        {showCompare && (
          <label className="absolute top-3 right-3 z-10 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#191c1b] shadow-sm border border-[#c5c6ca]/30 cursor-pointer wq-compact">
            <input
              type="checkbox"
              checked={compareSelected}
              onChange={() => onCompareToggle?.(product.id)}
              aria-label={`Compare ${product.name}`}
              className="rounded accent-[#17191b]"
            />
            Compare
          </label>
        )}
      </div>

      {/* Product Details */}
      <div className="p-6 md:p-7 flex flex-col flex-1 justify-between bg-white">
        <div>
          <div className="mb-2">
            <span className="wq-label-caps text-[#6b6e70] block">
              {product.series}
            </span>
            <h3 className="wq-headline-sm text-[#191c1b] mt-0.5 group-hover:text-[#4d6700] transition-colors">
              <Link href={detailHref} className="wq-compact">
                {product.name}
              </Link>
            </h3>
          </div>

          {/* Verified Price */}
          <div className="mb-4">
            <span className="wq-label-caps text-[#6b6e70] block font-semibold">
              {isHomepage ? "Estimated MSRP" : "Verified System Price"}
            </span>
            <div className="text-2xl font-bold text-[#191c1b] tracking-tight">
              {product.formattedPrice}
            </div>
          </div>

          {isHomepage ? (
            <>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-md bg-[#f3f4f1] text-[11px] font-semibold text-[#191c1b] wq-compact">
                  {product.capacityWh.toLocaleString()} Wh
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#f3f4f1] text-[11px] font-semibold text-[#191c1b] wq-compact">
                  {product.acContinuousW}W Pure Sine
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#bcf511]/20 text-[11px] font-semibold text-[#394d00] wq-compact">
                  {product.upsLatency}
                </span>
              </div>
              <ul className="space-y-2 mb-5">
                {product.recommendedUse.slice(0, 3).map((use) => (
                  <li
                    key={use}
                    className="flex items-start gap-2 text-xs text-[#44474a] leading-relaxed"
                  >
                    <span className="material-symbols-outlined text-[16px] text-[#4d6700] mt-0.5">
                      check
                    </span>
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              {/* High-Impact Spec Matrix Grid */}
              <div className="grid grid-cols-2 gap-2 bg-[#f9faf7] p-3 rounded-2xl mb-4 border border-[#c5c6ca]/20">
                <div className="flex flex-col">
                  <span className="wq-label-caps text-[#6b6e70] font-medium">
                    Capacity
                  </span>
                  <span className="text-sm font-bold text-[#191c1b]">
                    {product.capacityWh} Wh
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="wq-label-caps text-[#6b6e70] font-medium">
                    Output (Surge)
                  </span>
                  <span className="text-sm font-bold text-[#191c1b]">
                    {product.acContinuousW}W ({product.surgeW}W)
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="wq-label-caps text-[#6b6e70] font-medium">
                    Outlets
                  </span>
                  <span className="text-sm font-bold text-[#191c1b]">
                    {product.portsCount} Multi-Ports
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="wq-label-caps text-[#6b6e70] font-medium">
                    UPS Latency
                  </span>
                  <span className="text-sm font-bold text-[#4d6700]">
                    {product.upsLatency}
                  </span>
                </div>
              </div>

              {/* Tagline / Highlights */}
              <p className="wq-body-sm text-[#44474a] leading-relaxed mb-6">
                {product.tagline}
              </p>
            </>
          )}
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col gap-2 pt-2">
          {isHomepage ? (
            <>
              <Link
                href={detailHref}
                className={`w-full inline-flex items-center justify-center gap-1.5 min-h-11 px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
                  isHero
                    ? "bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00]"
                    : "bg-[#17191b] hover:bg-[#282c30] text-white"
                }`}
              >
                <span>View Details</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </Link>
              <button
                type="button"
                onClick={() => addToCart(product, 1)}
                className="wq-compact w-full inline-flex items-center justify-center gap-1.5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#4d6700] hover:text-[#191c1b] transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">
                  shopping_bag
                </span>
                <span>Add to Cart</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => addToCart(product, 1)}
                className={`w-full inline-flex items-center justify-center gap-2 min-h-11 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
                  isHero
                    ? "bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] shadow-[0_4px_16px_rgba(188,245,17,0.3)]"
                    : "bg-[#17191b] hover:bg-[#bcf511] hover:text-[#151f00] text-white"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  shopping_bag
                </span>
                <span>Add to Cart</span>
              </button>

              <Link
                href={detailHref}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-11 py-2.5 rounded-lg bg-[#f3f4f1] hover:bg-[#edeeeb] text-[#191c1b] text-xs font-semibold transition-colors"
              >
                <span>View Full Specifications</span>
                <span className="material-symbols-outlined text-[16px]">
                  chevron_right
                </span>
              </Link>

              {showCompare && (
                <Link
                  href="/calculator"
                  className="wq-compact inline-flex items-center justify-center gap-1.5 py-2 text-[11px] font-bold text-[#4d6700] hover:text-[#191c1b] transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    calculate
                  </span>
                  <span>Calculate Backup Time</span>
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
