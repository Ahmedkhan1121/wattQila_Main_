"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import {
  CalculatorResult,
  clearCalculatorResult,
  loadCalculatorResult,
} from "@/lib/calculatorResult";

export default function PowerStationsPage() {
  const { products, loading: loadingProducts } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("all");
  // Keep the default price range wide enough for every active catalogue item.
  // Admins can add products above the former hard-coded PKR 450,000 ceiling.
  const maxPriceLimit = Math.max(
    450_000,
    Math.ceil(Math.max(0, ...products.map((product) => product.price)) / 1_000) * 1_000
  );
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [selectedCapacities, setSelectedCapacities] = useState<string[]>([
    "compact",
    "medium",
    "large",
  ]);
  const [selectedOutputs, setSelectedOutputs] = useState<string[]>([
    "under-1000",
    "1000-2000",
    "over-2000",
  ]);
  const [selectedUseCases, setSelectedUseCases] = useState<string[]>([
    "home",
    "portable",
    "solar",
    "heavy",
  ]);
  const [sortBy, setSortBy] = useState("featured");
  const [compareMode, setCompareMode] = useState(false);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [calculatorResult, setCalculatorResult] =
    useState<CalculatorResult | null>(null);

  useEffect(() => {
    if (loadingProducts) return;
    setCalculatorResult(loadCalculatorResult(products));
  }, [products, loadingProducts]);

  const recommendedProduct = calculatorResult
    ? products.find((product) => product.id === calculatorResult.productId)
    : undefined;

  const categories = [
    { id: "all", label: `All Stations (${products.length})` },
    { id: "home", label: "Home Backup" },
    { id: "compact", label: "Portable & Lightweight" },
    { id: "solar", label: "High Capacity & Solar Ready" },
    { id: "heavy", label: "Heavy Duty Outages" },
  ];

  const toggleInList = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleCapacityToggle = (val: string) => toggleInList(val, setSelectedCapacities);

  const filteredProducts = useMemo(() => {
    const effectiveMaxPrice = maxPrice ?? maxPriceLimit;
    return products.filter((product) => {
      // Price filter
      if (product.price > effectiveMaxPrice) return false;

      // Capacity filter
      let capGroup = "compact";
      if (product.capacityWh >= 2000) capGroup = "large";
      else if (product.capacityWh >= 1000) capGroup = "medium";

      if (!selectedCapacities.includes(capGroup)) return false;

      // Continuous AC output filter
      const outputGroup =
        product.acContinuousW < 1000
          ? "under-1000"
          : product.acContinuousW <= 2000
            ? "1000-2000"
            : "over-2000";
      if (!selectedOutputs.includes(outputGroup)) return false;

      // Use-case filter derived from real product data.
      const useCaseMatches = {
        home: product.capacityWh >= 1000,
        portable: product.weightKg <= 12.5,
        solar: Boolean(product.rechargeTimes.solarMppt) && product.capacityWh >= 1000,
        heavy: product.acContinuousW >= 2000,
      };
      if (!selectedUseCases.some((useCase) => useCaseMatches[useCase as keyof typeof useCaseMatches])) {
        return false;
      }

      // Category filter — original predicates preserved.
      if (selectedCategory === "compact" && product.capacityWh > 900) return false;
      if (
        selectedCategory === "home" &&
        (product.capacityWh < 1000 || product.acContinuousW > 2000)
      )
        return false;
      if (selectedCategory === "solar" && product.capacityWh < 1900) return false;
      if (selectedCategory === "heavy" && product.acContinuousW < 2400) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "capacity-desc") return b.capacityWh - a.capacityWh;
      // Featured: calculator match first, then the existing catalogue order.
      if (recommendedProduct) {
        if (a.id === recommendedProduct.id) return -1;
        if (b.id === recommendedProduct.id) return 1;
      }
      return 0;
    });
  }, [products, selectedCategory, maxPrice, maxPriceLimit, selectedCapacities, selectedOutputs, selectedUseCases, sortBy, recommendedProduct]);

  const specProducts = useMemo(
    () =>
      ["river-3", "delta-3-1800w", "delta-3-max", "delta-3-ultra"]
        .map((id) => products.find((product) => product.id === id) || products[0])
        .filter((product): product is NonNullable<typeof product> => Boolean(product)),
    [products]
  );

  const resetFilters = () => {
    setSelectedCategory("all");
    setMaxPrice(null);
    setSelectedCapacities(["compact", "medium", "large"]);
    setSelectedOutputs(["under-1000", "1000-2000", "over-2000"]);
    setSelectedUseCases(["home", "portable", "solar", "heavy"]);
    setSortBy("featured");
  };

  return (
    <main className="w-full bg-[#f9faf7] pb-24">
      {/* Category Header & Breadcrumb */}
      <section data-motion-reveal className="w-full bg-[#f3f4f1]/80 py-12 border-b border-[#c5c6ca]/20">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-4 text-xs">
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
            <span className="text-[#191c1b] font-bold">Power Stations</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white shadow-xs border border-[#c5c6ca]/20 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#bcf511] animate-pulse"></span>
                <span className="text-[10px] font-bold text-[#191c1b] uppercase tracking-wider">
                  Certified Architectural Storage
                </span>
              </div>
              <h1 className="wq-display-hero text-[#191c1b] tracking-tight">
                Portable Power Stations
              </h1>
              <p className="wq-body-lg text-[#44474a] mt-2 leading-relaxed">
                Find reliable backup power for your home, work, and adventures.
                Compare battery capacities, appliance runtimes, and verified
                specifications.
              </p>
            </div>

            {/* Quick Status Metrics Pill: wraps on narrow screens instead of
                pushing the page wider than the viewport. */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 bg-white p-4 rounded-2xl shadow-xs border border-[#c5c6ca]/30">
              <div className="flex flex-col pr-4 border-r border-[#c5c6ca]/30">
                <span className="text-[10px] font-bold uppercase text-[#6b6e70]">
                  Switchover
                </span>
                <span className="text-lg font-bold text-[#191c1b]">&lt;10ms</span>
              </div>
              <div className="flex flex-col pr-4 border-r border-[#c5c6ca]/30">
                <span className="text-[10px] font-bold uppercase text-[#6b6e70]">
                  Cycles
                </span>
                <span className="text-lg font-bold text-[#191c1b]">3,500+</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase text-[#6b6e70]">
                  Warranty
                </span>
                <span className="text-lg font-bold text-[#4d6700]">Included</span>
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-space-xl grid w-full grid-cols-2 gap-2 min-[480px]:grid-cols-3 lg:flex lg:flex-wrap lg:items-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={selectedCategory === cat.id}
                className={`inline-flex min-h-11 w-full min-w-0 max-w-full items-center justify-center gap-1.5 rounded-full px-2 py-2 text-center text-[11px] font-bold leading-tight [overflow-wrap:anywhere] transition-all shadow-xs lg:w-auto lg:shrink-0 lg:gap-2 lg:px-5 lg:py-2.5 lg:text-xs lg:whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-[#17191b] text-white"
                    : "bg-white text-[#191c1b] hover:bg-[#edeeeb] border border-[#c5c6ca]/20"
                }`}
              >
                {selectedCategory === cat.id && (
                  <span className="w-2 h-2 rounded-full bg-[#bcf511]"></span>
                )}
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sizing Banner Callout — personalized from the calculator when available */}
      <section data-motion-reveal className="w-full py-space-md">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          {calculatorResult && recommendedProduct ? (
            <div className="rounded-3xl border-2 border-[#bcf511] bg-[#17191b] text-white p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
              <div className="flex items-start gap-5 relative z-10 w-full">
                <div className="w-14 h-14 rounded-2xl bg-[#bcf511] flex items-center justify-center shrink-0 text-[#151f00] shadow-xs">
                  <span className="material-symbols-outlined text-3xl">
                    bolt
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="wq-label-caps font-bold text-[#bcf511] block">
                      Recommended for Your Load
                    </span>
                    <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#c6c6c9]">
                      From your power calculation
                    </span>
                  </div>
                  <h2 className="wq-headline-md text-white mt-1">
                    {recommendedProduct.name}
                  </h2>
                  <p className="wq-body-sm text-[#c6c6c9] mt-1 max-w-2xl">
                    Matched to {calculatorResult.watts.toLocaleString()}W running ·{" "}
                    {calculatorResult.hours} hours backup ·{" "}
                    {calculatorResult.requiredWh.toLocaleString()}Wh required.
                    {calculatorResult.configuredWh.toLocaleString()}Wh configured
                    {calculatorResult.expansionTier > 0
                      ? ` with +${calculatorResult.expansionTier} expansion pack${calculatorResult.expansionTier > 1 ? "s" : ""}`
                      : ""}
                    .
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#a4a7aa]">
                    <span>
                      PKR {calculatorResult.price.toLocaleString()} configured
                    </span>
                    <span>
                      {calculatorResult.watts > 0
                        ? `≈ ${Math.floor(calculatorResult.configuredWh / calculatorResult.watts)}h runtime`
                        : "—"}
                    </span>
                    <span>{recommendedProduct.upsLatency}</span>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Dismiss recommendation"
                  onClick={() => {
                    clearCalculatorResult();
                    setCalculatorResult(null);
                  }}
                  className="wq-compact ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#c6c6c9] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    close
                  </span>
                </button>
              </div>

              <div className="relative z-10 shrink-0 flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                <Link
                  href={`/power-stations/${recommendedProduct.slug}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 wq-radius-lg bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <span>View Recommended Unit</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/calculator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 wq-radius-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Recalculate
                  <span className="material-symbols-outlined text-[16px]">
                    tune
                  </span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-[#f3f4f1] text-[#191c1b] rounded-3xl p-6 md:p-8 border border-[#c5c6ca]/30 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 text-[#4d6700] shadow-xs">
                  <span className="material-symbols-outlined text-3xl">
                    calculate
                  </span>
                </div>
                <div>
                  <span className="wq-label-caps font-bold text-[#4d6700] block">
                    Precision Sizing Guarantee
                  </span>
                  <h2 className="wq-headline-md text-[#191c1b] mt-1">
                    Need Exact Load Calculations for Your City?
                  </h2>
                  <p className="wq-body-sm text-[#44474a] mt-1 max-w-xl">
                    Our sizing tool turns your fans, refrigerator, and workstation
                    loads into a matched battery capacity and verified runtime.
                  </p>
                </div>
              </div>

              <div className="relative z-10 shrink-0 flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                <Link
                  href="/calculator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 wq-radius-lg bg-[#17191b] hover:bg-[#282c30] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Calculate My Power Needs</span>
                  <span className="material-symbols-outlined text-[16px] text-[#bcf511]">
                    tune
                  </span>
                </Link>
                <a
                  href="#comparison-matrix"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3.5 wq-radius-lg bg-white hover:bg-[#edeeeb] text-[#191c1b] text-xs font-bold uppercase transition-colors"
                >
                  Compare Models
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Listing Control Toolbar */}
      <section data-motion-reveal className="w-full py-4">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 py-3 border-b border-[#c5c6ca]/30">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold text-[#191c1b]">
                {filteredProducts.length}
              </span>
              <span className="text-sm font-medium text-[#44474a]">
                Stations Available
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#edeeeb] text-[10px] font-bold text-[#191c1b] uppercase">
                All LiFePO4 In Stock
              </span>
              {recommendedProduct && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#bcf511] text-[10px] font-bold text-[#151f00] uppercase">
                  <span className="material-symbols-outlined text-[12px]">
                    bolt
                  </span>
                  Recommended first
                </span>
              )}
              <button
                type="button"
                onClick={() => setCompareMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 wq-radius-md text-xs font-bold transition-colors ${
                  compareMode
                    ? "bg-[#17191b] text-white"
                    : "bg-white text-[#191c1b] border border-[#c5c6ca]/30"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  compare_arrows
                </span>
                Compare Selected ({Math.min(comparedIds.length, 3)}/3)
              </button>
              <button
                type="button"
                onClick={() => setShowFilters((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 wq-radius-md bg-white text-[#191c1b] border border-[#c5c6ca]/30 text-xs font-bold md:hidden"
              >
                <span className="material-symbols-outlined text-[16px]">tune</span>
                Filters
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="sortBy" className="wq-label-caps text-[#6b6e70]">
                Sort:
              </label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="wq-label-md bg-white border border-[#c5c6ca]/40 wq-radius-md px-3 py-2 text-[#191c1b] focus:outline-none focus:border-[#191c1b]"
              >
                <option value="featured">Featured / Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="capacity-desc">Capacity: High to Low</option>
              </select>
              <div className="inline-flex items-center rounded-lg border border-[#c5c6ca]/30 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                  className={`wq-compact flex h-8 w-8 items-center justify-center rounded-md ${
                    viewMode === "grid" ? "bg-[#17191b] text-white" : "text-[#6b6e70]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">grid_view</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  aria-label="List view"
                  aria-pressed={viewMode === "table"}
                  className={`wq-compact flex h-8 w-8 items-center justify-center rounded-md ${
                    viewMode === "table" ? "bg-[#17191b] text-white" : "text-[#6b6e70]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">table_rows</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid Section */}
      <section data-motion-reveal className="w-full py-8">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Filter Sidebar */}
            <aside
              className={`${
                showFilters ? "block" : "hidden"
              } md:col-span-1 md:block space-y-6 bg-white p-6 rounded-3xl border border-[#c5c6ca]/30 h-fit`}
            >
              <div>
                <h3 className="wq-label-caps text-[#191c1b] font-bold mb-3">
                  Battery Capacity
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-medium text-[#44474a] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCapacities.includes("compact")}
                      onChange={() => handleCapacityToggle("compact")}
                      className="rounded accent-[#17191b]"
                    />
                    <span>Compact (&lt; 1,000 Wh)</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-medium text-[#44474a] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCapacities.includes("medium")}
                      onChange={() => handleCapacityToggle("medium")}
                      className="rounded accent-[#17191b]"
                    />
                    <span>Home Essential (1,000–1,920 Wh)</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-medium text-[#44474a] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCapacities.includes("large")}
                      onChange={() => handleCapacityToggle("large")}
                      className="rounded accent-[#17191b]"
                    />
                    <span>Heavy Duty (2,000+ Wh)</span>
                  </label>
                </div>
              </div>

              <div className="border-t border-[#c5c6ca]/20 pt-6">
                <h3 className="wq-label-caps text-[#191c1b] font-bold mb-3">
                  Continuous AC Output
                </h3>
                <div className="space-y-2">
                  {[
                    { id: "under-1000", label: "Under 1,000W" },
                    { id: "1000-2000", label: "1,000W – 2,000W" },
                    { id: "over-2000", label: "Above 2,000W" },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className="flex items-center gap-2 text-xs font-medium text-[#44474a] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedOutputs.includes(option.id)}
                        onChange={() => toggleInList(option.id, setSelectedOutputs)}
                        className="rounded accent-[#17191b]"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#c5c6ca]/20 pt-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="wq-label-caps text-[#191c1b] font-bold">
                    Price Range
                  </h3>
                  <span className="text-xs font-bold text-[#4d6700]">
                    PKR {(maxPrice ?? maxPriceLimit).toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Maximum price in PKR"
                  min="55000"
                  max={maxPriceLimit}
                  step="1000"
                  value={maxPrice ?? maxPriceLimit}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-[#e2e3e0] rounded-lg appearance-none cursor-pointer accent-[#17191b]"
                />
                <div className="flex justify-between text-[10px] text-[#6b6e70] mt-1">
                  <span>PKR 55k</span>
                  <span>PKR {(maxPriceLimit / 1_000).toLocaleString()}k</span>
                </div>
              </div>

              <div className="border-t border-[#c5c6ca]/20 pt-6">
                <h3 className="wq-label-caps text-[#191c1b] font-bold mb-3">
                  Primary Use Case
                </h3>
                <div className="space-y-2">
                  {[
                    { id: "home", label: "Home Backup" },
                    { id: "portable", label: "Portable & Lightweight" },
                    { id: "solar", label: "Solar Ready" },
                    { id: "heavy", label: "Heavy Duty Outages" },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className="flex items-center gap-2 text-xs font-medium text-[#44474a] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedUseCases.includes(option.id)}
                        onChange={() => toggleInList(option.id, setSelectedUseCases)}
                        className="rounded accent-[#17191b]"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#c5c6ca]/20 pt-6">
                <h3 className="wq-label-caps text-[#191c1b] font-bold mb-3">
                  Technical Guarantees
                </h3>
                <div className="space-y-2 text-xs text-[#44474a]">
                  <p className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-[#4d6700]">
                      verified
                    </span>
                    LiFePO4 cell chemistry on every unit
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-[#4d6700]">
                      bolt
                    </span>
                    &lt;10ms UPS switchover on every unit
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-[#4d6700]">
                      solar_power
                    </span>
                    MPPT solar input listed per product
                  </p>
                </div>
              </div>

              <div className="border-t border-[#c5c6ca]/20 pt-6">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="w-full py-2.5 rounded-xl bg-[#f3f4f1] hover:bg-[#edeeeb] text-[#191c1b] text-xs font-bold uppercase transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="md:col-span-3">
              {loadingProducts ? (
                <div className="p-12 text-center bg-white rounded-3xl border border-[#c5c6ca]/30">
                  <span className="material-symbols-outlined animate-spin text-4xl text-[#6b6e70] mb-2">
                    progress_activity
                  </span>
                  <h3 className="text-lg font-bold text-[#191c1b]">Loading power stations...</h3>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-3xl border border-[#c5c6ca]/30">
                  <span className="material-symbols-outlined text-4xl text-[#6b6e70] mb-2">
                    search_off
                  </span>
                  <h3 className="text-lg font-bold text-[#191c1b]">
                    No power stations match your filters
                  </h3>
                  <p className="text-xs text-[#6b6e70] mt-1">
                    Try loosening your budget slider or selecting additional capacity ranges.
                  </p>
                </div>
              ) : (
                <div
                  data-motion-stagger
                  className={`grid gap-[clamp(1rem,2vw,1.5rem)] ${
                    viewMode === "table"
                      ? "grid-cols-1"
                      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      recommended={recommendedProduct?.id === product.id}
                      showCompare={compareMode}
                      compareSelected={comparedIds.includes(product.id)}
                      onCompareToggle={(id) =>
                        setComparedIds((prev) =>
                          prev.includes(id)
                            ? prev.filter((item) => item !== id)
                            : prev.length >= 3
                              ? prev
                              : [...prev, id]
                        )
                      }
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Product Comparison Matrix Table */}
      <section
        className="w-full py-16 bg-[#f3f4f1]/60 border-t border-[#c5c6ca]/30 mt-12"
        id="comparison-matrix"
      >
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold text-[#4d6700] uppercase tracking-wider">
                Direct Specification Comparison
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-[#191c1b] mt-1">
                Compare Official EcoFlow Stations
              </h2>
              <p className="text-sm text-[#44474a] mt-1 max-w-xl">
                Clear, verified manufacturer engineering data to help you select the ideal capacity.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white shadow-xs border border-[#c5c6ca]/30 text-xs text-[#191c1b] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#bcf511]"></span>
              <span>Verified Pakistan 230V 50Hz Engineering Specs</span>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-3xl shadow-sm border border-[#c5c6ca]/30 overflow-hidden">
            <div className="overflow-x-auto">
              <p className="px-4 pt-3 text-xs text-[#6b6e70] sm:hidden">
                Swipe horizontally to compare all models.
              </p>
              <table className="w-full min-w-[800px] text-left border-collapse text-xs md:text-sm lg:min-w-0">
                <thead>
                  <tr className="border-b border-[#c5c6ca]/30 bg-[#edeeeb]/60">
                    <th className="p-4 md:p-6 text-[#6b6e70] font-bold uppercase tracking-wider w-1/5">
                      Feature / Metric
                    </th>
                    <th className="p-4 md:p-6 font-bold text-[#191c1b] w-1/5">
                      <div className="text-base font-bold">RIVER 3 (300W)</div>
                      <div className="text-[10px] text-[#6b6e70] uppercase font-normal">
                        Compact Mobility
                      </div>
                    </th>
                    <th className="p-4 md:p-6 font-bold text-[#191c1b] w-1/5 bg-[#bcf511]/10">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-bold">DELTA 3 (1800W)</span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#bcf511] text-[#151f00] font-bold uppercase">
                          Popular
                        </span>
                      </div>
                      <div className="text-[10px] text-[#4d6700] uppercase font-normal">
                        Home Bestseller
                      </div>
                    </th>
                    <th className="p-4 md:p-6 font-bold text-[#191c1b] w-1/5">
                      <div className="text-base font-bold">DELTA 3 Max</div>
                      <div className="text-[10px] text-[#6b6e70] uppercase font-normal">
                        Heavy Kitchen &amp; Home
                      </div>
                    </th>
                    <th className="p-4 md:p-6 font-bold text-[#191c1b] w-1/5">
                      <div className="text-base font-bold">DELTA 3 Ultra</div>
                      <div className="text-[10px] text-[#6b6e70] uppercase font-normal">
                        Whole Home &amp; 1.5T AC
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c5c6ca]/20 text-[#191c1b]">
                  {/* Verified Price */}
                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Verified RRP Price</td>
                    <td className="p-4 md:p-5 font-bold text-sm text-[#191c1b]">PKR 55,999</td>
                    <td className="p-4 md:p-5 font-bold text-base text-[#4d6700] bg-[#bcf511]/5">PKR 169,999</td>
                    <td className="p-4 md:p-5 font-bold text-base text-[#191c1b]">PKR 249,999</td>
                    <td className="p-4 md:p-5 font-bold text-base text-[#191c1b]">PKR 399,999</td>
                  </tr>

                  {/* Capacity */}
                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Battery Capacity</td>
                    <td className="p-4 md:p-5 font-bold">245 Wh</td>
                    <td className="p-4 md:p-5 font-bold bg-[#bcf511]/5">1,024 Wh</td>
                    <td className="p-4 md:p-5 font-bold">
                      2,048 Wh{" "}
                      <span className="text-[11px] font-normal text-[#6b6e70] block">
                        Expandable to 10kWh
                      </span>
                    </td>
                    <td className="p-4 md:p-5 font-bold">
                      3,072 Wh{" "}
                      <span className="text-[11px] font-normal text-[#6b6e70] block">
                        Expandable to 12.2kWh
                      </span>
                    </td>
                  </tr>

                  {/* Continuous AC Output */}
                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Continuous Output</td>
                    <td className="p-4 md:p-5">300W Pure Sine</td>
                    <td className="p-4 md:p-5 font-semibold bg-[#bcf511]/5">1,800W Pure Sine</td>
                    <td className="p-4 md:p-5 font-bold">2,400W Pure Sine</td>
                    <td className="p-4 md:p-5 font-bold text-[#4d6700]">3,600W Pure Sine</td>
                  </tr>

                  {/* Surge Capacity */}
                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Peak Surge Capacity</td>
                    <td className="p-4 md:p-5 text-[#44474a]">600W</td>
                    <td className="p-4 md:p-5 text-[#44474a] bg-[#bcf511]/5">2,200W</td>
                    <td className="p-4 md:p-5 text-[#44474a]">3,400W</td>
                    <td className="p-4 md:p-5 text-[#44474a]">7,200W</td>
                  </tr>

                  {/* Battery Chemistry */}
                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Cell Chemistry</td>
                    <td className="p-4 md:p-5">LiFePO4 (3,000+ cycles)</td>
                    <td className="p-4 md:p-5 bg-[#bcf511]/5">LiFePO4 (4,000 cycles)</td>
                    <td className="p-4 md:p-5">LiFePO4 (4,000 cycles)</td>
                    <td className="p-4 md:p-5">LiFePO4 (4,000 cycles)</td>
                  </tr>

                  {/* UPS Latency */}
                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">UPS Switchover</td>
                    <td className="p-4 md:p-5 text-[#4d6700] font-bold">&lt;10 ms</td>
                    <td className="p-4 md:p-5 text-[#4d6700] font-bold bg-[#bcf511]/5">&lt;10 ms Zero-Downtime</td>
                    <td className="p-4 md:p-5 text-[#4d6700] font-bold">&lt;10 ms Seamless</td>
                    <td className="p-4 md:p-5 text-[#4d6700] font-bold">&lt;10 ms Seamless</td>
                  </tr>

                  {/* Weight */}
                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Unit Weight</td>
                    <td className="p-4 md:p-5">3.55 kg (Ultra-Light)</td>
                    <td className="p-4 md:p-5 bg-[#bcf511]/5">12.5 kg</td>
                    <td className="p-4 md:p-5">22.0 kg</td>
                    <td className="p-4 md:p-5">38.0 kg (Wheels + Handle)</td>
                  </tr>

                  {/* Runtime & ports */}
                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Outage Runtime</td>
                    {specProducts.map((product) => (
                      <td
                        key={`runtime-${product.id}`}
                        className="p-4 md:p-5 text-[#44474a]"
                      >
                        {product.appliancesRuntime[0]?.hours || "—"}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Refrigerator Backup</td>
                    {specProducts.map((product) => (
                      <td
                        key={`fridge-${product.id}`}
                        className="p-4 md:p-5 text-[#44474a]"
                      >
                        {product.appliancesRuntime.find((item) =>
                          item.name.toLowerCase().includes("refrigerator")
                        )?.hours || "—"}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Total Ports</td>
                    {specProducts.map((product) => (
                      <td
                        key={`ports-${product.id}`}
                        className="p-4 md:p-5 text-[#44474a]"
                      >
                        {product.portsCount} outputs
                      </td>
                    ))}
                  </tr>

                  {/* CTA Row */}
                  <tr className="bg-[#f9faf7]">
                    <td className="p-4 md:p-5 font-bold">Action</td>
                    <td className="p-4 md:p-5">
                      <Link
                        href="/power-stations/ecoflow-river-3-300w"
                        className="inline-block px-4 py-2 rounded-lg bg-[#17191b] text-white text-xs font-bold hover:bg-[#282c30]"
                      >
                        View Unit
                      </Link>
                    </td>
                    <td className="p-4 md:p-5 bg-[#bcf511]/10">
                      <Link
                        href="/power-stations/ecoflow-delta-3-1800w"
                        className="inline-block px-4 py-2 rounded-lg bg-[#bcf511] text-[#151f00] text-xs font-bold hover:bg-[#b9f208]"
                      >
                        View Unit
                      </Link>
                    </td>
                    <td className="p-4 md:p-5">
                      <Link
                        href="/power-stations/ecoflow-delta-3-max"
                        className="inline-block px-4 py-2 rounded-lg bg-[#17191b] text-white text-xs font-bold hover:bg-[#282c30]"
                      >
                        View Unit
                      </Link>
                    </td>
                    <td className="p-4 md:p-5">
                      <Link
                        href="/power-stations/ecoflow-delta-3-ultra"
                        className="inline-block px-4 py-2 rounded-lg bg-[#17191b] text-white text-xs font-bold hover:bg-[#282c30]"
                      >
                        View Unit
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Sizing Reassurance & Trust Pillars */}
      <section className="w-full py-space-xl bg-[#f9faf7] border-t border-[#c5c6ca]/20">
        <div className="max-w-[1360px] mx-auto wq-gutter">
          <div data-motion-reveal className="rounded-3xl bg-[#f3f4f1] border border-[#c5c6ca]/30 p-space-lg md:p-space-xl flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="wq-label-caps font-bold text-[#4d6700] block">
                Precision Sizing Guarantee
              </span>
              <h2 className="wq-headline-md text-[#191c1b] mt-1">
                Need Exact Load Calculations for Your City?
              </h2>
              <p className="wq-body-sm text-[#44474a] mt-2">
                Whether you are managing fans, refrigerators, or workstations,
                select your appliances to see a capacity-matched recommendation
                with a 1.2x safety buffer.
              </p>
            </div>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 px-6 py-3.5 wq-radius-lg bg-[#17191b] hover:bg-[#282c30] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
            >
              <span>Calculate My Power Needs</span>
              <span className="material-symbols-outlined text-[16px] text-[#bcf511]">
                tune
              </span>
            </Link>
          </div>

          <div data-motion-stagger className="grid grid-cols-1 md:grid-cols-3 gap-[clamp(1rem,2vw,1.5rem)] mt-[clamp(1rem,2vw,1.5rem)]">
            {[
              {
                icon: "verified_user",
                title: "Local Hardware Warranty",
                body: "Official local warranty coverage and service support.",
              },
              {
                icon: "electric_bolt",
                title: "Tested for Power Cuts",
                body: "Sub-10ms UPS transfer with pure sine output for sensitive electronics.",
              },
              {
                icon: "local_shipping",
                title: "WhatsApp Ordering",
                body: "Place your order and coordinate directly with the WATTQILA team.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-white border border-[#c5c6ca]/30 p-5 flex gap-4"
              >
                <span className="material-symbols-outlined text-[26px] text-[#4d6700] shrink-0">
                  {pillar.icon}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#191c1b]">{pillar.title}</h3>
                  <p className="wq-body-sm text-[#44474a] mt-1">{pillar.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
