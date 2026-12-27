"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

type NavItem = {
  label: string;
  mobileLabel?: string;
  icon: string;
  href?: string;
  badge?: string;
  badgeTone?: "lime" | "neutral" | "error";
};

const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Core",
    items: [
      { label: "Dashboard Overview", icon: "dashboard", href: "/admin/dashboard" },
    ],
  },
  {
    title: "Commerce",
    items: [
      { label: "Orders Management", icon: "receipt_long", href: "/admin/orders", badge: "Live", badgeTone: "lime" },
      { label: "Revenue Reports", icon: "bar_chart", href: "/admin/reports" },
      { label: "Returns & Warranty RMA", icon: "assignment_return" },
    ],
  },
  {
    title: "Catalog & Brand",
    items: [
      { label: "Products Master", icon: "power", href: "/admin/products" },
      { label: "Categories & Taxonomy", icon: "schema" },
      { label: "OEM Partnerships", icon: "handshake" },
      { label: "Discounts & Promos", icon: "sell" },
    ],
  },
  {
    title: "Relationships",
    items: [
      { label: "Inquiry Inbox", icon: "inbox", href: "/admin/inquiries" },
      { label: "Customers & VIPs", icon: "group", href: "/admin/customers" },
      { label: "Reviews & Moderation", icon: "rate_review" },
      { label: "Support Desk", icon: "support_agent", badgeTone: "neutral" },
    ],
  },
  {
    title: "Editorial",
    items: [
      { label: "Blog Library", icon: "article", href: "/admin/blogs" },
      { label: "Customer Reviews", icon: "rate_review", href: "/admin/reviews" },
    ],
  },
  {
    title: "Enterprise",
    items: [
      { label: "Staff & Roles", icon: "badge" },
      { label: "Storefront CMS", icon: "view_quilt" },
      { label: "Settings & Audit Logs", icon: "tune", href: "/admin/settings" },
    ],
  },
];

function Badge({ item }: { item: NavItem }) {
  if (!item.badge) return null;
  const tone =
    item.badgeTone === "lime"
      ? "bg-[#b9f208] text-[#151f00]"
      : item.badgeTone === "error"
      ? "bg-[#ffdad6] text-[#93000a]"
      : "bg-[#edeeeb] text-[#6b6e70]";
  return (
    <span className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${tone}`}>
      {item.badge ?? "—"}
    </span>
  );
}

function NavList({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-space-xs">
      {navGroups.map((group) => (
        <div key={group.title} className="mb-3">
          <p className="px-space-xs mb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
            {group.title}
          </p>
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = item.href ? pathname === item.href : false;
              const content = (
                <>
                  <span className={`material-symbols-outlined ${compact ? "text-[20px]" : "text-[18px]"}`}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                  <Badge item={item} />
                </>
              );
              const base = `flex items-center gap-2 rounded-lg px-space-xs py-2 text-[13px] font-medium transition-colors ${
                active ? "bg-[#edeeeb] text-[#151f00] font-bold" : "text-[#44474a]"
              }`;

              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`${base} hover:bg-[#f3f4f1] hover:text-[#151f00]`}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  aria-disabled="true"
                  title="Module not enabled in this build"
                  className={`${base} cursor-not-allowed opacity-60`}
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [signingOut, setSigningOut] = React.useState(false);
  const pageTitles: Record<string, string> = {
    "/admin/dashboard": "Dashboard",
    "/admin/orders": "Orders",
    "/admin/products": "Products",
    "/admin/inquiries": "Inquiries",
    "/admin/customers": "Customers",
    "/admin/reports": "Reports",
    "/admin/settings": "Settings",
    "/admin/blogs": "Blog Library",
    "/admin/blogs/new": "New Article",
    "/admin/reviews": "Customer Reviews",
  };
  const pageTitle = pageTitles[pathname] ?? "Dashboard";
  const displayName = user?.name || "Admin";

  const handleLogout = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await logout();
      router.replace("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <>
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-72 flex-col justify-between overflow-y-auto border-r border-[#c5c6ca]/30 bg-white shadow-[0_1px_8px_rgba(0,0,0,0.04)] lg:flex">
        <div>
          <div className="flex h-16 items-center justify-between bg-[#f3f4f1] px-space-md">
            <div className="flex items-center gap-space-xs">
              <img
                src="/images/brand/wattqila-logo-512.png"
                alt="WATTQILA Logo"
                className="h-8 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="text-[14px] font-bold uppercase leading-none tracking-[-0.01em] text-[#191c1b]">
                  WATTQILA
                </span>
                <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
                  Enterprise Ops
                </span>
              </div>
            </div>
            <span className="rounded-full bg-[#b9f208] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#151f00]">
              Admin
            </span>
          </div>
          <div className="px-space-xs py-space-sm">
            <NavList />
          </div>
        </div>
        <div className="border-t border-[#c5c6ca]/30 px-space-md py-space-sm">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#a4d700]" />
              Karachi Node Online
            </span>
            <span>v4.8</span>
          </div>
        </div>
      </aside>

      <header className="fixed left-72 right-0 top-0 z-40 hidden h-16 items-center justify-between border-b border-[#c5c6ca]/30 bg-[#f9faf7]/85 px-space-lg backdrop-blur-xl lg:flex">
        <div className="flex items-center gap-space-md">
          <div className="flex w-full max-w-sm items-center gap-2 rounded-lg bg-[#edeeeb] px-space-sm py-1.5 text-[#6b6e70]">
            <span className="material-symbols-outlined text-[18px]">search</span>
            <span className="flex-1 text-[13px]">Search telemetry, SKU, orders...</span>
            <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#6b6e70]">⌘K</kbd>
          </div>
          <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
            <span className="h-2 w-2 rounded-full bg-[#a4d700]" />
            Karachi Hub Sync: OK
          </span>
        </div>
        <div className="flex items-center gap-space-md">
          <span className="material-symbols-outlined wq-compact text-[20px] text-[#6b6e70]">notifications</span>
          <Link
            href="/"
            aria-label="Return to WATTQILA storefront"
            title="Return to storefront"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#c5c6ca]/50 bg-white text-[#191c1b] transition-colors hover:bg-[#f3f4f1]"
          >
            <span className="material-symbols-outlined text-[20px]">storefront</span>
          </Link>
          <div className="flex items-center gap-space-xs border-l border-[#c5c6ca]/40 pl-space-md">
            <span className="material-symbols-outlined h-8 w-8 rounded-full bg-[#17191b] text-center text-[18px] leading-8 text-white">
              person
            </span>
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold text-[#191c1b]">{displayName}</span>
              <span className="text-[11px] text-[#6b6e70]">Super Admin / Owner</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleLogout()}
            disabled={signingOut}
            aria-label="Sign out of admin"
            title="Sign out"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#c5c6ca]/50 px-3 text-xs font-semibold text-[#44474a] transition-colors hover:border-[#ba1a1a]/40 hover:bg-[#ffdad6]/50 hover:text-[#93000a] disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            Sign out
          </button>
        </div>
      </header>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#c5c6ca]/30 bg-[#f9faf7]/90 backdrop-blur-xl lg:hidden">
        <div className="flex h-16 items-center justify-between gap-space-sm px-margin-mobile">
          <div className="flex min-w-0 items-center gap-space-sm">
            <img
              src="/images/brand/wattqila-logo-512.png"
              alt="WATTQILA Logo"
              className="h-8 w-auto shrink-0 object-contain"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-space-xs">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#191c1b]">
                  WATTQILA
                </span>
                <span className="rounded-full bg-[#b9f208] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#151f00]">
                  Admin Hub
                </span>
              </div>
              <p className="truncate text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]">
                {pageTitle}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-[#6b6e70]">
            <Link
              href="/"
              aria-label="Return to WATTQILA storefront"
              title="Return to storefront"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#c5c6ca]/50 bg-white text-[#191c1b]"
            >
              <span className="material-symbols-outlined text-[20px]">storefront</span>
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              disabled={signingOut}
              aria-label="Sign out of admin"
              title="Sign out"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#c5c6ca]/50 bg-white text-[#93000a] disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#c5c6ca]/20 bg-[#f3f4f1] px-margin-mobile py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
            Karachi DC Online
          </span>
          <span>Hub Sync: OK</span>
        </div>
      </header>

      <div className="min-h-screen bg-[#f9faf7] pb-28 pt-24 lg:pb-16 lg:pl-72 lg:pt-20">
        <div className="mx-auto w-full max-w-[1440px] px-margin-mobile py-space-lg md:px-margin lg:py-space-xl">
          {children}
        </div>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-7 border-t border-[#c5c6ca]/30 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
        {([
          { label: "Dashboard", mobileLabel: "Home", icon: "dashboard", href: "/admin/dashboard" },
          { label: "Orders", icon: "local_shipping", href: "/admin/orders" },
          { label: "Inbox", icon: "inbox", href: "/admin/inquiries" },
          { label: "Products", icon: "inventory_2", href: "/admin/products" },
          { label: "Content", icon: "article", href: "/admin/blogs" },
          { label: "Customers", mobileLabel: "Clients", icon: "group", href: "/admin/customers" },
          { label: "Reports", icon: "bar_chart", href: "/admin/reports" },
        ] as NavItem[]).map((item) => {
          const active = item.href ? pathname === item.href : false;
          const inner = (
            <>
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span className="max-w-full truncate px-0.5 text-[9px] tracking-normal">
                {item.mobileLabel ?? item.label}
              </span>
              {item.badge && (
                <span className="absolute right-3 top-1 rounded-full bg-[#b9f208] px-1.5 text-[10px] font-bold text-[#151f00]">
                  {item.badge}
                </span>
              )}
            </>
          );
          const cls = `relative flex min-w-0 min-h-16 flex-col items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wider ${
            active ? "text-[#151f00]" : "text-[#6b6e70]"
          }`;
          return item.href ? (
            <Link key={item.label} href={item.href} aria-label={item.label} className={cls}>
              {inner}
            </Link>
          ) : (
            <div key={item.label} aria-disabled="true" className={`${cls} cursor-not-allowed opacity-60`}>
              {inner}
            </div>
          );
        })}
      </nav>
    </>
  );
}


