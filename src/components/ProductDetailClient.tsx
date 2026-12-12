"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import {
  expansionCapacity,
  expansionPrice,
  VALID_EXPANSION_TIERS,
} from "@/data/products";

export default function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"specs" | "runtime" | "ports" | "recharge">("specs");
  const [expansionTier, setExpansionTier] = useState<number>(0);
  const [activeGallery, setActiveGallery] = useState(-1);
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set());
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeRuntime, setActiveRuntime] = useState(0);

  const selectedTier = product.expandable &&
    VALID_EXPANSION_TIERS.includes(expansionTier as 0 | 1 | 3)
    ? expansionTier
    : 0;

  const totalWh = product.capacityWh + expansionCapacity(selectedTier);

  const currentPrice = product.price + expansionPrice(selectedTier);

  const productImages = (product.images?.length
    ? product.images
    : [product.image, product.heroImage].filter((image): image is string => Boolean(image))
  ).filter(Boolean).slice(0, 9);
  const mainProductImage = productImages[0] || product.image;
  const galleryViews = productImages.slice(1).map((image, index) => ({
    index,
    caption: product.imageCaptions?.[index + 1]?.trim() || "",
    image,
  }));
  const availableGalleryViews = galleryViews.filter((view) => !failedImages.has(view.image));
  const activeView = (activeGallery >= 0 ? availableGalleryViews.find((view) => view.index === activeGallery) : undefined)
    || (!failedImages.has(mainProductImage) ? { image: mainProductImage, caption: "", index: -1 } : undefined)
    || availableGalleryViews[0];
  const runtimeItem = product.appliancesRuntime[activeRuntime] || product.appliancesRuntime[0];
  const runtimeLoadPercent = Math.min(
    100,
    Math.round(((runtimeItem?.watts || 0) / product.acContinuousW) * 100)
  );
  const boxItems = [
    {
      icon: "battery_charging_full",
      title: `${product.name} unit`,
      meta: `${product.capacityWh.toLocaleString()} Wh system`,
    },
    {
      icon: "power",
      title: "AC charging input",
      meta: product.rechargeTimes.wallAc,
    },
    {
      icon: "solar_power",
      title: "MPPT solar input",
      meta: product.rechargeTimes.solarMppt,
    },
    {
      icon: "menu_book",
      title: "Documentation",
      meta: "Product manual & warranty card",
    },
  ];

  return (
    <>
      {/* Main Product Hero Stage */}
      <section data-motion-reveal className="w-full wq-section">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Visual Gallery & Imagery */}
            <div className="lg:col-span-7 space-y-6">
              {activeView && <div data-motion-hero-image className="wq-card shadow-sm group relative aspect-[4/3] bg-white p-5 sm:p-8 md:p-12 border border-[#c5c6ca]/30 flex items-center justify-center overflow-hidden">
                <img
                  key={activeView.image}
                  src={activeView.image}
                  alt={`${product.name}${activeView.caption ? ` — ${activeView.caption}` : " product photo"}`}
                  onError={() => setFailedImages((current) => new Set(current).add(activeView.image))}
                  className="max-h-full max-w-full object-contain drop-shadow-[0_24px_36px_rgba(23,25,27,0.15)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#17191b] text-white text-[11px] font-bold uppercase tracking-wider wq-compact">
                    {product.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#bcf511] text-[#151f00] text-[11px] font-bold uppercase tracking-wider wq-compact">
                    LiFePO4 Chemistry
                  </span>
                </div>

                {activeView?.caption && <div className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate bg-white/95 wq-glass px-3 py-1.5 rounded-lg border border-[#c5c6ca]/30 shadow-xs text-xs font-bold text-[#191c1b] wq-compact" title={activeView.caption}>{activeView.caption}</div>}

                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#c5c6ca]/30 shadow-xs flex items-center gap-1.5 text-xs font-bold text-[#191c1b] wq-compact">
                  <span className="material-symbols-outlined text-[#4d6700] text-[18px]">
                    verified
                  </span>
                  <span>Official Local Hardware Warranty</span>
                </div>
              </div>}

              {/* Gallery thumbnails and micro telemetry bar */}
              {availableGalleryViews.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="group" aria-label="Product image gallery">
                  {availableGalleryViews.map((view) => (
                    <button
                      key={view.image}
                      type="button"
                      onClick={() => setActiveGallery(view.index)}
                      aria-pressed={activeView?.image === view.image}
                      aria-label={view.caption ? `Show ${view.caption}` : `Show another ${product.name} photo`}
                      className={`min-h-11 min-w-0 rounded-xl border bg-white p-2 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7e9f00] ${activeView?.image === view.image
                        ? "border-[#a5d600] shadow-[0_4px_16px_rgba(188,245,17,0.2)]"
                        : "border-[#c5c6ca]/30 hover:border-[#a5d600]"
                      }`}
                    >
                      <img
                        src={view.image}
                        alt={`${product.name}${view.caption ? ` — ${view.caption}` : " product photo"}`}
                        onError={() => setFailedImages((current) => new Set(current).add(view.image))}
                        className="h-20 w-full rounded-lg bg-[#f3f4f1] object-contain sm:h-24"
                      />
                      {view.caption && <span className="mt-2 block break-words text-xs font-semibold leading-snug text-[#191c1b]">{view.caption}</span>}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl bg-[#f3f4f1] p-4 border border-[#c5c6ca]/30">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[22px] text-[#4d6700]">
                    bolt
                  </span>
                  <div>
                    <div className="wq-label-caps text-[#6b6e70]">Switchover Benchmark</div>
                    <div className="text-sm font-bold text-[#191c1b]">{product.upsLatency}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[22px] text-[#4d6700]">
                    battery_charging_full
                  </span>
                  <div>
                    <div className="wq-label-caps text-[#6b6e70]">AC Quick-Charge</div>
                    <div className="text-sm font-bold text-[#191c1b]">
                      {product.rechargeTimes.wallAc.split(" (")[0]}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[22px] text-[#4d6700]">
                    verified_user
                  </span>
                  <div>
                    <div className="wq-label-caps text-[#6b6e70]">Local Support</div>
                    <div className="text-sm font-bold text-[#191c1b]">Nationwide</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Purchasing & Specifications */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 self-start">
              <div className="wq-card shadow-sm bg-white p-6 md:p-8 border border-[#c5c6ca]/30 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#bcf511]"></span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#4d6700]">
                      {product.series}
                    </span>
                  </div>
                  <h1 data-motion-hero-heading className="wq-headline-lg text-[#191c1b]">
                    {product.name}
                  </h1>
                  <p data-motion-hero-text className="wq-body-md text-[#44474a] mt-2 leading-relaxed">
                    {product.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#f3f4f1] text-[11px] font-bold text-[#191c1b] wq-compact">
                      {product.capacityWh.toLocaleString()} Wh LiFePO4
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#f3f4f1] text-[11px] font-bold text-[#191c1b] wq-compact">
                      {product.acContinuousW}W Pure Sine
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#bcf511]/20 text-[11px] font-bold text-[#394d00] wq-compact">
                      {product.upsLatency}
                    </span>
                    {product.expandable && product.maxExpandableWh && (
                      <span className="px-2.5 py-1 rounded-md bg-[#f3f4f1] text-[11px] font-bold text-[#191c1b] wq-compact">
                        Expandable to {(product.maxExpandableWh / 1000).toFixed(1)}kWh
                      </span>
                    )}
                  </div>
                </div>

                {/* Price & Stock Display */}
                <div className="p-4 rounded-2xl bg-[#f9faf7] border border-[#c5c6ca]/30 flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#6b6e70] block">
                      Direct System Price
                    </span>
                    <div className="text-3xl font-bold text-[#191c1b]">
                      PKR {currentPrice.toLocaleString()}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#bcf511]/20 text-[#151f00] text-xs font-bold uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#4d6700]"></span>
                    In Stock
                  </span>
                </div>

                {/* Modular Expansion Selector (for Ultra 2400) */}
                {product.expandable && (
                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold uppercase tracking-wider text-[#191c1b]">
                        Modular Capacity Configuration
                      </span>
                      <span className="font-bold text-[#4d6700]">
                        {totalWh.toLocaleString()} Wh Active
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setExpansionTier(0)}
                        className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                          selectedTier === 0
                            ? "bg-[#17191b] text-white border-[#17191b] font-bold"
                            : "bg-[#f9faf7] text-[#191c1b] border-[#c5c6ca]/30 hover:bg-[#edeeeb]"
                        }`}
                      >
                        <div className="text-xs font-bold">
                          {product.capacityWh.toLocaleString()} Wh
                        </div>
                        <div className="text-[10px] opacity-75">Base Unit</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpansionTier(1)}
                        className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                          selectedTier === 1
                            ? "bg-[#17191b] text-white border-[#17191b] font-bold"
                            : "bg-[#f9faf7] text-[#191c1b] border-[#c5c6ca]/30 hover:bg-[#edeeeb]"
                        }`}
                      >
                        <div className="text-xs font-bold">
                          {(product.capacityWh + expansionCapacity(1)).toLocaleString()} Wh
                        </div>
                        <div className="text-[10px] opacity-75">+1 Pack</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpansionTier(3)}
                        className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                          selectedTier === 3
                            ? "bg-[#17191b] text-white border-[#17191b] font-bold"
                            : "bg-[#f9faf7] text-[#191c1b] border-[#c5c6ca]/30 hover:bg-[#edeeeb]"
                        }`}
                      >
                        <div className="text-xs font-bold">
                          {(product.capacityWh + expansionCapacity(3)).toLocaleString()} Wh
                        </div>
                        <div className="text-[10px] opacity-75">Max Quad</div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Key Spec Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs bg-[#f3f4f1] p-4 rounded-2xl border border-[#c5c6ca]/20">
                  <div>
                    <span className="text-[10px] uppercase text-[#6b6e70] font-bold">
                      Continuous Output
                    </span>
                    <div className="text-sm font-bold text-[#191c1b]">
                      {product.acContinuousW}W Pure Sine
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#6b6e70] font-bold">
                      Surge Capacity
                    </span>
                    <div className="text-sm font-bold text-[#191c1b]">
                      {product.surgeW}W Peak
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#6b6e70] font-bold">
                      Total Outlets
                    </span>
                    <div className="text-sm font-bold text-[#191c1b]">
                      {product.portsCount} Output Ports
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#6b6e70] font-bold">
                      Unit Weight
                    </span>
                    <div className="text-sm font-bold text-[#191c1b]">
                      {product.weightKg} kg
                    </div>
                  </div>
                </div>

                {/* Quantity & Add to Cart Controls */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-[#c5c6ca]/40 rounded-xl overflow-hidden bg-[#f9faf7]">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-11 h-11 flex items-center justify-center text-sm font-bold text-[#191c1b] hover:bg-[#edeeeb] cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-bold text-sm">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.min(10, quantity + 1))}
                        className="w-11 h-11 flex items-center justify-center text-sm font-bold text-[#191c1b] hover:bg-[#edeeeb] cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product, quantity, selectedTier)}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] font-bold text-xs uppercase tracking-wider transition-all shadow-[0_4px_16px_rgba(188,245,17,0.35)] cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        shopping_bag
                      </span>
                      <span>Add to Cart</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#44474a] pt-1">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[#4d6700] text-[16px]">
                        local_shipping
                      </span>
                      Free Insured Delivery Across Pakistan
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[#4d6700] text-[16px]">
                        verified
                      </span>
                      5-Yr Warranty
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      href="/power-stations"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#f3f4f1] text-[#191c1b] text-[11px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">compare_arrows</span>
                      Compare Series
                    </Link>
                    <Link
                      href="/calculator"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#f3f4f1] text-[#191c1b] text-[11px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">tune</span>
                      Calculate Runtime
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#c5c6ca]/20">
                    {[
                      { icon: "verified", title: "Hardware Warranty", body: "Official local coverage." },
                      { icon: "electric_meter", title: "Zero Brownout", body: `${product.upsLatency} transfer.` },
                      { icon: "local_shipping", title: "Insured Delivery", body: "Tracked nationwide dispatch." },
                    ].map((item) => (
                      <div key={item.title} className="rounded-xl bg-[#f9faf7] border border-[#c5c6ca]/20 p-3">
                        <span className="material-symbols-outlined text-[20px] text-[#4d6700] block mb-1">
                          {item.icon}
                        </span>
                        <div className="text-[11px] font-bold text-[#191c1b]">{item.title}</div>
                        <div className="text-[10px] text-[#6b6e70] mt-0.5">{item.body}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Advantage Matrix */}
      <section className="w-full py-space-xl bg-white border-y border-[#c5c6ca]/20">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div data-motion-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
            <div>
              <span className="wq-label-caps font-bold text-[#4d6700] block">
                Engineering Advantage
              </span>
              <h2 className="wq-headline-lg text-[#191c1b] mt-1">
                Built for Real Load-Shedding Conditions
              </h2>
            </div>
            <p className="wq-body-sm text-[#44474a] max-w-md">
              Every specification below comes from the selected product data — no
              generic capacity claims.
            </p>
          </div>

          <div data-motion-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[clamp(1rem,2vw,1.5rem)]">
            {[
              {
                icon: "tune",
                title: "Tailored Capacity Sizing",
                meta: `${product.capacityWh.toLocaleString()} Wh base`,
                body: product.recommendedUse[0],
              },
              {
                icon: "shield_with_heart",
                title: "Premium LiFePO4 Chemistry",
                meta: product.cycleLife,
                body: product.batteryChemistry,
              },
              {
                icon: "insights",
                title: "Load-Shedding Practicality",
                meta: product.upsLatency,
                body: `Pure sine output rated for ${product.acContinuousW}W continuous load.`,
              },
              {
                icon: "headset_mic",
                title: "Dedicated Local Support",
                meta: "Official Hardware Warranty",
                body: "Insured nationwide delivery with local service assistance.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#c5c6ca]/30 bg-[#f9faf7] p-5 flex flex-col"
              >
                <span className="material-symbols-outlined text-[26px] text-[#4d6700] mb-3">
                  {item.icon}
                </span>
                <h3 className="wq-headline-sm text-[#191c1b]">{item.title}</h3>
                <p className="wq-body-sm text-[#44474a] mt-1 flex-1">{item.body}</p>
                <div className="mt-4 pt-3 border-t border-[#c5c6ca]/20 text-[11px] font-bold text-[#4d6700]">
                  {item.meta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Runtime Estimator */}
      <section className="w-full py-space-xl bg-[#f3f4f1]/70">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(1.5rem,3vw,3rem)] items-center">
            <div className="lg:col-span-5">
              <span className="wq-label-caps font-bold text-[#4d6700] block">
                Dynamic Load Simulator
              </span>
              <h2 className="wq-headline-lg text-[#191c1b] mt-1">
                Estimated Load-Shedding Runtime
              </h2>
              <p className="wq-body-md text-[#44474a] mt-2">
                Select an appliance to see its standalone estimate on the
                {product.capacityWh.toLocaleString()} Wh base configuration.
              </p>

              <div className="mt-6 rounded-2xl bg-[#17191b] text-white p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="wq-label-caps text-[#a4a7aa]">Selected Load</span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#bcf511]">
                    <span className="material-symbols-outlined text-[16px]">electric_meter</span>
                    {runtimeLoadPercent}% of rated output
                  </span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#bcf511] transition-all duration-500"
                    style={{ width: `${runtimeLoadPercent}%` }}
                  />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div>
                    <div className="wq-label-caps text-[#838486]">Continuous Draw</div>
                    <div className="wq-metric text-white mt-1">
                      {runtimeItem?.watts || 0}<span className="text-base ml-1">W</span>
                    </div>
                  </div>
                  <div>
                    <div className="wq-label-caps text-[#838486]">Solo Runtime</div>
                    <div className="wq-headline-md text-[#bcf511] mt-1">
                      {runtimeItem?.hours || "—"}
                    </div>
                  </div>
                </div>
                <p className="wq-body-sm text-[#838486] mt-4">
                  {selectedTier > 0
                    ? `Your selected ${selectedTier}-pack setup provides ${totalWh.toLocaleString()} Wh; runtimes scale with available storage.`
                    : "Prices and specifications remain tied to the selected product configuration."}
                </p>
              </div>

              <Link
                href="/calculator"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#4d6700] hover:text-[#191c1b] transition-colors wq-compact"
              >
                <span className="material-symbols-outlined text-[16px]">tune</span>
                Calculate a custom multi-appliance load
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.appliancesRuntime.map((item, index) => {
                const isActive = index === activeRuntime;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveRuntime(index)}
                    aria-pressed={isActive}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? "bg-[#17191b] text-white border-[#17191b] shadow-md"
                        : "bg-white text-[#191c1b] border-[#c5c6ca]/30 hover:border-[#191c1b]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-xs font-bold leading-tight">{item.name}</div>
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          isActive ? "text-[#bcf511]" : "text-[#4d6700]"
                        }`}
                      >
                        {isActive ? "check_circle" : "radio_button_unchecked"}
                      </span>
                    </div>
                    <div
                      className={`text-[11px] mt-2 ${
                        isActive ? "text-[#838486]" : "text-[#6b6e70]"
                      }`}
                    >
                      {item.watts}W continuous
                    </div>
                    <div className="mt-3 pt-3 border-t border-[#c5c6ca]/20">
                      <span
                        className={`wq-label-caps block ${
                          isActive ? "text-[#bcf511]" : "text-[#4d6700]"
                        }`}
                      >
                        Solo runtime
                      </span>
                      <span className="text-lg font-bold">{item.hours}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section data-motion-reveal className="w-full py-8">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div className="wq-card shadow-sm bg-white p-[clamp(1.25rem,2.5vw,2.5rem)] border border-[#c5c6ca]/30">
            {/* Gives the tab subheadings a valid place in the hierarchy. */}
            <h2 className="sr-only">Product Specifications &amp; Details</h2>
            {/* Tab Headers */}
            <div className="flex items-center gap-2 border-b border-[#c5c6ca]/30 pb-4 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setActiveTab("specs")}
                className={`min-h-11 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "specs"
                    ? "bg-[#17191b] text-white"
                    : "bg-[#f9faf7] text-[#44474a] hover:bg-[#edeeeb]"
                }`}
              >
                Engineering Specifications
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("runtime")}
                className={`min-h-11 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "runtime"
                    ? "bg-[#17191b] text-white"
                    : "bg-[#f9faf7] text-[#44474a] hover:bg-[#edeeeb]"
                }`}
              >
                Appliance Runtimes
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("ports")}
                className={`min-h-11 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "ports"
                    ? "bg-[#17191b] text-white"
                    : "bg-[#f9faf7] text-[#44474a] hover:bg-[#edeeeb]"
                }`}
              >
                Port Matrix ({product.portsCount} Outlets)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("recharge")}
                className={`min-h-11 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "recharge"
                    ? "bg-[#17191b] text-white"
                    : "bg-[#f9faf7] text-[#44474a] hover:bg-[#edeeeb]"
                }`}
              >
                Recharge Times
              </button>
            </div>

            {/* Tab 1: Engineering Specifications */}
            {activeTab === "specs" && (
              <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-4">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-[#4d6700]">
                    Electrical & Inverter Architecture
                  </h3>
                  <ul className="space-y-2 text-[#44474a]">
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Battery Chemistry</span>
                      <span className="font-bold text-[#191c1b]">
                        {product.batteryChemistry}
                      </span>
                    </li>
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Rated Continuous Output</span>
                      <span className="font-bold text-[#191c1b]">
                        {product.acContinuousW} Watts (Pure Sine Wave)
                      </span>
                    </li>
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Surge Capacity</span>
                      <span className="font-bold text-[#191c1b]">
                        {product.surgeW} Watts Peak
                      </span>
                    </li>
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Output Frequency & Volts</span>
                      <span className="font-bold text-[#191c1b]">
                        230V ± 3% • 50 Hz Standard
                      </span>
                    </li>
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">UPS Switchover Latency</span>
                      <span className="font-bold text-[#4d6700]">
                        {product.upsLatency}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-[#4d6700]">
                    Battery Pack & Physical Construction
                  </h3>
                  <ul className="space-y-2 text-[#44474a]">
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Pack Capacity</span>
                      <span className="font-bold text-[#191c1b]">
                        {product.capacityWh} Wh
                      </span>
                    </li>
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Cycle Longevity</span>
                      <span className="font-bold text-[#191c1b]">
                        {product.cycleLife}
                      </span>
                    </li>
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Net Weight</span>
                      <span className="font-bold text-[#191c1b]">
                        {product.weightKg} kg
                      </span>
                    </li>
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Dimensions</span>
                      <span className="font-bold text-[#191c1b]">
                        {product.dimensions}
                      </span>
                    </li>
                    <li className="flex justify-between py-1.5 border-b border-[#c5c6ca]/20">
                      <span className="font-medium">Operating Ambient Temp</span>
                      <span className="font-bold text-[#191c1b]">
                        -10°C to 45°C
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* Tab 2: Appliance Runtimes */}
            {activeTab === "runtime" && (
              <div className="pt-6">
                {selectedTier > 0 && (
                  <p className="mb-3 text-[11px] font-semibold text-[#4d6700]">
                    Estimates below are for the {product.capacityWh.toLocaleString()} Wh base unit. With {selectedTier} expansion pack{selectedTier > 1 ? "s" : ""} ({totalWh.toLocaleString()} Wh), runtimes scale proportionally.
                  </p>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#c5c6ca]/30 bg-[#f9faf7]">
                        <th className="p-3 text-xs font-bold uppercase text-[#6b6e70]">
                          Appliance
                        </th>
                        <th className="p-3 text-xs font-bold uppercase text-[#6b6e70]">
                          Power Draw
                        </th>
                        <th className="p-3 text-xs font-bold uppercase text-[#6b6e70]">
                          Estimated Outage Backup
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#c5c6ca]/20">
                      {product.appliancesRuntime.map((item, idx) => (
                        <tr key={idx} className="hover:bg-[#f9faf7]">
                          <td className="p-3 font-semibold text-[#191c1b]">
                            {item.name}
                          </td>
                          <td className="p-3 text-[#44474a]">{item.watts}W</td>
                          <td className="p-3 font-bold text-[#4d6700]">
                            {item.hours}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 3: Port Matrix */}
            {activeTab === "ports" && (
              <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-[#f9faf7] border border-[#c5c6ca]/20">
                  <span className="text-[10px] uppercase font-bold text-[#6b6e70] block">
                    AC Wall Sockets
                  </span>
                  <div className="font-bold text-[#191c1b] mt-1">
                    {product.portsBreakdown.ac}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#f9faf7] border border-[#c5c6ca]/20">
                  <span className="text-[10px] uppercase font-bold text-[#6b6e70] block">
                    USB-C Power Delivery
                  </span>
                  <div className="font-bold text-[#191c1b] mt-1">
                    {product.portsBreakdown.usbC}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#f9faf7] border border-[#c5c6ca]/20">
                  <span className="text-[10px] uppercase font-bold text-[#6b6e70] block">
                    USB-A Quick Charge
                  </span>
                  <div className="font-bold text-[#191c1b] mt-1">
                    {product.portsBreakdown.usbA}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#f9faf7] border border-[#c5c6ca]/20">
                  <span className="text-[10px] uppercase font-bold text-[#6b6e70] block">
                    12V Car & High Amp DC
                  </span>
                  <div className="font-bold text-[#191c1b] mt-1">
                    {product.portsBreakdown.dcCar}
                    {product.portsBreakdown.special && (
                      <span className="block text-xs text-[#4d6700] mt-0.5">
                        {product.portsBreakdown.special}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Recharge Times */}
            {activeTab === "recharge" && (
              <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="p-5 rounded-2xl bg-[#f9faf7] border border-[#c5c6ca]/20">
                  <div className="w-10 h-10 rounded-xl bg-[#17191b] text-white flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-[20px]">
                      power
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#191c1b]">
                    Wall Grid AC Fast-Charge
                  </h3>
                  <div className="text-xl font-bold text-[#4d6700] mt-1">
                    {product.rechargeTimes.wallAc}
                  </div>
                  <p className="text-xs text-[#6b6e70] mt-1">
                    Direct high-speed wall socket input with zero bulky adapter
                    bricks.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#f9faf7] border border-[#c5c6ca]/20">
                  <div className="w-10 h-10 rounded-xl bg-[#17191b] text-[#bcf511] flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-[20px]">
                      solar_power
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#191c1b]">
                    Solar Panel MPPT Input
                  </h3>
                  <div className="text-xl font-bold text-[#4d6700] mt-1">
                    {product.rechargeTimes.solarMppt}
                  </div>
                  <p className="text-xs text-[#6b6e70] mt-1">
                    Built-in MPPT controller tracks maximum solar harvest under
                    varying light.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#f9faf7] border border-[#c5c6ca]/20">
                  <div className="w-10 h-10 rounded-xl bg-[#17191b] text-white flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-[20px]">
                      directions_car
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#191c1b]">
                    12V Car Auxiliary
                  </h3>
                  <div className="text-xl font-bold text-[#191c1b] mt-1">
                    {product.rechargeTimes.car12V}
                  </div>
                  <p className="text-xs text-[#6b6e70] mt-1">
                    Recharge directly from your vehicle cigarette lighter during
                    road travel.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* What's In The Box */}
      <section className="w-full py-space-xl bg-[#f9faf7]">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div data-motion-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
            <div>
              <span className="wq-label-caps font-bold text-[#4d6700] block">
                Included Hardware Kit
              </span>
              <h2 className="wq-headline-lg text-[#191c1b] mt-1">What&apos;s In The Box</h2>
            </div>
            <p className="wq-body-sm text-[#44474a] max-w-md">
              Connection options and documentation derived from this product&apos;s
              verified specifications.
            </p>
          </div>
          <div data-motion-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {boxItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#c5c6ca]/30 p-4 flex flex-col"
              >
                <span className="material-symbols-outlined text-[26px] text-[#4d6700] mb-3">
                  {item.icon}
                </span>
                <h3 className="text-sm font-bold text-[#191c1b]">{item.title}</h3>
                <p className="wq-body-sm text-[#44474a] mt-1 flex-1">{item.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product FAQ Accordion */}
      <section className="w-full py-space-xl bg-white border-y border-[#c5c6ca]/20">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div data-motion-reveal className="text-center max-w-2xl mx-auto mb-8">
            <span className="wq-label-caps font-bold text-[#4d6700] block">Knowledge Base</span>
            <h2 className="wq-headline-lg text-[#191c1b] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {[
              {
                question: `Can the ${product.name} run my high-power appliances?`,
                answer: `Check the continuous rating of ${product.acContinuousW}W and peak surge of ${product.surgeW}W against your appliance startup draw. The calculator applies a 1.2x energy buffer before recommending a configuration.`,
              },
              {
                question: "How fast is the UPS switchover during power cuts?",
                answer: `This unit is specified at ${product.upsLatency}. Routers, computers, and sensitive electronics can continue operating through typical load-shedding events.`,
              },
              {
                question: "What solar charging support is available?",
                answer: `The MPPT solar input is rated for ${product.rechargeTimes.solarMppt}. Use the Recharge Times tab for wall and car input estimates.`,
              },
              {
                question: "Which appliances is this model recommended for?",
                answer: product.recommendedUse.join(" • "),
              },
            ].map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-[#f3f4f1] border border-[#c5c6ca]/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="wq-headline-sm w-full p-space-lg flex items-center justify-between gap-4 text-left text-[#191c1b]"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`material-symbols-outlined shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      keyboard_arrow_down
                    </span>
                  </button>
                  {isOpen && (
                    <p className="wq-body-md text-[#44474a] px-space-lg pb-space-lg">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cross-Series Comparison Strip */}
      <section className="w-full py-space-xl bg-[#f3f4f1]/70">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div data-motion-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
            <div>
              <span className="wq-label-caps font-bold text-[#4d6700] block">
                Compare Series
              </span>
              <h2 className="wq-headline-lg text-[#191c1b] mt-1">Related Power Stations</h2>
            </div>
            <Link
              href="/power-stations"
              className="wq-compact inline-flex items-center gap-1.5 text-xs font-bold text-[#4d6700] hover:text-[#191c1b] transition-colors"
            >
              View Full Comparison
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
          <div data-motion-stagger className="grid grid-cols-1 md:grid-cols-3 gap-[clamp(1rem,2vw,1.5rem)]">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/power-stations/${item.slug}`}
                className={`rounded-2xl bg-white border p-5 flex gap-4 transition-all hover:-translate-y-0.5 ${
                  item.id === product.id
                    ? "border-[#bcf511] shadow-md"
                    : "border-[#c5c6ca]/30"
                }`}
              >
                <div className="w-20 h-20 rounded-xl bg-[#f3f4f1] p-2 shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="wq-label-caps text-[#6b6e70]">{item.series}</div>
                  <h3 className="text-sm font-bold text-[#191c1b] mt-0.5">{item.name}</h3>
                  <p className="wq-body-sm text-[#44474a] mt-1">
                    {item.capacityWh.toLocaleString()} Wh · {item.acContinuousW}W
                  </p>
                  <div className="text-sm font-bold text-[#191c1b] mt-2">
                    {item.formattedPrice}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final High-Contrast Conversion Banner */}
      <section className="w-full bg-[#17191b] text-white py-space-xl">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div className="bg-[#1a1c1e] rounded-xl p-space-xl flex flex-col lg:flex-row items-center justify-between gap-space-lg shadow-lg">
            <div className="max-w-2xl">
              <span className="wq-label-caps font-bold text-[#bcf511] block mb-1">
                Immediate Dispatch Nationwide
              </span>
              <h2 className="wq-headline-lg text-white">
                Secure Uninterrupted Energy Today.
              </h2>
              <p className="wq-body-lg text-[#c6c6c9] mt-space-xs">
                Order the {product.name} with {totalWh.toLocaleString()} Wh of
                configured storage at PKR {currentPrice.toLocaleString()}.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-space-md w-full lg:w-auto">
              <button
                type="button"
                onClick={() => addToCart(product, quantity, selectedTier)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-space-xl min-h-12 wq-radius-md bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] wq-label-md font-bold transition-all shadow-md"
              >
                <span className="material-symbols-outlined text-[18px]">
                  shopping_cart_checkout
                </span>
                <span>Order {product.name}</span>
              </button>
              <Link
                href="/calculator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-12 wq-radius-md bg-white/10 hover:bg-white/20 text-white wq-label-md font-semibold transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">tune</span>
                Size My Load
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

