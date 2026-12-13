import React from "react";
import Link from "next/link";
import { listProducts } from "@/lib/catalog";

// This page includes product data from PostgreSQL and must stay current after
// catalogue changes made in the admin dashboard.
export const dynamic = "force-dynamic";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const card = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";

const featuredSlugs = [
  "ecoflow-river-3-max-plus",
  "ecoflow-delta-3-1800w",
  "ecoflow-delta-3-ultra",
];

export default async function AboutUsPage() {
  const products = await listProducts();
  const featured = featuredSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is (typeof products)[number] => Boolean(product));

  return (
    <main className="w-full bg-[#f9faf7] pb-24">
      {/* Breadcrumb */}
      <section className="w-full border-b border-[#c5c6ca]/20 bg-[#f3f4f1]/60">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile py-3 md:px-margin">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#6b6e70]">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[#191c1b]">
              <span className="material-symbols-outlined wq-compact text-[16px]">home</span>
              Home
            </Link>
            <span className="material-symbols-outlined wq-compact text-[14px]">chevron_right</span>
            <span className="font-semibold text-[#191c1b]">About Us</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section data-motion-reveal className="w-full bg-[#f9faf7]">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile py-space-xl md:px-margin">
          <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className={`${eyebrow} inline-flex items-center gap-2 rounded-full bg-[#edeeeb] px-3 py-1 text-[#4d6700]`}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
                About WATTQILA
              </span>
              <h1 className="mt-space-md text-[40px] font-bold leading-[48px] tracking-[-0.025em] text-[#000000] md:text-[64px] md:leading-[72px] md:tracking-[-0.03em]">
                Reliable Backup Power for Your Home and Work.
              </h1>
              <p className="mt-space-md max-w-2xl text-[15px] leading-6 text-[#44474a] md:text-[18px] md:leading-7">
                WATTQILA was born out of a single engineering commitment: to free homes, offices, and creators from noisy, smoke-spewing petrol generators with architectural clean energy storage engineered for high-demand environments.
              </p>
              <div className="mt-space-lg flex flex-wrap gap-space-sm">
                <Link
                  href="/power-stations"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#17191b] px-space-lg py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#b9f208] hover:text-[#151f00]"
                >
                  Explore Power Stations
                  <span className="material-symbols-outlined wq-compact text-[18px]">arrow_forward</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-lg py-2.5 text-[14px] font-semibold text-[#191c1b] transition-colors hover:bg-[#f3f4f1]"
                >
                  Talk to an Advisor
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className={`${card} relative overflow-hidden p-space-lg`}>
                <div className="mb-space-md flex items-center justify-between">
                  <span className={`${eyebrow} text-[#4d6700]`}>Power Architecture</span>
                  <span className="material-symbols-outlined rounded-full bg-[#b9f208]/25 p-2 text-[20px] text-[#4d6700]">
                    bolt
                  </span>
                </div>
                <p className="text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
                  Built for Reliable Everyday Power
                </p>
                <div className="mt-space-lg grid grid-cols-1 gap-space-sm sm:grid-cols-3">
                  {[
                    { icon: "volume_off", label: "Pure Sine", copy: "Safe for sensitive electronics" },
                    { icon: "battery_full", label: "3,500+ Cycles", copy: "Designed for daily use" },
                    { icon: "energy_savings_leaf", label: "Quiet & Clean", copy: "Zero petrol fumes or noise" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg bg-[#f3f4f1] p-space-sm">
                      <span className="material-symbols-outlined mb-2 text-[20px] text-[#4d6700]">
                        {item.icon}
                      </span>
                      <p className="text-[13px] font-semibold text-[#191c1b]">{item.label}</p>
                      <p className="mt-0.5 text-[11px] leading-4 text-[#6b6e70]">{item.copy}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose + comparison */}
      <section data-motion-reveal className="w-full bg-[#f3f4f1] py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className={`${eyebrow} text-[#4d6700]`}>Why Choose Battery Storage</span>
              <h2 className="mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]">
                Simple, Clean Power When the Grid Fails
              </h2>
              <p className="mt-space-md text-[15px] leading-6 text-[#44474a]">
                Backup power should not be noisy, complicated, or harmful to your health. Traditional fuel generators require continuous petrol trips, produce dangerous toxic fumes, and need regular mechanical maintenance.
              </p>
              <p className="mt-space-sm text-[15px] leading-6 text-[#44474a]">
                WATTQILA gives you silent, maintenance-free battery power that switches on in milliseconds when electricity cuts out. Keep your home running normally, preserve refrigerated food, and continue working without interruptions.
              </p>
              <div className="mt-space-lg grid grid-cols-2 gap-space-sm">
                {[
                  { value: "3,500+", label: "Charge Cycles" },
                  { value: "<10ms", label: "UPS Transfer" },
                ].map((stat) => (
                  <div key={stat.label} className="min-w-0 rounded-xl border border-[#c5c6ca]/30 bg-white p-space-md">
                    <p className="max-w-full whitespace-nowrap text-[clamp(1.25rem,7vw,2.25rem)] font-bold leading-tight tracking-[-0.04em] text-[#191c1b]">{stat.value}</p>
                    <p className={`${eyebrow} mt-1 text-[#4d6700]`}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className={`${card} h-full`}>
                <p className="text-[22px] font-semibold leading-[30px] text-[#191c1b]">
                  Old Generators vs. WATTQILA Battery Stations
                </p>
                <div className="mt-space-lg rounded-lg border border-[#c5c6ca]/30">
                  <p className="px-3 pt-3 text-xs text-[#6b6e70] sm:hidden">
                    Swipe horizontally to compare all three columns.
                  </p>
                  <div
                    role="region"
                    aria-label="Generator and WATTQILA comparison"
                    tabIndex={0}
                    className="overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4d6700]"
                  >
                    <div className="min-w-[560px] lg:min-w-0">
                      <div className="grid grid-cols-3 bg-[#edeeeb] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
                        <div className="p-space-sm">Factor</div>
                        <div className="p-space-sm">Petrol Generator</div>
                        <div className="bg-[#b9f208]/20 p-space-sm text-[#151f00]">WATTQILA</div>
                      </div>
                      {[
                        { icon: "volume_up", factor: "Sound", old: "Loud engine noise", now: "Whisper-quiet and silent" },
                        { icon: "local_gas_station", factor: "Fuel", old: "Needs petrol or diesel", now: "Recharges from wall or solar" },
                        { icon: "play_arrow", factor: "Starting", old: "Pull cord and delay", now: "Instant switchover" },
                        { icon: "home_health", factor: "Indoor Safety", old: "Fumes and carbon monoxide", now: "Safe to run indoors" },
                      ].map((row) => (
                        <div key={row.factor} className="grid grid-cols-3 border-t border-[#c5c6ca]/20 text-[13px]">
                          <div className="flex items-center gap-2 p-space-sm font-semibold text-[#191c1b]">
                            <span className="material-symbols-outlined wq-compact text-[18px] text-[#4d6700]">{row.icon}</span>
                            {row.factor}
                          </div>
                          <div className="p-space-sm text-[#93000a]">{row.old}</div>
                          <div className="bg-[#f3f4f1] p-space-sm font-semibold text-[#151f00]">{row.now}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section data-motion-reveal className="w-full bg-[#f9faf7] py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
            {[
              {
                icon: "target",
                eyebrow: "Our Goal",
                title: "Our Mission",
                copy: "To give households, studios, and businesses dependable backup power that is simple to understand, safe to run indoors, and built to last.",
                link: "Built to highest safety standards",
              },
              {
                icon: "visibility",
                eyebrow: "Looking Ahead",
                title: "Our Vision",
                copy: "A future where power cuts do not interrupt your daily routine. Clean, quiet energy stored and ready whenever you need it.",
                link: "Reliable daily independence",
              },
            ].map((item) => (
              <div key={item.title} className={card}>
                <span className="material-symbols-outlined text-[24px] text-[#4d6700]">{item.icon}</span>
                <p className={`${eyebrow} mt-space-md text-[#6b6e70]`}>{item.eyebrow}</p>
                <h3 className="mt-1 text-[28px] font-semibold leading-9 tracking-[-0.015em] text-[#191c1b]">{item.title}</h3>
                <p className="mt-space-sm text-[15px] leading-6 text-[#44474a]">{item.copy}</p>
                <p className="mt-space-md inline-flex items-center gap-1 text-[13px] font-semibold text-[#4d6700]">
                  {item.link}
                  <span className="material-symbols-outlined wq-compact text-[16px]">arrow_forward</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section data-motion-reveal className="w-full bg-[#f3f4f1] py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <span className={`${eyebrow} text-[#4d6700]`}>Real-World Applications</span>
          <h2 className="mt-space-xs max-w-3xl text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]">
            Designed for How You Actually Live and Work
          </h2>
          <p className="mt-space-sm max-w-2xl text-[15px] leading-6 text-[#44474a]">
            Practical battery solutions built for daily blackout protection, clean solar replenishment, and fieldwork.
          </p>
          <div data-motion-stagger className="mt-space-xl grid grid-cols-1 gap-space-md md:grid-cols-3">
            {[
              { icon: "home_work", title: "Domestic Power", tag: "Home Backup", copy: "Keep refrigerators, ceiling fans, Wi-Fi routers, and emergency lights running during load-shedding without interruptions." },
              { icon: "solar_power", title: "Solar Replenishment", tag: "Solar Charging", copy: "Recharge your power station using sunlight during extended daytime outages without reliance on the electrical grid." },
              { icon: "laptop_chromebook", title: "Remote Operation", tag: "Work and Travel", copy: "Keep laptops, monitors, cameras, and gear powered at remote work sites or on the road with high-wattage charging ports." },
            ].map((item) => (
              <article key={item.title} className={`${card} overflow-hidden`}>
                <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-[#edeeeb]">
                  <span className="material-symbols-outlined text-[56px] text-[#4d6700]">{item.icon}</span>
                </div>
                <div className="mt-space-md">
                  <p className={`${eyebrow} text-[#4d6700]`}>{item.tag}</p>
                  <h3 className="mt-1 text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">{item.title}</h3>
                  <p className="mt-space-sm text-[13px] leading-5 text-[#44474a]">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section data-motion-reveal className="w-full bg-[#f9faf7] py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <div className="text-center">
            <span className={`${eyebrow} text-[#4d6700]`}>What We Stand For</span>
            <h2 className="mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]">
              Our Core Values
            </h2>
            <p className="mx-auto mt-space-sm max-w-2xl text-[15px] leading-6 text-[#44474a]">
              The principles that guide how we engineer and support every WATTQILA power unit.
            </p>
          </div>
          <div data-motion-stagger className="mt-space-xl grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "shield", title: "Reliable Construction", copy: "Built strictly around long-life Grade-A LiFePO4 cells rated for over 3,500 daily charges before reaching 80% capacity." },
              { icon: "precision_manufacturing", title: "Sensible Engineering", copy: "Practical utility over gimmicks. High-surge inverters handle refrigerator compressor startup spikes with ease." },
              { icon: "support_agent", title: "Honest Sizing Advice", copy: "Accurate appliance calculations ensure you never overpay for unneeded capacity or choose an undersized station." },
              { icon: "fact_check", title: "Clear Specifications", copy: "Honest watt-hour capacities, transparent warranty terms, and local customer support across Pakistan." },
            ].map((value) => (
              <div key={value.title} className={card}>
                <span className="mb-space-md flex h-11 w-11 items-center justify-center rounded-lg bg-[#17191b] text-[#bcf511]">
                  <span className="material-symbols-outlined text-[22px]">{value.icon}</span>
                </span>
                <h3 className="text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">{value.title}</h3>
                <p className="mt-space-sm text-[13px] leading-5 text-[#44474a]">{value.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sizing guide */}
      <section data-motion-reveal className="w-full bg-[#e7e8e6] py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <div className="flex flex-col justify-between gap-space-md md:flex-row md:items-end">
            <div>
              <span className={`${eyebrow} text-[#4d6700]`}>Station Sizing Guide</span>
              <h2 className="mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]">
                How to Choose the Right Size
              </h2>
              <p className="mt-space-sm max-w-2xl text-[15px] leading-6 text-[#44474a]">
                Follow our simple 3-step guide to find the perfect backup power station for your appliances and daily blackout schedule.
              </p>
            </div>
            <Link
              href="/calculator"
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg bg-[#17191b] px-space-lg py-2.5 text-[14px] font-semibold text-white hover:bg-[#b9f208] hover:text-[#151f00]"
            >
              Find My Power Station
              <span className="material-symbols-outlined wq-compact text-[18px]">arrow_forward</span>
            </Link>
          </div>
          <div className="mt-space-xl grid grid-cols-1 gap-space-md md:grid-cols-3">
            {[
              { step: "01", title: "List Your Devices", copy: "Note the wattages on items you need to run simultaneously, then add their watts together." },
              { step: "02", title: "Count Your Outage Hours", copy: "Multiply total watts by expected outage hours to calculate your minimum watt-hour requirement." },
              { step: "03", title: "Pick Your Station", copy: "Select a power station with the capacity to match your needs with confidence and ease of use." },
            ].map((step) => (
              <div key={step.step} className="rounded-xl border border-[#c5c6ca]/30 bg-[#f9faf7] p-space-lg">
                <p className="text-[36px] font-bold leading-10 tracking-[-0.02em] text-[#4d6700]">{step.step}</p>
                <h3 className="mt-space-sm text-[22px] font-semibold leading-[30px] text-[#191c1b]">{step.title}</h3>
                <p className="mt-space-sm text-[13px] leading-5 text-[#44474a]">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware lineup */}
      <section data-motion-reveal className="w-full bg-[#f9faf7] py-space-xl">
        <div className="mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin">
          <div className="flex flex-col justify-between gap-space-md md:flex-row md:items-end">
            <div>
              <span className={`${eyebrow} text-[#4d6700]`}>Hardware Portfolio</span>
              <h2 className="mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]">
                Explore the WATTQILA Lineup
              </h2>
            </div>
            <Link
              href="/power-stations"
              className="inline-flex min-h-11 items-center gap-2 self-start text-[14px] font-semibold text-[#4d6700] hover:underline"
            >
              Explore All Power Stations
              <span className="material-symbols-outlined wq-compact text-[18px]">arrow_forward</span>
            </Link>
          </div>
          <div data-motion-stagger className="mt-space-xl grid grid-cols-1 gap-space-md md:grid-cols-3">
            {featured.map((product, index) => (
              <article key={product.id} className={`${card} flex flex-col`}>
                <div className="mb-space-md flex items-center justify-between">
                  <span className={`${eyebrow} rounded-full bg-[#f3f4f1] px-2.5 py-1 text-[#6b6e70]`}>
                    {index === 0 ? "Compact" : index === 1 ? "Most Versatile" : "Flagship"}
                  </span>
                  <span className="text-[13px] font-semibold text-[#191c1b]">{product.formattedPrice}</span>
                </div>
                <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-[#f3f4f1] p-space-md">
                  <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                </div>
                <h3 className="mt-space-md text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
                  {product.name}
                </h3>
                <p className="mt-1 text-[13px] leading-5 text-[#44474a]">{product.tagline}</p>
                <dl className="mt-space-md grid grid-cols-2 gap-space-sm border-t border-[#c5c6ca]/30 pt-space-md text-[12px]">
                  <div>
                    <dt className="text-[#6b6e70]">Capacity</dt>
                    <dd className="font-semibold text-[#191c1b]">{product.capacityWh} Wh</dd>
                  </div>
                  <div>
                    <dt className="text-[#6b6e70]">AC Inverter</dt>
                    <dd className="font-semibold text-[#191c1b]">{product.acContinuousW}W Pure Sine</dd>
                  </div>
                </dl>
                <Link
                  href={`/power-stations/${product.slug}`}
                  className="mt-space-md inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#edeeeb] px-space-md py-2 text-[13px] font-semibold text-[#191c1b] hover:bg-[#b9f208] hover:text-[#151f00]"
                >
                  View Specifications
                  <span className="material-symbols-outlined wq-compact text-[16px]">arrow_forward</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section data-motion-reveal className="w-full bg-[#f9faf7] px-margin-mobile pb-space-xl md:px-margin">
        <div className="mx-auto w-full max-w-[1360px] rounded-xl bg-[#17191b] p-space-lg text-white shadow-xl md:p-12">
          <div className="flex flex-col items-start justify-between gap-space-lg md:flex-row md:items-center">
            <div>
              <span className={`${eyebrow} text-[#bcf511]`}>Customer Support</span>
              <h2 className="mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] md:text-[44px] md:leading-[52px]">
                Need Help Sizing Your Setup?
              </h2>
              <p className="mt-space-sm max-w-xl text-[15px] leading-6 text-[#d9dad7]">
                Talk to our team to find the exact power station for your household needs.
              </p>
            </div>
            <div className="flex flex-wrap gap-space-sm">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#b9f208] px-space-lg py-2.5 text-[14px] font-semibold text-[#151f00]"
              >
                <span className="material-symbols-outlined wq-compact text-[18px]">chat</span>
                Talk to an Advisor
              </Link>
              <Link
                href="/calculator"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 px-space-lg py-2.5 text-[14px] font-semibold text-white hover:bg-white/10"
              >
                <span className="material-symbols-outlined wq-compact text-[18px]">calculate</span>
                Calculate My Power
              </Link>
            </div>
          </div>
          <div className="mt-space-lg flex flex-wrap gap-x-space-lg gap-y-space-xs border-t border-white/10 pt-space-md text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d9dad7]">
            <span className="inline-flex items-center gap-1.5"><span className="material-symbols-outlined wq-compact text-[16px] text-[#bcf511]">verified</span> Official Warranty</span>
            <span className="inline-flex items-center gap-1.5"><span className="material-symbols-outlined wq-compact text-[16px] text-[#bcf511]">local_shipping</span> Doorstep Delivery Across Pakistan</span>
            <span className="inline-flex items-center gap-1.5"><span className="material-symbols-outlined wq-compact text-[16px] text-[#bcf511]">shield</span> Local Support</span>
          </div>
        </div>
      </section>
    </main>
  );
}
