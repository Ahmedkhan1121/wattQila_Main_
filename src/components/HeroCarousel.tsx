"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";

interface SlideData {
  id: string;
  name: string;
  badge: string;
  spec: string;
  status: string;
  image: string;
  link: string;
}

// Product names, specs and links stay tied to the real catalog. The ordering
// mirrors the Stitch flagship/compact/mid/heavy hero rotation.
const DESKTOP_SLIDES: SlideData[] = [
  {
    id: "delta-3-ultra",
    name: "EcoFlow DELTA 3 Ultra",
    badge: "High Output Flagship",
    spec: "3,072Wh • 3,600W AC",
    status: "Expandable to 12.2kWh",
    image: "/images/products/delta-3-ultra/optimized/main.webp",
    link: "/power-stations/ecoflow-delta-3-ultra",
  },
  {
    id: "river-3",
    name: "EcoFlow RIVER 3 (300W)",
    badge: "Compact Travel Backup",
    spec: "245Wh • 300W AC",
    status: "Ultra-Light 3.55kg",
    image: "/images/products/river-3-300w/optimized/main.webp",
    link: "/power-stations/ecoflow-river-3-300w",
  },
  {
    id: "delta-3-1800w",
    name: "EcoFlow DELTA 3 (1800W)",
    badge: "Nationwide Bestseller",
    spec: "1,024Wh • 1,800W AC",
    status: "UPS <10ms Seamless",
    image: "/images/products/delta-3-1800w/optimized/main.webp",
    link: "/power-stations/ecoflow-delta-3-1800w",
  },
  {
    id: "delta-3-max",
    name: "EcoFlow DELTA 3 Max",
    badge: "Heavy-Duty Home Backup",
    spec: "2,048Wh • 2,400W AC",
    status: "Expandable to 10kWh",
    image: "/images/products/delta-3-max/optimized/main.webp",
    link: "/power-stations/ecoflow-delta-3-max",
  },
];

const MOBILE_SLIDES: SlideData[] = [
  {
    id: "m-delta-3-1800w",
    name: "DELTA 3 (1800W)",
    badge: "Power During Outages",
    spec: "1,024Wh • 1,800W AC",
    status: "UPS <10ms Seamless",
    image: "/images/products/delta-3-1800w/optimized/main.webp",
    link: "/power-stations/ecoflow-delta-3-1800w",
  },
  {
    id: "m-river-3",
    name: "RIVER 3 • 245Wh",
    badge: "Compact Travel Backup",
    spec: "245Wh • 300W AC",
    status: "Ultra-Light 3.55kg",
    image: "/images/products/river-3-300w/optimized/main.webp",
    link: "/power-stations/ecoflow-river-3-300w",
  },
  {
    id: "m-delta-3-ultra",
    name: "DELTA 3 Ultra • 3,072Wh",
    badge: "Heavy-Duty 3,600W AC",
    spec: "3,072Wh • 3,600W AC",
    status: "7,200W Peak Surge",
    image: "/images/products/delta-3-ultra/optimized/main.webp",
    link: "/power-stations/ecoflow-delta-3-ultra",
  },
];

function useCarouselTimer(length: number, paused: boolean, initialIndex: number) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % length);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused, length]);

  const prev = useCallback(() => {
    setIndex((current) => (current - 1 + length) % length);
  }, [length]);

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % length);
  }, [length]);

  return { index, setIndex, prev, next };
}

function Dots({
  count,
  active,
  onSelect,
}: {
  count: number;
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="absolute -bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/85 px-2 py-1.5 shadow-sm backdrop-blur-md">
      {Array.from({ length: count }).map((_, idx) => (
        <button
          key={idx}
          type="button"
          onClick={() => onSelect(idx)}
          aria-label={`Go to slide ${idx + 1}`}
          aria-current={idx === active ? "true" : undefined}
          className="wq-compact group flex h-7 w-7 items-center justify-center rounded-full transition-transform hover:scale-110"
        >
          <span
            className={`block rounded-full transition-all duration-300 ${
              idx === active
                ? "w-6 h-2 bg-[#17191b]"
                : "w-2 h-2 bg-[#c5c6ca] group-hover:bg-[#6b6e70]"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function Arrows({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous station"
        className="absolute left-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#191c1b] opacity-0 shadow-md transition-all hover:scale-105 hover:bg-white focus:opacity-100 group-hover:opacity-100"
      >
        <span className="material-symbols-outlined text-[20px]">chevron_left</span>
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next station"
        className="absolute right-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#191c1b] opacity-0 shadow-md transition-all hover:scale-105 hover:bg-white focus:opacity-100 group-hover:opacity-100"
      >
        <span className="material-symbols-outlined text-[20px]">chevron_right</span>
      </button>
    </>
  );
}

export default function HeroCarousel() {
  const [isHovered, setIsHovered] = useState(false);
  const desktop = useCarouselTimer(DESKTOP_SLIDES.length, isHovered, 0);
  const mobile = useCarouselTimer(MOBILE_SLIDES.length, isHovered, 0);

  const desktopCurrent = DESKTOP_SLIDES[desktop.index];
  const mobileCurrent = MOBILE_SLIDES[mobile.index];

  return (
    <div
      className="relative mx-auto w-full max-w-[520px] select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured power stations"
    >
      {/* Desktop: 4 real products, flagship active, hover arrows and pill dots. */}
      <div className="group hidden sm:block">
        <div className="relative flex aspect-square w-full items-center justify-center">
          <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-tr from-[#edeeeb] to-[#f3f4f1] shadow-[0_24px_60px_-15px_rgba(23,25,27,0.09)]" />
          <div className="absolute inset-x-10 bottom-8 h-10 rounded-full bg-[#edeeeb] blur-2xl" />

          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl">
            {DESKTOP_SLIDES.map((slide, idx) => {
              const isActive = idx === desktop.index;
              return (
                <Link
                  key={slide.id}
                  href={slide.link}
                  aria-hidden={!isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={`absolute inset-0 flex items-center justify-center p-8 transition-all duration-700 ease-out ${
                    isActive
                      ? "pointer-events-auto z-10 scale-100 opacity-100"
                      : "pointer-events-none z-0 scale-95 opacity-0"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.name}
                    className="h-[clamp(220px,28vw,340px)] w-full object-contain drop-shadow-[0_28px_32px_rgba(23,25,27,0.18)] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </Link>
              );
            })}
          </div>

          <div className="wq-glass absolute -bottom-2 -left-3 z-20 max-w-[min(240px,64vw)] rounded-2xl border border-[#c5c6ca]/30 bg-white/90 p-4 shadow-md">
            <span className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#4d6700]">
              <span className="material-symbols-outlined text-[16px]">electric_meter</span>
              {desktopCurrent.badge}
            </span>
            <div className="truncate text-sm font-bold text-[#191c1b]">{desktopCurrent.name}</div>
            <div className="mt-1 text-[11px] font-medium text-[#4d6700]">{desktopCurrent.spec}</div>
          </div>

          <div className="absolute -right-2 top-4 z-20 inline-flex items-center gap-1.5 rounded-lg bg-[#17191b] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-md">
            <span className="material-symbols-outlined text-[16px] text-[#bcf511]">bolt</span>
            {desktopCurrent.status}
          </div>

          <Arrows onPrev={desktop.prev} onNext={desktop.next} />
          <Dots count={DESKTOP_SLIDES.length} active={desktop.index} onSelect={desktop.setIndex} />
        </div>
      </div>

      {/* Mobile: compact 3-image carousel shown before the touch CTAs. */}
      <div className="group sm:hidden">
        <div className="relative w-full rounded-2xl bg-[#f3f4f1] p-3 shadow-sm">
          <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-black/5">
            {MOBILE_SLIDES.map((slide, idx) => {
              const isActive = idx === mobile.index;
              return (
                <Link
                  key={slide.id}
                  href={slide.link}
                  aria-hidden={!isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
                    isActive
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.name}
                    className="h-full w-full rounded-xl object-contain p-3"
                  />
                </Link>
              );
            })}

            <div className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#17191b]/85 px-3 py-1.5 text-white shadow-md backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#bcf511]" />
              <span className="font-semibold uppercase tracking-wide text-[11px]">
                {mobileCurrent.badge}
              </span>
            </div>
          </div>

          <Arrows onPrev={mobile.prev} onNext={mobile.next} />
          <Dots count={MOBILE_SLIDES.length} active={mobile.index} onSelect={mobile.setIndex} />
        </div>
      </div>
    </div>
  );
}
