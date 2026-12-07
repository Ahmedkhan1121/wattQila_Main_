import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Access Denied | WATTQILA",
  description: "Administrator access is required to view this page.",
};

export default function AccessDeniedPage() {
  return (
    <main
      data-motion-reveal
      className="flex min-h-[70vh] w-full items-center justify-center px-margin-mobile py-space-xl md:px-margin"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#c5c6ca]/40 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-[#c5c6ca]/30 bg-[#f3f4f1] px-space-lg py-space-md">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#17191b] text-white">
            <span className="material-symbols-outlined text-[20px]">lock</span>
          </span>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#4d6700]">
              Restricted Area
            </span>
            <span className="block text-[13px] font-semibold text-[#191c1b]">
              WATTQILA Enterprise Ops
            </span>
          </div>
          <span className="ml-auto rounded-full bg-[#bcf511] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#151f00]">
            403
          </span>
        </div>

        <div className="px-space-lg py-space-xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ffdad6] text-[#93000a]">
            <span className="material-symbols-outlined text-[28px]">no_account</span>
          </div>
          <h1 className="mt-space-md text-[26px] font-semibold leading-[34px] tracking-[-0.01em] text-[#191c1b]">
            Admin access required
          </h1>
          <p className="mx-auto mt-space-xs max-w-md text-[14px] leading-6 text-[#6b6e70]">
            This page is reserved for WATTQILA administrators. Sign in with an
            approved staff account, or return to the storefront if you landed
            here by mistake.
          </p>

          <div className="mt-space-lg flex flex-col justify-center gap-2 sm:flex-row">
            <Link
              href="/account/login"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#17191b] px-5 text-[12px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#282c30]"
            >
              <span className="material-symbols-outlined text-[18px]">login</span>
              Sign In as Admin
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#c5c6ca]/60 bg-white px-5 text-[12px] font-bold uppercase tracking-wider text-[#191c1b] transition-colors hover:bg-[#f3f4f1]"
            >
              <span className="material-symbols-outlined text-[18px]">storefront</span>
              Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
