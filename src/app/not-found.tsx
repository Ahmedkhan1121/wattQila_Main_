import React from "react";
import Link from "next/link";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";

export default function NotFound() {
  return (
    <main className="w-full bg-[#f9faf7] px-margin-mobile py-space-xl md:px-margin">
      <div className="mx-auto w-full max-w-[1360px]">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#6b6e70]">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-[#191c1b]">
            <span className="material-symbols-outlined wq-compact text-[16px]">home</span>
            Home
          </Link>
          <span className="material-symbols-outlined wq-compact text-[14px]">chevron_right</span>
          <span className="font-semibold text-[#191c1b]">Page Not Found</span>
        </nav>

        <div data-motion-reveal className="mt-space-xl grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className={`${eyebrow} inline-flex items-center gap-2 rounded-full bg-[#edeeeb] px-3 py-1 text-[#4d6700]`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
              404 • Route Unavailable
            </span>
            <h1 className="mt-space-md text-[40px] font-bold leading-[48px] tracking-[-0.025em] text-[#000000] md:text-[64px] md:leading-[72px] md:tracking-[-0.03em]">
              Page Not Found.
            </h1>
            <p className="mt-space-md max-w-2xl text-[15px] leading-6 text-[#44474a] md:text-[18px] md:leading-7">
              The page you are looking for is not available. Check the address or use the links below to continue exploring WATTQILA power systems.
            </p>
            <div className="mt-space-lg flex flex-wrap gap-space-sm">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#17191b] px-space-lg py-2.5 text-[14px] font-semibold text-white hover:bg-[#b9f208] hover:text-[#151f00]"
              >
                <span className="material-symbols-outlined wq-compact text-[18px]">home</span>
                Back to Home
              </Link>
              <Link
                href="/power-stations"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-lg py-2.5 text-[14px] font-semibold text-[#191c1b] hover:bg-[#f3f4f1]"
              >
                Explore Power Stations
                <span className="material-symbols-outlined wq-compact text-[18px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm">
              <div className="flex aspect-square items-center justify-center rounded-lg bg-[#f3f4f1]">
                <span className="material-symbols-outlined text-[96px] text-[#4d6700]">travel_explore</span>
              </div>
              <p className={`${eyebrow} mt-space-md text-[#6b6e70]`}>Quick Links</p>
              <div className="mt-space-sm grid grid-cols-1 gap-space-sm sm:grid-cols-2">
                {[
                  { label: "Find Your Power Station", href: "/calculator", icon: "calculate" },
                  { label: "Contact Us", href: "/contact", icon: "support_agent" },
                  { label: "Power Stations", href: "/power-stations", icon: "power" },
                  { label: "My Orders", href: "/account/orders", icon: "inventory_2" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex min-h-14 items-center gap-2 rounded-lg border border-[#c5c6ca]/30 bg-[#f9faf7] px-space-sm py-space-xs text-[12px] font-semibold text-[#191c1b] hover:bg-[#f3f4f1]"
                  >
                    <span className="material-symbols-outlined wq-compact text-[18px] text-[#4d6700]">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section data-motion-reveal className="mt-space-xl rounded-xl bg-[#17191b] p-space-lg text-white shadow-xl md:p-12">
          <div className="flex flex-col items-start justify-between gap-space-lg md:flex-row md:items-center">
            <div>
              <span className={`${eyebrow} text-[#bcf511]`}>Need a Hand?</span>
              <h2 className="mt-space-xs text-[28px] font-semibold leading-9 tracking-[-0.015em] md:text-[44px] md:leading-[52px]">
                Talk to Our Team.
              </h2>
              <p className="mt-space-sm max-w-xl text-[15px] leading-6 text-[#d9dad7]">
                If you were looking for a specific page or product, our team can help you find it.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-[#b9f208] px-space-lg py-2.5 text-[14px] font-semibold text-[#151f00]"
            >
              <span className="material-symbols-outlined wq-compact text-[18px]">chat</span>
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
