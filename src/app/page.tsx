import React from "react";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import ProductCard from "@/components/ProductCard";
import { listProducts } from "@/lib/catalog";

// Products are managed at runtime in PostgreSQL, so the homepage must not
// serve the catalogue snapshot captured during the Vercel build.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Select top 3 flagship power stations for homepage spotlight
  const products = await listProducts();
  const pick = (id: string, index: number) =>
    products.find((p) => p.id === id) || products[index] || products[0];
  const featuredProducts = [pick("river-3", 0), pick("delta-3-1800w", 3), pick("delta-3-max", 5)].filter(
    (product): product is NonNullable<typeof product> => Boolean(product)
  );

  return (
    <main className="w-full bg-[#f9faf7]">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden py-[clamp(2.5rem,4vw,4rem)]">
        {/* Ambient Energy Glow Behind Product */}
        <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] bg-[#bcf511]/20 rounded-full blur-[140px] pointer-events-none -z-0" />
        <div data-motion-parallax className="absolute -top-24 left-10 w-[clamp(220px,28vw,360px)] h-[clamp(220px,28vw,360px)] bg-[#e2e3e0]/60 rounded-full blur-[100px] pointer-events-none -z-0" />

        <div className="max-w-[1440px] mx-auto wq-gutter relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-6">
              {/* Architecture Status Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white shadow-xs border border-[#c5c6ca]/30">
                <span className="w-2 h-2 rounded-full bg-[#bcf511] animate-pulse"></span>
                <span className="text-[11px] font-bold text-[#191c1b] uppercase tracking-wider">
                  Next-Gen Architecture • Engineered Resilience
                </span>
              </div>

              {/* Hero Headline */}
              <h1
                data-motion-hero-heading
                className="wq-display-hero text-[#191c1b] tracking-tight max-w-2xl"
              >
                Reliable Power.
                <br />
                Whenever You Need It.
              </h1>

              {/* Supporting Copy */}
              <p
                data-motion-hero-text
                className="wq-body-lg text-[#44474a] max-w-lg leading-relaxed"
              >
                Keep your lights, fans, fridge, and everyday devices running when
                the power goes out. Find the right power station for your home,
                work, or outdoor adventures.
              </p>

              {/* Telemetry Specs Badges */}
              <div
                data-motion-hero-cta
                className="flex flex-wrap items-center gap-2 pt-1"
              >
                <span className="inline-flex items-center px-3 py-1.5 wq-radius-md bg-[#edeeeb] text-xs font-bold text-[#191c1b] uppercase tracking-wide wq-compact">
                  <span className="material-symbols-outlined text-[16px] mr-1.5 text-[#4d6700]">
                    bolt
                  </span>
                  Power During Outages
                </span>
                <span className="inline-flex items-center px-3 py-1.5 wq-radius-md bg-[#edeeeb] text-xs font-bold text-[#191c1b] uppercase tracking-wide wq-compact">
                  <span className="material-symbols-outlined text-[16px] mr-1.5 text-[#4d6700]">
                    battery_charging_full
                  </span>
                  Long-Lasting Battery
                </span>
                <span className="inline-flex items-center px-3 py-1.5 wq-radius-md bg-[#edeeeb] text-xs font-bold text-[#191c1b] uppercase tracking-wide wq-compact">
                  <span className="material-symbols-outlined text-[16px] mr-1.5 text-[#4d6700]">
                    power
                  </span>
                  Power for Everyday Needs
                </span>
              </div>

              {/* Mobile carousel sits between the copy and the touch CTAs. */}
              <div className="w-full lg:hidden -mx-1">
                <HeroCarousel />
              </div>

              {/* Hero CTAs */}
              <div className="flex w-full flex-wrap items-center gap-3 pt-2 sm:gap-4">
                <Link
                  data-motion-hero-cta
                  data-motion-hover
                  href="/power-stations"
                  className="inline-flex w-full items-center justify-center px-7 py-3.5 wq-radius-lg bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] wq-label-md font-semibold tracking-wide shadow-[0_6px_24px_rgba(188,245,17,0.38)] transition-all transform hover:-translate-y-0.5 sm:w-auto"
                >
                  Explore Power Stations
                </Link>
                <Link
                  data-motion-hero-cta
                  data-motion-hover
                  href="/calculator"
                  className="inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 wq-radius-lg bg-white hover:bg-[#f3f4f1] text-[#191c1b] wq-label-md font-semibold transition-all shadow-xs border border-[#c5c6ca]/40 sm:w-auto"
                >
                  <span>Find My Power Station</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              </div>

              {/* Metric Proof Badges */}
              <div className="pt-4 flex flex-wrap items-center gap-6 text-[#44474a] text-xs font-bold">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4d6700] text-[20px]">
                    check_circle
                  </span>
                  <span>Reliable Backup Power</span>
                </div>
                <div className="hidden sm:block w-px h-6 bg-[#c5c6ca]" />
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4d6700] text-[20px]">
                    check_circle
                  </span>
                  <span>Easy to Use</span>
                </div>
                <div className="hidden sm:block w-px h-6 bg-[#c5c6ca]" />
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4d6700] text-[20px]">
                    check_circle
                  </span>
                  <span>Built for Everyday Life</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Showcase Carousel */}
            <div
              data-motion-hero-image
              className="relative hidden items-center justify-center lg:col-span-5 lg:flex"
            >
              <HeroCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITIONS SECTION */}
      <section className="w-full bg-white wq-section border-y border-[#c5c6ca]/20">
        <div className="max-w-[1440px] mx-auto wq-gutter">
          {/* Keeps the h3 cards in a valid heading hierarchy after the h1. */}
          <h2 className="sr-only">Why Choose WattQila</h2>
          <div data-motion-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[clamp(1rem,2.5vw,2rem)]">
            {/* Benefit 1 */}
            <div className="wq-card wq-card-hover shadow-xs p-6 bg-[#f3f4f1] border border-[#c5c6ca]/20">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 text-[#191c1b] shadow-xs border border-[#c5c6ca]/20">
                <span className="material-symbols-outlined text-[26px]">
                  travel_explore
                </span>
              </div>
              <span className="text-[10px] text-[#4d6700] uppercase font-bold tracking-wider">
                True Portability
              </span>
              <h3 className="text-fluid-h3 text-[#191c1b] mt-1 mb-2 font-bold">
                Portable Power
              </h3>
              <p className="text-sm text-[#44474a] leading-relaxed">
                Lightweight and ergonomic handles allow you to carry power freely
                from room to room or take on road trips.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="wq-card wq-card-hover shadow-xs p-6 bg-[#f3f4f1] border border-[#c5c6ca]/20">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 text-[#191c1b] shadow-xs border border-[#c5c6ca]/20">
                <span className="material-symbols-outlined text-[26px]">
                  home_repair_service
                </span>
              </div>
              <span className="text-[10px] text-[#4d6700] uppercase font-bold tracking-wider">
                Backup During Power Cuts
              </span>
              <h3 className="text-fluid-h3 text-[#191c1b] mt-1 mb-2 font-bold">
                Home Backup
              </h3>
              <p className="text-sm text-[#44474a] leading-relaxed">
                Keep your essential appliances, refrigerator, fans, and medical
                devices running seamlessly when the grid cuts out.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="wq-card wq-card-hover shadow-xs p-6 bg-[#f3f4f1] border border-[#c5c6ca]/20">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 text-[#191c1b] shadow-xs border border-[#c5c6ca]/20">
                <span className="material-symbols-outlined text-[26px]">
                  solar_power
                </span>
              </div>
              <span className="text-[10px] text-[#4d6700] uppercase font-bold tracking-wider">
                Rapid Photovoltaic
              </span>
              <h3 className="text-fluid-h3 text-[#191c1b] mt-1 mb-2 font-bold">
                Solar Charging
              </h3>
              <p className="text-sm text-[#44474a] leading-relaxed">
                Recharge your power station with high-efficiency MPPT solar panels,
                even on cloudy or hazy afternoons.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="wq-card wq-card-hover shadow-xs p-6 bg-[#f3f4f1] border border-[#c5c6ca]/20">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 text-[#191c1b] shadow-xs border border-[#c5c6ca]/20">
                <span className="material-symbols-outlined text-[26px]">
                  nest_multi_room
                </span>
              </div>
              <span className="text-[10px] text-[#4d6700] uppercase font-bold tracking-wider">
                Zero Decibels
              </span>
              <h3 className="text-fluid-h3 text-[#191c1b] mt-1 mb-2 font-bold">
                Quiet and Convenient
              </h3>
              <p className="text-sm text-[#44474a] leading-relaxed">
                Enjoy silent, fume-free indoor operation without fuel smell,
                maintenance hassles, or loud generator noise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED POWER STATIONS SECTION */}
      <section className="w-full wq-section-lg">
        <div className="max-w-[1440px] mx-auto wq-gutter">
          {/* Section Header */}
          <div data-motion-reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#bcf511]"></span>
                <span className="text-xs font-bold text-[#44474a] uppercase tracking-wider">
                  Our Power Stations
                </span>
              </div>
              <h2 className="wq-headline-lg text-[#191c1b]">
                Power for Your Everyday Needs
              </h2>
              <p className="text-sm md:text-base text-[#44474a] mt-2 max-w-xl">
                From keeping fans and lights on during load-shedding to powering
                entire workstations and home appliances, find your ideal unit.
              </p>
            </div>

            <Link
              href="/power-stations"
              className="inline-flex items-center gap-2 text-sm text-[#191c1b] hover:text-[#4d6700] font-bold transition-colors"
            >
              <span>Compare Full Technical Specs</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </Link>
          </div>

          {/* 3 Premium Product Cards Grid */}
          <div data-motion-stagger className="grid grid-cols-1 md:grid-cols-3 gap-[clamp(1rem,2.5vw,2rem)] items-stretch">
            {featuredProducts.map((prod, index) => (
              <ProductCard
                key={prod.id}
                product={prod}
                variant="homepage"
                isHero={index === 1} // DELTA 3 Bestseller highlighted
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHOP BY USE CASE SECTION (STRICT STITCH MATCH) */}
      <section className="w-full bg-white pt-[clamp(3rem,4vw,4.5rem)] pb-[clamp(1.25rem,1.5vw,2rem)] border-y border-[#c5c6ca]/20">
        <div className="max-w-[1440px] mx-auto wq-gutter">
          <div data-motion-reveal className="text-center max-w-xl mx-auto mb-8 md:mb-10">
            <span className="text-xs font-bold text-[#4d6700] uppercase tracking-wider block">
              Engineered For Scenarios
            </span>
            <h2 className="wq-headline-lg text-[#191c1b] mt-1">
              Shop by Use Case
            </h2>
            <p className="text-sm md:text-base text-[#44474a] mt-2">
              Tailored power architectures configured for residential reliability,
              work uninterrupted, and off-grid exploration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[clamp(1rem,2vw,1.5rem)]">
            {/* Tile 1: Home Load-Shedding */}
            <div className="group relative min-h-[260px] md:min-h-0 md:aspect-[4/3] lg:aspect-[3/4] rounded-2xl overflow-hidden flex flex-col justify-end p-5 md:p-6 text-white transition-all duration-300 bg-[#17191b] shadow-md hover:shadow-xl">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    'url("/images/lifestyle/delta-3800-use-case-1.webp")',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17191b]/95 via-[#17191b]/45 to-transparent" />
              <div className="relative z-10">
                <span className="text-[10px] px-2.5 py-1 rounded bg-[#bcf511] text-[#151f00] font-bold uppercase mb-2 inline-block">
                  Urban Resilience
                </span>
                <h3 className="text-xl font-bold text-white">
                  Home Load-Shedding
                </h3>
                <p className="text-xs text-white/80 mt-1 mb-4 leading-relaxed">
                  Instant power transfer keeping routers, refrigeration, and fans
                  active without disruption.
                </p>
                <Link
                  href="/calculator"
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-[#bcf511] group-hover:gap-2 transition-all"
                >
                  <span>View Systems</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            {/* Tile 2: Work From Anywhere */}
            <div className="group relative min-h-[260px] md:min-h-0 md:aspect-[4/3] lg:aspect-[3/4] rounded-2xl overflow-hidden flex flex-col justify-end p-5 md:p-6 text-white transition-all duration-300 bg-[#17191b] shadow-md hover:shadow-xl">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    'url("/images/lifestyle/delta-3800-use-case-2.webp")',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17191b]/95 via-[#17191b]/45 to-transparent" />
              <div className="relative z-10">
                <span className="text-[10px] px-2.5 py-1 rounded bg-white text-[#191c1b] font-bold uppercase mb-2 inline-block">
                  Remote Continuity
                </span>
                <h3 className="text-xl font-bold text-white">
                  Work From Anywhere
                </h3>
                <p className="text-xs text-white/80 mt-1 mb-4 leading-relaxed">
                  Zero-glitch clean sine waves safeguarding delicate studio
                  electronics, MacBooks, and high-speed fiber links.
                </p>
                <Link
                  href="/power-stations"
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-[#bcf511] group-hover:gap-2 transition-all"
                >
                  <span>View Systems</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            {/* Tile 3: Outdoor Adventures */}
            <div className="group relative min-h-[260px] md:min-h-0 md:aspect-[4/3] lg:aspect-[3/4] rounded-2xl overflow-hidden flex flex-col justify-end p-5 md:p-6 text-white transition-all duration-300 bg-[#17191b] shadow-md hover:shadow-xl">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    'url("/images/lifestyle/delta-3800-use-case-3.webp")',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17191b]/95 via-[#17191b]/45 to-transparent" />
              <div className="relative z-10">
                <span className="text-[10px] px-2.5 py-1 rounded bg-white text-[#191c1b] font-bold uppercase mb-2 inline-block">
                  Off-Grid Freedom
                </span>
                <h3 className="text-xl font-bold text-white">
                  Outdoor Adventures
                </h3>
                <p className="text-xs text-white/80 mt-1 mb-4 leading-relaxed">
                  Ruggedized casing built to endure backcountry travel, overland
                  vehicles, and drone field recharging.
                </p>
                <Link
                  href="/power-stations"
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-[#bcf511] group-hover:gap-2 transition-all"
                >
                  <span>View Systems</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            {/* Tile 4: Solar Energy */}
            <div className="group relative min-h-[260px] md:min-h-0 md:aspect-[4/3] lg:aspect-[3/4] rounded-2xl overflow-hidden flex flex-col justify-end p-5 md:p-6 text-white transition-all duration-300 bg-[#17191b] shadow-md hover:shadow-xl">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    'url("/images/lifestyle/solar-use-case.webp")',
                  backgroundPosition: "50% 50%",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17191b]/95 via-[#17191b]/45 to-transparent" />
              <div className="relative z-10">
                <span className="text-[10px] px-2.5 py-1 rounded bg-[#bcf511] text-[#151f00] font-bold uppercase mb-2 inline-block">
                  100% Renewable
                </span>
                <h3 className="text-xl font-bold text-white">
                  Solar Energy
                </h3>
                <p className="text-xs text-white/80 mt-1 mb-4 leading-relaxed">
                  Maximize daily self-reliance with high-yield monocrystalline solar
                  harvesting and fast MPPT controllers.
                </p>
                <Link
                  href="/calculator"
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-[#bcf511] group-hover:gap-2 transition-all"
                >
                  <span>View Systems</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY WATTQILA */}
      <section className="w-full bg-[#f9faf7] pt-[clamp(1rem,1.5vw,1.5rem)] pb-[clamp(4rem,4vw,6rem)]">
        <div className="max-w-[1440px] mx-auto wq-gutter">
          <div data-motion-reveal className="p-space-lg md:p-space-xl rounded-3xl bg-[#f3f4f1]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(1.5rem,3vw,3rem)]">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 mb-space-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#bcf511]"></span>
                    <span className="wq-label-caps text-[#44474a] uppercase tracking-wider">
                      Engineering Integrity
                    </span>
                  </div>
                  <h2 className="wq-headline-lg text-[#191c1b]">
                    Why WATTQILA?
                  </h2>
                  <p className="wq-body-lg text-[#44474a] mt-space-sm mb-space-lg">
                    Generic battery boxes fail when regional power demands escalate.
                    Our lineup is selected for real domestic load stability with
                    verified LiFePO4 cells, pure sine output, and fast local support.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-[11px] font-bold text-[#191c1b] shadow-xs wq-compact">
                    <span className="material-symbols-outlined text-[16px] text-[#4d6700]">
                      verified_user
                    </span>
                    Extended Hardware Warranty
                  </span>
                  <span className="text-[11px] text-[#44474a] font-semibold">
                    Verified cell specifications &amp; local servicing.
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: "tune",
                    title: "Tailored Capacity Sizing",
                    meta: "Real-World Calibrated",
                    body: "Match capacity to your actual fans, lights, refrigerator, and workstation load.",
                  },
                  {
                    icon: "shield_with_heart",
                    title: "Premium LiFePO4 Chemistry",
                    meta: "Long Cycle Life",
                    body: "Stable, fire-safe cells rated for thousands of daily charge cycles.",
                  },
                  {
                    icon: "insights",
                    title: "Load-Shedding Practicality",
                    meta: "Zero Interruption",
                    body: "Fast sub-10ms UPS transfer keeps routers and computers online.",
                  },
                  {
                    icon: "headset_mic",
                    title: "Dedicated Local Support",
                    meta: "Regional Care",
                    body: "Insured nationwide delivery with local warranty and service assistance.",
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white p-5 border border-[#c5c6ca]/30 flex flex-col h-full"
                  >
                    <span className="material-symbols-outlined text-[28px] text-[#4d6700] mb-3">
                      {pillar.icon}
                    </span>
                    <h3 className="wq-headline-sm text-[#191c1b]">
                      {pillar.title}
                    </h3>
                    <p className="wq-body-sm text-[#44474a] mt-1 flex-1">
                      {pillar.body}
                    </p>
                    <span className="mt-4 pt-3 border-t border-[#c5c6ca]/20 wq-label-caps text-[#4d6700] font-bold">
                      {pillar.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="w-full bg-white wq-section-lg border-y border-[#c5c6ca]/20">
        <div className="max-w-[1440px] mx-auto wq-gutter">
          <div data-motion-reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="wq-label-caps text-[#4d6700] font-bold block">
              Clear Clarity
            </span>
            <h2 className="wq-headline-lg text-[#191c1b] mt-1">
              Frequently Asked Questions
            </h2>
            <p className="wq-body-md text-[#44474a] mt-2">
              Everything you need to know about sizing, charging, and operating
              your power station.
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-3">
            <details open className="group rounded-xl bg-[#f3f4f1]">
              <summary className="wq-headline-sm text-[#191c1b] cursor-pointer list-none p-space-lg flex items-center justify-between gap-4">
                How do I choose the right power station?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <div className="wq-body-md text-[#44474a] px-space-lg pb-space-lg">
                Multiply the wattage of appliances you plan to run simultaneously
                by the hours you need backup, then add a 20% safety margin. For
                example, 200W for 4 hours needs at least 800Wh + 20% = 960Wh; a
                DELTA 3 (1800W) with 1,024Wh would be the ideal configuration.
              </div>
            </details>
            <details className="group rounded-xl bg-[#f3f4f1]">
              <summary className="wq-headline-sm text-[#191c1b] cursor-pointer list-none p-space-lg flex items-center justify-between gap-4">
                How long can a power station run my appliances?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <div className="wq-body-md text-[#44474a] px-space-lg pb-space-lg">
                Runtime depends on capacity, appliance draw, and inverter
                efficiency. Each product page lists measured estimates for common
                appliances; our calculator applies a 1.2x buffer before matching
                a station.
              </div>
            </details>
            <details className="group rounded-xl bg-[#f3f4f1]">
              <summary className="wq-headline-sm text-[#191c1b] cursor-pointer list-none p-space-lg flex items-center justify-between gap-4">
                Can I charge a power station with solar panels?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <div className="wq-body-md text-[#44474a] px-space-lg pb-space-lg">
                Yes. Every station in the lineup lists its MPPT solar input and
                an estimated recharge window in the Recharge Times tab on the
                product page.
              </div>
            </details>
            <details className="group rounded-xl bg-[#f3f4f1]">
              <summary className="wq-headline-sm text-[#191c1b] cursor-pointer list-none p-space-lg flex items-center justify-between gap-4">
                Which appliances can a power station run?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <div className="wq-body-md text-[#44474a] px-space-lg pb-space-lg">
                Compare each appliance's continuous watts and startup surge with
                the station's AC output and surge rating. Use the calculator for
                a combined load check before ordering.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* 7. SIZING CALLOUT + ENGINEERING HIGHLIGHTS */}
      <section className="w-full bg-[#f9faf7] wq-section-lg">
        <div className="max-w-[1200px] mx-auto wq-gutter space-y-[clamp(1rem,2.5vw,2rem)]">
          <div data-motion-reveal className="p-[clamp(1.25rem,2.5vw,2rem)] rounded-3xl bg-[#f3f4f1] border border-[#c5c6ca]/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#17191b] text-[#bcf511] flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[28px]">
                  calculate
                </span>
              </div>
              <div>
                <h3 className="wq-headline-sm text-[#191c1b]">
                  Need an exact wattage &amp; runtime calculation?
                </h3>
                <p className="wq-body-sm text-[#44474a] mt-0.5">
                  Select your exact fans, lights, refrigerator, and devices on our
                  dedicated Power Sizing Calculator.
                </p>
              </div>
            </div>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#17191b] hover:bg-[#282c30] text-white font-bold text-xs uppercase tracking-wider shrink-0 transition-all shadow-md wq-compact"
            >
              <span>Launch Calculator</span>
              <span className="material-symbols-outlined text-[18px] text-[#bcf511]">
                arrow_forward
              </span>
            </Link>
          </div>

          <div data-motion-stagger className="grid grid-cols-1 lg:grid-cols-3 gap-[clamp(1rem,2.5vw,2rem)]">
            <div className="wq-card wq-card-hover shadow-xs p-8 bg-white border border-[#c5c6ca]/30 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#17191b] text-[#bcf511] flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-2xl">
                    battery_saver
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#191c1b] mb-2">
                  EV-Grade LiFePO4 Chemistry
                </h3>
                <p className="text-sm text-[#44474a] leading-relaxed">
                  3,000 to 4,000+ deep cycles before reaching 80% capacity. Engineered to
                  deliver 10+ years of daily use with superior thermal stability
                  and fire-safe construction.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#c5c6ca]/20 text-xs font-bold text-[#4d6700] uppercase">
                Zero Degradation Hazard
              </div>
            </div>

            <div className="wq-card wq-card-hover shadow-xs p-8 bg-white border border-[#c5c6ca]/30 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#17191b] text-[#bcf511] flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-2xl">
                    flash_on
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#191c1b] mb-2">
                  &lt;10ms Seamless UPS
                </h3>
                <p className="text-sm text-[#44474a] leading-relaxed">
                  When grid power disconnects, WATTQILA automatically takes over
                  in under 10 milliseconds. Your desktop PCs, Wi-Fi routers, and
                  servers never reboot.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#c5c6ca]/20 text-xs font-bold text-[#4d6700] uppercase">
                Zero Downtime Switchover
              </div>
            </div>

            <div className="wq-card wq-card-hover shadow-xs p-8 bg-white border border-[#c5c6ca]/30 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#17191b] text-[#bcf511] flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-2xl">
                    verified_user
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#191c1b] mb-2">
                  Official Manufacturer Warranty
                </h3>
                <p className="text-sm text-[#44474a] leading-relaxed">
                  Direct official manufacturer warranty service, genuine spare parts, and diagnostic support center based in Karachi with nationwide delivery coverage.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#c5c6ca]/20 text-xs font-bold text-[#4d6700] uppercase">
                Karachi Engineering Support
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="w-full bg-[#f9faf7] wq-section">
        <div className="max-w-[1440px] mx-auto wq-gutter">
          <div className="relative overflow-hidden rounded-3xl bg-[#17191b] text-white p-space-xl md:p-20 shadow-[0_24px_64px_rgba(0,0,0,0.18)]">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#bcf511]/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#bcf511]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
              <span className="wq-label-caps font-bold text-[#bcf511] mb-4">
                Uninterrupted Energy Awaits
              </span>
              <h2 className="wq-headline-lg text-white max-w-2xl leading-tight">
                Ready for More Reliable Power?
              </h2>
              <p className="text-[#a4a7aa] wq-body-lg mt-3 max-w-xl">
                Explore portable power solutions for your home and everyday life.
                Take control of your energy security today.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                <Link
                  href="/power-stations"
                  className="inline-flex items-center justify-center px-7 py-3.5 wq-radius-lg bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] wq-label-md font-semibold tracking-wide shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Shop Power Stations
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 wq-radius-lg bg-white/10 hover:bg-white/20 text-white wq-label-md font-semibold transition-colors"
                >
                  <span>Contact Our Team</span>
                  <span className="material-symbols-outlined text-[18px]">
                    chat
                  </span>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-[#c5c6ca]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#bcf511]">
                    verified_user
                  </span>
                  Comprehensive Hardware Warranty
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#bcf511]">
                    local_shipping
                  </span>
                  Nationwide Fast Dispatch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#bcf511]">
                    engineering
                  </span>
                  Engineering Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
