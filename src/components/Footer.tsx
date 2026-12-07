"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Evaluated once at module load so the value is stable during prerendering.
// Reading new Date() inside the render body fails the cacheComponents check.
const CURRENT_YEAR = new Date().getFullYear();

type SocialName = "tiktok" | "instagram" | "whatsapp" | "twitter";

const SOCIAL_LINKS: { name: SocialName; label: string; href: string }[] = [
  { name: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@wattqila" },
  {
    name: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/wattqila/",
  },
  {
    name: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/923138869009",
  },
  { name: "twitter", label: "Twitter / X", href: "https://x.com/wattqila" },
];

function SocialIcon({ name }: { name: SocialName }) {
  const shared = {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: "h-[18px] w-[18px]",
  };

  if (name === "instagram") {
    return (
      <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "tiktok") {
    return (
      <svg {...shared} fill="currentColor">
        <path d="M16.6 3c.35 2.25 1.55 3.5 3.65 3.75v2.4c-1.35.1-2.55-.3-3.65-1.1v5.95a5.55 5.55 0 1 1-5.55-5.55c.3 0 .6 0 .9.05v2.5a3.05 3.05 0 1 0 2.1 2.9V3h2.55Z" />
      </svg>
    );
  }

  if (name === "whatsapp") {
    return (
      <svg {...shared} fill="currentColor">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.55 3.7-8.25 8.26-8.25 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.55-3.7 8.24-8.24 8.24Z" />
        <path d="m16.8 15.6-1.18-.57c-.16-.08-.27-.12-.39.08-.11.2-.45.57-.55.69-.1.12-.2.13-.37.04-.16-.08-.7-.26-1.33-.82-.49-.44-.82-.98-.92-1.15-.1-.16-.01-.25.07-.33.08-.08.16-.2.24-.29.08-.1.1-.16.16-.27.05-.1.03-.2-.02-.29-.04-.08-.38-.92-.52-1.25-.14-.33-.28-.29-.39-.3h-.33c-.11 0-.29.04-.45.2-.15.17-.59.57-.59 1.39s.6 1.61.69 1.72c.08.1 1.18 1.8 2.87 2.53.4.17.71.27.96.35.4.13.76.11 1.05.07.32-.05.98-.4 1.12-.79.14-.39.14-.72.1-.79-.04-.07-.15-.11-.33-.2Z" />
      </svg>
    );
  }

  return (
    <svg {...shared} fill="currentColor">
      <path d="M22.16 5.7c.01.15.01.3.01.45 0 4.72-3.59 10.16-10.17 10.16a10.1 10.1 0 0 1-5.47-1.6c.14.02.28.03.42.03 3.33 0 6.4-2.27 7.23-5.3-.34.07-.69.1-1.05.1a3.72 3.72 0 0 1-3.48-2.58c.46.09.96.07 1.4-.03a3.72 3.72 0 0 1-2.98-3.65v-.05c.5.28 1.08.45 1.7.47a3.71 3.71 0 0 1 1.15-4.96 10.55 10.55 0 0 0 7.66 3.88 3.72 3.72 0 0 1-.08-.85 3.72 3.72 0 0 1 3.72-3.76c1.07 0 2.03.45 2.71 1.17a7.3 7.3 0 0 0 2.36-.9 3.71 3.71 0 0 1-1.63 2.05 7.38 7.38 0 0 0 2.15-.58 7.53 7.53 0 0 1-1.87 1.94Z" />
    </svg>
  );
}

function SocialLink({
  name,
  label,
  href,
}: {
  name: SocialName;
  label: string;
  href: string;
}) {
  const className =
    "group/social inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c5c6ca]/60 bg-white text-[#44474a] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#bcf511] hover:bg-[#bcf511] hover:text-[#151f00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d6700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f4f1]";
  const inner = (
    <>
      <SocialIcon name={name} />
      <span className="sr-only">{label}</span>
    </>
  );

  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className={className}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={label} title={label} className={className}>
      {inner}
    </Link>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const { isAdmin } = useAuth();
  const standaloneRoutes = [
    "/account/login",
    "/account/register",
    "/account/reset-password",
    "/account",
    "/account/orders",
    "/cart",
    "/checkout",
    "/order-success",
  ];

  if (standaloneRoutes.includes(pathname)) return null;

  return (
    <footer
      data-global-footer
      className="w-full bg-[#f3f4f1] text-[#191c1b] wq-section border-t border-[#c5c6ca]/30 mt-auto"
    >
      <div className="max-w-[1360px] mx-auto wq-gutter">
        <div data-motion-stagger className="grid grid-cols-2 md:grid-cols-6 gap-[clamp(1rem,2.5vw,2rem)] mb-12">
          {/* Brand Info */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl overflow-hidden bg-white flex items-center justify-center p-1 border border-[#c5c6ca]/30 shadow-xs">
                <img
                  alt="WATTQILA Logo"
                  className="h-full w-full object-contain"
                  src="/images/brand/wattqila-logo-512.png"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg tracking-tight font-extrabold uppercase text-[#191c1b] leading-none">
                  WATTQILA
                </span>
                <span className="text-[10px] tracking-widest text-[#4d6700] font-semibold uppercase mt-0.5">
                  Architectural Clean Power
                </span>
              </div>
            </div>

            <p className="text-sm text-[#44474a] max-w-sm mb-5 leading-relaxed">
              Engineered clean energy systems, automotive-grade LiFePO4 storage,
              and advanced off-grid resilience designed for Pakistani homes,
              businesses, and field operations.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#edeeeb] text-[11px] font-semibold tracking-wider text-[#191c1b] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#bcf511]"></span>
                GRID RESILIENT
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#edeeeb] text-[11px] font-semibold tracking-wider text-[#191c1b] uppercase">
                LOCAL HARDWARE WARRANTY
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#edeeeb] text-[11px] font-semibold tracking-wider text-[#191c1b] uppercase">
                LiFePO4 CERTIFIED
              </span>
            </div>

            <div className="mt-5">
              <p className="wq-label-caps text-[#6b6e70] font-bold mb-2">
                Follow WATTQILA
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <SocialLink key={social.name} {...social} />
                ))}
              </div>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <p className="text-xs font-bold text-[#191c1b] uppercase mb-4 tracking-wider">
              Power Stations
            </p>
            <ul className="space-y-1 text-sm text-[#44474a]">
              <li>
                <Link
                  href="/power-stations/ecoflow-delta-3-1800w"
                  className="hover:text-[#191c1b] transition-colors"
                >
                  Delta 3 (1800W)
                </Link>
              </li>
              <li>
                <Link
                  href="/power-stations/ecoflow-delta-3-ultra"
                  className="hover:text-[#191c1b] transition-colors"
                >
                  Ultra 2400 Home
                </Link>
              </li>
              <li>
                <Link
                  href="/power-stations/ecoflow-river-3-max-plus"
                  className="hover:text-[#191c1b] transition-colors"
                >
                  River 3 Max Plus
                </Link>
              </li>
              <li>
                <Link
                  href="/power-stations"
                  className="hover:text-[#191c1b] transition-colors font-semibold text-[#191c1b]"
                >
                  View All Models →
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div>
            <p className="text-xs font-bold text-[#191c1b] uppercase mb-4 tracking-wider">
              Sizing & Tools
            </p>
            <ul className="space-y-1 text-sm text-[#44474a]">
              <li>
                <Link
                  href="/calculator"
                  className="hover:text-[#191c1b] transition-colors"
                >
                  Load Sizing Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Portal */}
          <div>
            <p className="text-xs font-bold text-[#191c1b] uppercase mb-4 tracking-wider">
              Customer Account
            </p>
            <ul className="space-y-1 text-sm text-[#44474a]">
              <li>
                <Link
                  href="/account/login"
                  className="hover:text-[#191c1b] transition-colors"
                >
                  Customer Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/account/register"
                  className="hover:text-[#191c1b] transition-colors"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Operations & Enterprise */}
          <div>
            <p className="text-xs font-bold text-[#191c1b] uppercase mb-4 tracking-wider">
              Operations & Contact
            </p>
            <ul className="space-y-1 text-sm text-[#44474a]">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#191c1b] transition-colors"
                >
                  Karachi Service Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-[#191c1b] transition-colors"
                >
                  About WattQila
                </Link>
              </li>
              {isAdmin && (
                <li>
                  <Link
                    href="/admin/dashboard"
                    className="hover:text-[#191c1b] transition-colors text-xs font-mono text-[#6b6e70]"
                  >
                    Admin Operations Console
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#c5c6ca]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6b6e70]">
          <p>© {CURRENT_YEAR} WATTQILA Energy Systems (Pvt) Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-[#191c1b]">
              WhatsApp Consultation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
