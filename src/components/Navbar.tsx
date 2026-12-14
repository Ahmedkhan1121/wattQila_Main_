"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;

    // Keep same-page and cross-page hash links focused on their target.
    if (window.location.hash) return;

    // Wait for Next.js to finish committing the new route before overriding
    // its scroll restoration. The second frame keeps the old position from
    // being restored after our smooth scroll begins.
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [pathname]);

  // Focused flows use their own Stitch-style headers on mobile, and auth
  // screens are standalone in the design. Keep the storefront shell everywhere
  // else so navigation and cart access stay available.
  const authOnlyRoutes = [
    "/account/login",
    "/account/register",
    "/account/reset-password",
  ];
  const pageHeaderRoutes = [
    "/account",
    "/account/orders",
    "/cart",
    "/checkout",
    "/order-success",
  ];
  const isAuthOnly = authOnlyRoutes.includes(pathname);
  const hasPageHeader = pageHeaderRoutes.includes(pathname);

  const handleLogout = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await logout();
      setMobileMenuOpen(false);
      router.replace("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  if (isAuthOnly) return null;

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Power Stations", href: "/power-stations" },
    {
      label: "Find Your Power Station",
      href: "/calculator",
      isSpecial: true,
    },
    { label: "About Us", href: "/about-us" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      data-motion-nav
      className={`fixed top-0 left-0 right-0 z-50 wq-glass bg-[#f9faf7]/90 border-b border-[#17191b]/5 shadow-[0_1px_8px_rgba(0,0,0,0.03)] ${
        hasPageHeader ? "hidden lg:block" : ""
      }`}
    >
      <div className="h-20 max-w-[1360px] mx-auto wq-gutter flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3 group">
          <div className="h-11 w-11 rounded-xl overflow-hidden flex items-center justify-center bg-white p-1 shadow-sm transition-transform duration-300 group-hover:scale-105 border border-[#c5c6ca]/30">
            <img
              alt="WATTQILA Logo"
              className="h-full w-full object-contain"
              src="/images/brand/wattqila-logo-512.png"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl tracking-tight font-extrabold text-[#191c1b] uppercase leading-none font-sans">
              WATTQILA
            </span>
            <span className="hidden min-[420px]:block text-[10px] tracking-widest text-[#4d6700] font-semibold uppercase mt-0.5">
              POWER WITHOUT GUESSWORK
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            if (link.isSpecial) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#bcf511]/25 hover:bg-[#bcf511] text-[#151f00] text-sm font-semibold transition-all duration-200 border border-[#bcf511]/40"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4d6700] animate-pulse"></span>
                  <span>{link.label}</span>
                </Link>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "text-[#191c1b] font-bold bg-[#edeeeb]"
                    : "text-[#44474a] hover:text-[#191c1b] hover:bg-[#f3f4f1] font-medium"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Account, Cart Trigger & Shop Now */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          {/* User Account / Sign In */}
          {isAuthenticated && user ? (
            <>
              <Link
                href={user.role === "admin" ? "/admin/dashboard" : "/account"}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f3f4f1] hover:bg-[#e7e8e6] text-xs font-bold text-[#191c1b] transition-all"
                title="My Account"
              >
                <div className="w-6 h-6 rounded-full bg-[#17191b] text-white flex items-center justify-center text-[10px]">
                  {user.name ? user.name[0].toUpperCase() : "U"}
                </div>
                <span className="hidden md:inline max-w-[80px] truncate">
                  {user.name.split(" ")[0]}
                </span>
                {user.role === "admin" && (
                  <span className="hidden sm:inline text-[9px] bg-[#bcf511]/40 text-[#151f00] px-1.5 py-0.5 rounded font-extrabold uppercase">
                    Admin
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={() => void handleLogout()}
                disabled={signingOut}
                aria-label="Sign out"
                title="Sign out"
                className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#44474a] transition-colors hover:bg-[#ffdad6] hover:text-[#93000a] disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[20px]">logout</span>
              </button>
            </>
          ) : (
            <Link
              href="/account/login"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#44474a] hover:text-[#191c1b] px-3 py-2 rounded-lg hover:bg-[#f3f4f1] transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">
                account_circle
              </span>
              <span>Sign In</span>
            </Link>
          )}

          <Link
            href="/power-stations"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] text-xs font-bold tracking-wide transition-all shadow-[0_4px_16px_rgba(188,245,17,0.35)] hover:-translate-y-0.5"
          >
            Shop Now
          </Link>

          {/* Cart Trigger */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping Cart"
            className="relative w-11 h-11 rounded-full bg-[#1a1c1e] text-white flex items-center justify-center cursor-pointer shadow-sm transition-transform hover:scale-105 active:scale-95 shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">
              shopping_bag
            </span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 bg-[#bcf511] text-[#151f00] text-xs font-black rounded-full flex items-center justify-center shadow">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-11 h-11 rounded-lg bg-[#edeeeb] text-[#191c1b] flex items-center justify-center shrink-0"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="animate-menu-down lg:hidden bg-[#f9faf7] border-b border-[#c5c6ca]/30 px-6 py-5 shadow-lg space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center min-h-11 px-3 rounded-lg text-base transition-colors ${
                pathname === link.href
                  ? "text-[#191c1b] font-bold bg-[#edeeeb]"
                  : "text-[#44474a] font-medium hover:bg-[#f3f4f1]"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-3 mt-2 border-t border-[#c5c6ca]/20 space-y-2">
            {isAuthenticated ? (
              <>
                <Link
                  href={user?.role === "admin" ? "/admin/dashboard" : "/account"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center min-h-11 py-2.5 rounded-lg bg-[#f3f4f1] text-[#191c1b] font-bold text-sm"
                >
                  {user?.role === "admin" ? "Admin Console" : "My Account Dashboard"}
                </Link>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  disabled={signingOut}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-11 py-2.5 rounded-lg border border-[#c5c6ca]/50 text-[#93000a] font-bold text-sm disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[18px]">logout</span>
                  {signingOut ? "Signing out…" : "Sign Out"}
                </button>
              </>
            ) : (
              <Link
                href="/account/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center min-h-11 py-2.5 rounded-lg bg-[#f3f4f1] text-[#191c1b] font-bold text-sm"
              >
                Sign In / Register
              </Link>
            )}

            <Link
              href="/power-stations"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center min-h-11 py-3 rounded-lg bg-[#bcf511] text-[#151f00] font-bold text-sm shadow-md"
            >
              Explore Power Stations
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
