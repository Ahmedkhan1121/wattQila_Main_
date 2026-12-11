"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { APPLIANCES } from "@/data/appliances";
import {
  clearCalculatorResult,
  saveCalculatorResult,
} from "@/lib/calculatorResult";
import {
  PRODUCTS,
  VALID_EXPANSION_TIERS,
  expansionCapacity,
  expansionPrice,
} from "@/data/products";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";

type Appliance = (typeof APPLIANCES)[number];

const PRESETS: {
  id: string;
  label: string;
  icon: string;
  hours: number;
  counts: { [id: string]: number };
}[] = [
  {
    id: "studio",
    label: "Karachi Studio / Work Essentials",
    icon: "apartment",
    hours: 4,
    counts: {
      "ceiling-fan": 1,
      "led-bulb": 2,
      "wifi-router": 1,
      laptop: 1,
      "mobile-phone": 1,
    },
  },
  {
    id: "family",
    label: "Standard 2-Bed Family Backup",
    icon: "family_restroom",
    hours: 6,
    counts: {
      "ceiling-fan": 2,
      "led-bulb": 4,
      refrigerator: 1,
      "wifi-router": 1,
      "smart-tv": 1,
      "mobile-phone": 3,
    },
  },
  {
    id: "heavy",
    label: "Heavy Summer / AC Kit",
    icon: "ac_unit",
    hours: 4,
    counts: {
      "ceiling-fan": 3,
      refrigerator: 1,
      "air-conditioner": 1,
      "led-bulb": 4,
      "wifi-router": 1,
    },
  },
];

const DURATION_CHIPS = [
  { hours: 2, label: "2 Hours", note: "Short Cut" },
  { hours: 4, label: "4 Hours", note: "Standard Outage" },
  { hours: 6, label: "6 Hours", note: "Extended Slot" },
  { hours: 8, label: "8 Hours", note: "Night Backup" },
  { hours: 10, label: "10 Hours", note: "All-Day Shift" },
  { hours: 12, label: "12 Hours", note: "Severe Outage" },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "essential", label: "Essential" },
  { id: "cooling", label: "Cooling & Fans" },
  { id: "kitchen", label: "Kitchen & Heavy" },
];

interface Candidate {
  product: Product;
  tier: number;
  configuredWh: number;
  price: number;
  powerOk: boolean;
  surgeOk: boolean;
  energyOk: boolean;
}

function clampHours(value: number) {
  if (!Number.isFinite(value)) return 1;
  return Math.min(24, Math.max(1, Math.round(value)));
}

export default function ApplianceCalculator({
  isStandalone = false,
}: {
  isStandalone?: boolean;
}) {
  const { addToCart } = useCart();
  const { products } = useProducts(PRODUCTS);

  const [counts, setCounts] = useState<{ [id: string]: number }>(() =>
    Object.fromEntries(APPLIANCES.map((app) => [app.id, 0]))
  );
  const [unitWatts, setUnitWatts] = useState<{ [id: string]: number }>(() =>
    Object.fromEntries(APPLIANCES.map((app) => [app.id, app.watts]))
  );
  const [customWatts, setCustomWatts] = useState<{
    [id: string]: string | null;
  }>(() => Object.fromEntries(APPLIANCES.map((app) => [app.id, null])));
  const [durationHours, setDurationHours] = useState(4);
  const [activeFilter, setActiveFilter] = useState("all");

  const increment = (id: string) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const decrement = (id: string) => {
    setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) - 1) }));
  };

  const setVariant = (id: string, watts: number) => {
    setUnitWatts((prev) => ({ ...prev, [id]: watts }));
  };

  const handleRatingChange = (id: string, value: string) => {
    if (value === "custom") {
      setCustomWatts((prev) => ({ ...prev, [id]: "" }));
      setUnitWatts((prev) => ({ ...prev, [id]: 0 }));
      return;
    }
    setCustomWatts((prev) => ({ ...prev, [id]: null }));
    setVariant(id, Number(value));
  };

  const handleCustomWattChange = (id: string, raw: string) => {
    setCustomWatts((prev) => ({ ...prev, [id]: raw }));
    const parsed = Math.max(0, Number(raw) || 0);
    setUnitWatts((prev) => ({ ...prev, [id]: parsed }));
  };

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setCounts(
      Object.fromEntries(
        APPLIANCES.map((app) => [app.id, preset.counts[app.id] || 0])
      )
    );
    setDurationHours(preset.hours);
    setActiveFilter("all");
  };

  const visibleAppliances = useMemo(
    () =>
      activeFilter === "all"
        ? APPLIANCES
        : APPLIANCES.filter((app) => app.tags?.includes(activeFilter)),
    [activeFilter]
  );

  const {
    continuousWatts,
    surgeWatts,
    requiredWh,
    matchedProduct,
    matchedExpansionTier,
    configuredCapacityWh,
    expandableNote,
    recommendations,
    activeItems,
  } = useMemo(() => {
    let totalW = 0;
    APPLIANCES.forEach((app) => {
      totalW += (unitWatts[app.id] ?? app.watts) * (counts[app.id] || 0);
    });

    // Compressor loads need extra starting headroom.
    let surge = totalW;
    if ((counts["refrigerator"] || 0) > 0) {
      surge += 350 * counts["refrigerator"];
    }
    if ((counts["air-conditioner"] || 0) > 0) {
      surge += 900 * counts["air-conditioner"];
    }

    // Keep the verified 1.20x sizing buffer used by /api/calculate.
    const neededWh = Math.round(totalW * durationHours * 1.2);

    const candidates: Candidate[] = products.map((product) => {
      const tiers = product.expandable ? VALID_EXPANSION_TIERS : [0];
      const tier =
        tiers.find(
          (value) => product.capacityWh + expansionCapacity(value) >= neededWh
        ) ?? tiers[tiers.length - 1];
      const configuredWh = product.capacityWh + expansionCapacity(tier);
      return {
        product,
        tier,
        configuredWh,
        price: product.price + expansionPrice(tier),
        powerOk: product.acContinuousW >= totalW,
        surgeOk: product.surgeW >= surge,
        energyOk: configuredWh >= neededWh,
      };
    });

    const adequate = candidates
      .filter((c) => c.powerOk && c.surgeOk && c.energyOk)
      .sort(
        (a, b) => a.configuredWh - b.configuredWh || a.price - b.price
      );

    const selected =
      adequate[0] ||
      [...candidates].sort(
        (a, b) =>
          b.configuredWh - a.configuredWh ||
          b.product.acContinuousW - a.product.acContinuousW
      )[0];

    const alternatives = [...candidates]
      .sort(
        (a, b) => b.configuredWh - a.configuredWh || b.price - a.price
      )
      .filter((candidate) => candidate.product.id !== selected.product.id)
      .slice(0, 2);

    const notes: string[] = [];
    if (selected.tier > 0) {
      notes.push(
        `Expandable setup: +${selected.tier} Expansion Pack${
          selected.tier > 1 ? "s" : ""
        } (${selected.configuredWh.toLocaleString()} Wh total)`
      );
    }
    if (!selected.powerOk || !selected.surgeOk) {
      notes.push(
        "Load or starting surge exceeds a single station — multiple units may be required."
      );
    }
    if (!selected.energyOk) {
      notes.push(
        "Runtime exceeds the largest available configuration — add more storage."
      );
    }

    const selectedNames = APPLIANCES.flatMap((app) => {
      const count = counts[app.id] || 0;
      return count > 0 ? [`${count}x ${app.name}`] : [];
    });

    return {
      continuousWatts: totalW,
      surgeWatts: surge,
      requiredWh: neededWh,
      matchedProduct: selected.product,
      matchedExpansionTier: selected.tier,
      configuredCapacityWh: selected.configuredWh,
      expandableNote: notes.join(" "),
      recommendations: [selected, ...alternatives],
      activeItems: selectedNames,
    };
  }, [counts, unitWatts, durationHours, products]);

  // Carry the matched configuration to /power-stations so the customer sees
  // the same recommendation when they browse the full catalogue.
  useEffect(() => {
    if (continuousWatts <= 0) {
      clearCalculatorResult();
      return;
    }
    saveCalculatorResult({
      watts: continuousWatts,
      surgeWatts,
      requiredWh,
      hours: durationHours,
      productId: matchedProduct.id,
      expansionTier: matchedExpansionTier,
      configuredWh: configuredCapacityWh,
      price: matchedProduct.price + expansionPrice(matchedExpansionTier),
    });
  }, [
    continuousWatts,
    surgeWatts,
    requiredWh,
    durationHours,
    matchedProduct.id,
    matchedExpansionTier,
    configuredCapacityWh,
  ]);

  const activeApplianceCount = Object.values(counts).reduce(
    (sum, count) => sum + count,
    0
  );
  const efficiencyPercent = Math.min(
    100,
    Math.max(15, Math.round((requiredWh / 3000) * 100))
  );

  const renderStepper = (app: Appliance, compact: boolean) => {
    const count = counts[app.id] || 0;
    const size = compact ? "h-9 w-9" : "h-8 w-8 wq-compact";
    return (
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${app.name} quantity`}
          onClick={() => decrement(app.id)}
          className={`${size} flex items-center justify-center rounded-lg bg-[#edeeeb] text-[#191c1b] transition-colors hover:bg-[#e2e3e0] disabled:opacity-40 wq-compact`}
          disabled={count === 0}
        >
          <span className="material-symbols-outlined text-[16px]">remove</span>
        </button>
        <span
          aria-live="polite"
          className="w-7 text-center text-[18px] font-bold leading-none tabular-nums text-[#191c1b]"
        >
          {count}
        </span>
        <button
          type="button"
          aria-label={`Increase ${app.name} quantity`}
          onClick={() => increment(app.id)}
          className={`${size} flex items-center justify-center rounded-lg bg-[#17191b] text-white transition-colors hover:bg-[#4d6700] wq-compact`}
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
        </button>
      </div>
    );
  };

  return (
    <div
      className={`flex flex-col gap-12 lg:gap-16 ${
        isStandalone ? "pb-2" : ""
      }`}
    >
      {/* STEP 1 — Appliance selection */}
      <section
        id="step-appliances"
        data-motion-reveal
        className="flex scroll-mt-24 flex-col gap-5"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#17191b] text-[11px] font-bold text-white">
                01
              </span>
              <span className="wq-label-caps font-bold uppercase tracking-wider text-[#4d6700]">
                Step 1 of 3
              </span>
            </div>
            <h2 className="wq-headline-md text-[#191c1b]">
              What Do You Want to Keep Running?
            </h2>
            <p className="wq-body-md text-[#44474a]">
              Choose the appliances you use at home. You can select more than one.
            </p>
          </div>

          <div className="hidden flex-col gap-2 lg:flex">
            <span className="wq-label-caps uppercase tracking-wider text-[#6b6e70]">
              Quick Presets
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#e7e8e6] px-3 py-2 text-[13px] font-medium text-[#191c1b] transition-colors hover:bg-[#e2e3e0] wq-compact"
                >
                  <span className="material-symbols-outlined text-[16px] text-[#4d6700]">
                    {preset.icon}
                  </span>
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile-only category filters */}
        <div
          id="category-filter-bar"
          className="grid grid-cols-2 gap-2 lg:hidden"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`flex min-h-11 min-w-0 items-center justify-center rounded-full px-2 py-2 text-center text-[10px] font-semibold uppercase leading-tight tracking-wide transition-colors min-[360px]:px-3 min-[360px]:text-[11px] wq-compact ${
                activeFilter === filter.id
                  ? "bg-[#17191b] text-white"
                  : "bg-[#e7e8e6] text-[#44474a] hover:text-[#191c1b]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleAppliances.map((app) => {
            const count = counts[app.id] || 0;
            const watts = unitWatts[app.id] ?? app.watts;
            const customWatt = customWatts[app.id];
            const isCustom = customWatt !== null;
            const variantValue = isCustom ? "custom" : String(watts);
            const variants = app.variants ?? [
              { label: `Standard (${app.watts}W)`, watts: app.watts },
            ];

            return (
              <React.Fragment key={app.id}>
                {/* Mobile list card */}
                <div
                  className={`rounded-xl border bg-white p-4 shadow-sm transition-all lg:hidden ${
                    count > 0
                      ? "border-[#b9f208] ring-1 ring-[#b9f208]"
                      : "border-[#c5c6ca]/40"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-[7rem] max-w-full items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f3f4f1] text-[#191c1b]">
                        <span className="material-symbols-outlined text-[22px]">
                          {app.icon}
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block break-words text-[14px] font-medium leading-tight text-[#191c1b]">
                          {app.name}
                        </span>
                        <span className="block text-[13px] text-[#44474a]">
                          {watts}W each
                        </span>
                      </span>
                    </div>
                    {renderStepper(app, true)}
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    {variants.map((variant) => (
                      <button
                        key={`${app.id}-mobile-${variant.label}`}
                        type="button"
                        onClick={() =>
                          handleRatingChange(app.id, String(variant.watts))
                        }
                        className={`flex min-h-11 min-w-0 items-center justify-center rounded px-2 py-1.5 text-center text-[9px] font-semibold uppercase leading-tight tracking-wide transition-colors min-[360px]:text-[10px] wq-compact ${
                          !isCustom && watts === variant.watts
                            ? "bg-[#17191b] text-white"
                            : "bg-[#f3f4f1] text-[#44474a] hover:text-[#191c1b]"
                        }`}
                      >
                        {variant.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleRatingChange(app.id, "custom")}
                      className={`flex min-h-11 min-w-0 items-center justify-center rounded px-2 py-1.5 text-center text-[9px] font-semibold uppercase leading-tight tracking-wide transition-colors min-[360px]:text-[10px] wq-compact ${
                        isCustom
                          ? "bg-[#17191b] text-white"
                          : "bg-[#f3f4f1] text-[#44474a] hover:text-[#191c1b]"
                      }`}
                    >
                      Other (Custom W)
                    </button>
                  </div>
                  {isCustom && (
                    <div className="mt-2 flex items-center gap-1.5">
                      <input
                        aria-label={`${app.name} custom wattage`}
                        type="number"
                        min="0"
                        value={customWatt ?? ""}
                        placeholder="Enter W"
                        onChange={(event) =>
                          handleCustomWattChange(app.id, event.target.value)
                        }
                        className="w-full rounded bg-[#f9faf7] px-2.5 py-1.5 text-[13px] text-[#191c1b] outline-none ring-1 ring-[#c5c6ca]/50 focus:ring-[#4d6700]"
                      />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">
                        W
                      </span>
                    </div>
                  )}
                </div>

                {/* Desktop grid card */}
                <div
                  className={`hidden min-h-[230px] flex-col rounded-xl border bg-white p-4 shadow-sm transition-all lg:flex ${
                    count > 0
                      ? "border-[#191c1b] shadow-md"
                      : "border-[#c5c6ca]/40 hover:border-[#191c1b]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f3f4f1] text-[#191c1b]">
                        <span className="material-symbols-outlined text-[28px]">
                          {app.icon}
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[18px] font-semibold leading-6 text-[#191c1b]">
                          {app.name}
                        </span>
                        <span className="block text-[13px] text-[#44474a]">
                          {app.description}
                        </span>
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        count > 0
                          ? "bg-[#b9f208] text-[#506b00]"
                          : "bg-[#f3f4f1] text-[#44474a]"
                      }`}
                    >
                      {(count * watts).toLocaleString()} W
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-1">
                    <label
                      htmlFor={`type-${app.id}`}
                      className="text-[10px] font-semibold uppercase tracking-wider text-[#6b6e70]"
                    >
                      Type / Rating
                    </label>
                    <select
                      id={`type-${app.id}`}
                      value={variantValue}
                      onChange={(event) =>
                        handleRatingChange(app.id, event.target.value)
                      }
                      className="w-full rounded bg-[#f9faf7] px-2.5 py-1.5 text-[13px] text-[#191c1b] outline-none ring-1 ring-[#c5c6ca]/50 focus:ring-[#4d6700]"
                    >
                      {variants.map((variant) => (
                        <option key={variant.label} value={variant.watts}>
                          {variant.label}
                        </option>
                      ))}
                      <option value="custom">Other (Custom W)</option>
                    </select>
                    {isCustom && (
                      <div className="mt-1 flex items-center gap-1.5">
                        <input
                          aria-label={`${app.name} custom wattage`}
                          type="number"
                          min="0"
                          value={customWatt ?? ""}
                          placeholder="Enter W"
                          onChange={(event) =>
                            handleCustomWattChange(app.id, event.target.value)
                          }
                          className="w-full rounded bg-[#f9faf7] px-2.5 py-1.5 text-[13px] text-[#191c1b] outline-none ring-1 ring-[#c5c6ca]/50 focus:ring-[#4d6700]"
                        />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">
                          W
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-[#c5c6ca]/40 pt-3">
                    <span className="text-[13px] font-medium text-[#44474a]">
                      Quantity
                    </span>
                    {renderStepper(app, false)}
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>

        <p className="text-[12px] text-[#6b6e70] lg:text-right">
          {activeApplianceCount} appliance
          {activeApplianceCount === 1 ? "" : "s"} in this load profile
        </p>
      </section>

      {/* STEP 2 — Backup duration */}
      <section
        id="step-duration"
        data-motion-reveal
        className="flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#17191b] text-[11px] font-bold text-white">
              02
            </span>
            <span className="wq-label-caps font-bold uppercase tracking-wider text-[#4d6700]">
              Step 2 of 3
            </span>
          </div>
          <h2 className="wq-headline-md text-[#191c1b]">
            How Long Do You Need Backup?
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <p className="wq-body-md text-[#44474a]">
              Choose how many hours you want your appliances to keep running.
            </p>
            <span className="rounded bg-[#e7e8e6] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#44474a]">
              Matches K-Electric load-shedding slots
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-xl bg-white p-5 shadow-sm lg:p-6">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {DURATION_CHIPS.map((chip) => {
              const active = durationHours === chip.hours;
              return (
                <button
                  key={chip.hours}
                  type="button"
                  onClick={() => setDurationHours(chip.hours)}
                  className={`flex h-20 flex-col items-center justify-center gap-1 rounded-lg px-2 text-center transition-all ${
                    active
                      ? "bg-[#17191b] text-white shadow-sm"
                      : "bg-[#f3f4f1] text-[#191c1b] hover:bg-[#edeeeb]"
                  }`}
                >
                  <span className="text-[18px] font-semibold leading-6">
                    {chip.label}
                  </span>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider ${
                      active ? "text-[#bcf511]" : "text-[#6b6e70]"
                    }`}
                  >
                    {chip.note}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 rounded-lg bg-[#f3f4f1] p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-[#191c1b]">
                  Custom Duration Adjustment
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6b6e70]">
                  Range: 1 to 24 Hours
                </span>
              </div>
              <input
                aria-label="Custom backup duration"
                type="range"
                min="1"
                max="24"
                step="1"
                value={durationHours}
                onChange={(event) =>
                  setDurationHours(clampHours(Number(event.target.value)))
                }
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#e2e3e0] accent-[#4d6700]"
              />
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2">
              <input
                aria-label="Backup hours"
                type="number"
                min="1"
                max="24"
                value={durationHours}
                onChange={(event) =>
                  setDurationHours(clampHours(Number(event.target.value)))
                }
                className="w-12 border-0 bg-transparent text-center text-[22px] font-bold leading-none text-[#191c1b] outline-none"
              />
              <span className="text-[13px] font-medium text-[#44474a]">
                Hours
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 3 — Live sizing */}
      <section
        id="step-results"
        data-motion-reveal
        className="flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#b9f208] text-[11px] font-bold text-[#151f00]">
              03
            </span>
            <span className="wq-label-caps font-bold uppercase tracking-wider text-[#4d6700]">
              Step 3 of 3 · Live System Sizing
            </span>
          </div>
          <h2 className="wq-headline-md text-[#191c1b]">
            Here&apos;s What Your Home Needs
          </h2>
          <p className="wq-body-md text-[#44474a]">
            Summary calculations based on your selected appliance profile and
            desired runtime.
          </p>
        </div>

        <div className="rounded-xl bg-[#17191b] p-5 text-white shadow-xl lg:p-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 md:hidden">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-[#bcf511]">
                bolt
              </span>
              <span className="wq-label-caps font-semibold text-[#bcf511]">
                Live System Demand
              </span>
            </div>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
              Active Calibrated
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 py-5 md:grid-cols-2 lg:grid-cols-3 lg:py-0">
            <div className="flex flex-col gap-1">
              <span className="wq-label-caps uppercase tracking-wider text-[#c6c6c9]">
                Running Watts Needed
              </span>
              <div className="flex items-baseline gap-2">
                <span
                  aria-live="polite"
                  className="text-[36px] font-bold leading-tight tabular-nums lg:text-[48px]"
                >
                  {continuousWatts.toLocaleString()}
                </span>
                <span className="text-[22px] font-semibold text-[#a4d700]">
                  W
                </span>
              </div>
              <p className="text-[13px] leading-5 text-[#a4a7aa]">
                How much power your devices draw together in real time.
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="wq-label-caps uppercase tracking-wider text-[#c6c6c9]">
                Total Energy Required
              </span>
              <div className="flex items-baseline gap-2">
                <span
                  aria-live="polite"
                  className="text-[36px] font-bold leading-tight tabular-nums text-[#bcf511] lg:text-[48px]"
                >
                  {requiredWh.toLocaleString()}
                </span>
                <span className="text-[22px] font-semibold text-[#a4d700]">
                  Wh
                </span>
              </div>
              <p className="text-[13px] leading-5 text-[#a4a7aa]">
                {durationHours} hours backup with a 20% safety buffer.
              </p>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-1">
              <span className="wq-label-caps uppercase tracking-wider text-[#c6c6c9]">
                Load Summary
              </span>
              <div className="flex max-h-24 flex-wrap gap-1.5 overflow-y-auto">
                {activeItems.length === 0 ? (
                  <span className="rounded bg-white/10 px-2 py-1 text-[11px] text-[#c6c6c9]">
                    No appliances selected yet
                  </span>
                ) : (
                  activeItems.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-white/10 px-2 py-1 text-[11px] font-medium text-white"
                    >
                      {item}
                    </span>
                  ))
                )}
              </div>
              <span className="text-[11px] text-[#a4a7aa]">
                Peak surge {surgeWatts.toLocaleString()}W · {activeApplianceCount}{" "}
                appliances · 1.2x factor
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pt-2 md:hidden">
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#a4a7aa]">
              <span>WATTQILA Cell Efficiency</span>
              <span>{efficiencyPercent}% Net Delivered</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#bcf511] transition-all duration-500"
                style={{ width: `${efficiencyPercent}%` }}
              />
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4 text-[13px] leading-5 text-[#a4a7aa]">
            <span className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-[#bcf511]">
              info
            </span>
            <span>
              Backup time is an estimate based on average appliance consumption
              and standard 85% inverter efficiency. Actual runtime varies with
              compressor cycles, temperature, and device operating modes.
            </span>
          </div>
        </div>

        {/* Recommended configurations */}
        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[22px] font-semibold leading-7 text-[#191c1b]">
              Recommended WATTQILA Power Stations
            </h3>
            <span className="wq-label-caps uppercase tracking-wider text-[#6b6e70]">
              Verified Stock · Karachi Hub
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {recommendations.map((candidate) => {
              const isMatch = candidate.product.id === matchedProduct.id;
              const runtime =
                continuousWatts > 0
                  ? Math.floor(candidate.configuredWh / continuousWatts)
                  : null;

              return (
                <article
                  key={candidate.product.id}
                  className={`flex flex-col gap-4 rounded-xl border bg-white p-5 shadow-sm transition-all ${
                    isMatch
                      ? "border-[#b9f208] ring-1 ring-[#b9f208]"
                      : "border-[#c5c6ca]/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      {isMatch && (
                        <span className="mb-1 inline-flex rounded bg-[#b9f208] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#151f00]">
                          Best Match for Your Load
                        </span>
                      )}
                      <h4 className="text-[20px] font-semibold leading-7 text-[#191c1b]">
                        {candidate.product.name}
                      </h4>
                      <p className="wq-label-caps mt-0.5 font-bold uppercase tracking-wider text-[#4d6700]">
                        {candidate.product.series}
                      </p>
                    </div>
                    <span className="shrink-0 text-[17px] font-bold text-[#191c1b]">
                      PKR {candidate.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#f3f4f1] p-3 text-[13px]">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6b6e70]">
                        Battery Capacity
                      </span>
                      <span className="font-bold text-[#191c1b]">
                        {candidate.configuredWh.toLocaleString()} Wh
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6b6e70]">
                        Continuous AC
                      </span>
                      <span className="font-bold text-[#191c1b]">
                        {candidate.product.acContinuousW.toLocaleString()}W
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6b6e70]">
                        Surge Rating
                      </span>
                      <span className="font-bold text-[#191c1b]">
                        {candidate.product.surgeW.toLocaleString()}W Surge
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6b6e70]">
                        Local Status
                      </span>
                      <span className="font-semibold text-[#4d6700]">
                        In Stock in Pakistan
                      </span>
                    </div>
                  </div>

                  <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-lg bg-[#edeeeb] p-3">
                    <img
                      src={candidate.product.image}
                      alt={candidate.product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                    <span className="absolute bottom-2 left-2 rounded bg-[#17191b]/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                      {candidate.product.badge}
                    </span>
                  </div>

                  <p className="wq-body-sm text-[#44474a]">
                    {runtime !== null
                      ? `Runs your selected ${continuousWatts.toLocaleString()}W load for about ${runtime} hours with this configuration.`
                      : candidate.product.tagline}
                  </p>
                  {isMatch && expandableNote && (
                    <p className="text-[11px] font-semibold text-[#4d6700]">
                      {expandableNote}
                    </p>
                  )}

                  <div className="mt-auto flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(candidate.product, 1, candidate.tier)
                      }
                      className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg text-[12px] font-semibold uppercase tracking-wider transition-colors ${
                        isMatch
                          ? "bg-[#b9f208] text-[#151f00] hover:bg-[#bcf511]"
                          : "bg-[#17191b] text-white hover:bg-[#2f3133]"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        shopping_cart
                      </span>
                      Add to Cart
                    </button>
                    <Link
                      href={`/power-stations/${candidate.product.slug}`}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#c5c6ca]/60 text-[12px] font-semibold uppercase tracking-wider text-[#191c1b] transition-colors hover:bg-[#f3f4f1]"
                    >
                      View Product
                      <span className="material-symbols-outlined text-[18px]">
                        north_east
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="text-[11px] text-[#6b6e70]">
            Closest match: {matchedProduct.name} ·{" "}
            {configuredCapacityWh.toLocaleString()} Wh configured · PKR{" "}
            {(matchedProduct.price + expansionPrice(matchedExpansionTier)).toLocaleString()}
          </p>
        </div>
      </section>
    </div>
  );
}
