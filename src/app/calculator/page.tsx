import React from "react";
import Link from "next/link";
import ApplianceCalculator from "@/components/ApplianceCalculator";

export default function CalculatorPage() {
  return (
    <main className="w-full bg-[#f9faf7] pb-20">
      {/* Breadcrumb + grid status telemetry */}
      <section
        data-motion-reveal
        className="w-full border-b border-[#c5c6ca]/30 bg-[#f9faf7] py-3"
      >
        <div className="mx-auto flex max-w-[1360px] wq-gutter flex-wrap items-center justify-between gap-2 text-[13px] text-[#44474a]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link
              href="/"
              className="transition-colors hover:text-[#191c1b]"
            >
              Home
            </Link>
            <span className="text-[#75777a]">/</span>
            <span className="font-semibold text-[#191c1b]">Power Calculator</span>
          </nav>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#b9f208]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#191c1b]">
              K-Electric Schedule Aware · Grid Calibrated
            </span>
          </div>
        </div>
      </section>

      {/* Hero */}
      <section
        data-motion-reveal
        className="relative w-full overflow-hidden bg-[#f3f4f1]/80 py-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] wq-gutter">
          <div className="flex max-w-4xl flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-[#b9f208] px-3 py-1 text-[11px] font-bold uppercase leading-4 tracking-wider text-[#506b00]">
                Simple Sizing Tool · Karachi &amp; Pakistan Ready
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e7e8e6] px-3 py-1 text-[11px] leading-4 text-[#191c1b]">
                <span className="material-symbols-outlined text-[14px] text-[#4d6700]">
                  tune
                </span>
                Customized for Karachi load-shedding schedules
              </span>
            </div>

            <h1 className="text-[32px] font-semibold leading-10 tracking-tight text-[#191c1b] sm:text-[44px] sm:leading-[52px] lg:text-[56px] lg:leading-[64px]">
              Find the Right Power Station for Your Home
            </h1>
            <p className="wq-body-lg max-w-2xl text-[#44474a]">
              Not sure which power station you need? Select the appliances you
              want to run and tell us how many hours of backup you need.
              We&apos;ll help you find the right option.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-5">
              <a
                href="#calculator-area"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#b9f208] px-6 py-3 text-[14px] font-semibold text-[#506b00] shadow-sm transition-all hover:brightness-105 sm:w-auto"
              >
                <span className="material-symbols-outlined text-[20px]">
                  bolt
                </span>
                Calculate My Power Needs
              </a>
              <div className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#edeeeb] px-4 py-2.5 text-[13px] text-[#44474a] sm:justify-start">
                <span className="material-symbols-outlined text-[18px] text-[#4d6700]">
                  verified
                </span>
                Simple. Quick. No technical knowledge needed.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive calculator */}
      <section
        id="calculator-area"
        data-motion-reveal
        className="w-full scroll-mt-20 bg-[#f9faf7] py-10 lg:py-16"
      >
        <div className="mx-auto max-w-[1360px] wq-gutter">
          <ApplianceCalculator isStandalone={true} />
        </div>
      </section>

      {/* Final consultation CTA */}
      <section
        data-motion-reveal
        className="w-full bg-[#edeeeb] py-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] wq-gutter">
          <div className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-white p-6 shadow-lg lg:flex-row lg:p-16">
            <div className="flex max-w-2xl flex-col gap-4">
              <span className="wq-label-caps font-bold uppercase tracking-wider text-[#4d6700]">
                Direct Engineering Consultation
              </span>
              <h2 className="text-[28px] font-semibold leading-9 tracking-tight text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
                Still Not Sure Which One to Choose?
              </h2>
              <p className="wq-body-lg text-[#44474a]">
                Our team in Karachi can review your specific household
                appliances, measure actual voltage drops, and recommend the
                exact setup for your budget.
              </p>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b9f208] text-[#506b00]">
                    <span className="material-symbols-outlined text-[18px]">
                      verified_user
                    </span>
                  </span>
                  <span className="text-[13px] font-semibold text-[#191c1b]">
                    Official Pakistan Warranty
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b9f208] text-[#506b00]">
                    <span className="material-symbols-outlined text-[18px]">
                      local_shipping
                    </span>
                  </span>
                  <span className="text-[13px] font-semibold text-[#191c1b]">
                    Doorstep Delivery in Karachi &amp; Nationwide
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b9f208] text-[#506b00]">
                    <span className="material-symbols-outlined text-[18px]">
                      payments
                    </span>
                  </span>
                  <span className="text-[13px] font-semibold text-[#191c1b]">
                    Confirm your order on WhatsApp
                  </span>
                </div>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col items-center gap-3 sm:items-start lg:w-auto lg:items-end">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17191b] px-8 py-4 text-[14px] font-semibold text-white shadow-md transition-colors hover:bg-[#4d6700] sm:w-auto"
              >
                <span className="material-symbols-outlined text-[24px]">
                  chat
                </span>
                Talk to Our Team
              </Link>
              <span className="text-center text-[10px] font-semibold uppercase tracking-wider text-[#6b6e70] lg:text-right">
                Direct engineering guidance from our Karachi hub
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
