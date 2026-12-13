"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { normalizeEmail, validateEmail } from "@/lib/accountValidation";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("registered") === "1") {
      setNotice(params.get("welcomeEmail") === "sent"
        ? "Aapka WATTQILA account register ho gaya hai. Welcome email aapke inbox mein bhej di gayi hai; ab login karein."
        : "Aapka account register ho gaya hai. Email service abhi configure nahi, aap abhi login kar sakte hain.");
    } else if (params.get("passwordReset") === "1") {
      setNotice("Aapka password kamyabi se update ho gaya hai. Ab naye password se login karein.");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const emailError = validateEmail(email);
    if (emailError) return setError(emailError);
    if (!password || password.length > 256) return setError("Enter a valid password.");
    setLoading(true);

    try {
      const res = await login(normalizeEmail(email), password);
      if (!res.success) {
        setError(res.error || "Invalid email or password");
        setLoading(false);
        return;
      }

      const requested = new URLSearchParams(window.location.search).get("next");
      const safeNext =
        requested &&
        requested.startsWith("/") &&
        !requested.startsWith("//") &&
        (requested.startsWith("/admin")
          ? res.user?.role === "admin"
          : true)
          ? requested
          : null;

      if (safeNext) {
        router.push(safeNext);
      } else if (res.user?.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/account");
      }
    } catch {
      setError("An unexpected error occurred");
      setLoading(false);
    }
  };

  return (
    <>
      {/* Mobile-only compact portal header; sits above the shared 80px shell. */}
      <div className="fixed inset-x-0 top-0 z-[60] flex h-16 items-center justify-between border-b border-[#c5c6ca]/30 bg-[#f9faf7]/90 px-margin-mobile backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2">
          <Link href="/" aria-label="Back to home" className="flex h-11 w-11 items-center justify-center -ml-2 text-[#191c1b]">
            <span className="material-symbols-outlined text-[22px]">arrow_back</span>
          </Link>
          <img
            src="/images/brand/wattqila-logo-512.png"
            alt="WATTQILA"
            className="h-8 w-auto object-contain"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">
            WATTQILA
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edeeeb] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">
          <span className="material-symbols-outlined text-[14px]">lock</span>
          256-Bit SSL
        </span>
      </div>

      <main
        data-motion-reveal
        className="relative -mt-20 min-h-screen overflow-hidden bg-[#f9faf7] pt-16 lg:mt-0 lg:pt-0 lg:py-space-xl"
      >
        {/* Ambient glow */}
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#bcf511]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#4d6700]/10 blur-3xl" />

        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-[1040px] flex-col items-center px-margin-mobile py-10 lg:min-h-[calc(100vh-10rem)] lg:flex-row lg:px-0">
          <div className="grid w-full grid-cols-1 overflow-hidden rounded-xl border border-[#c5c6ca]/40 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.08)] lg:grid-cols-12">
            {/* Left telemetry panel */}
            <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#000000] p-10 text-white lg:col-span-5 lg:flex">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#bcf511]/15 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                    <img
                      src="/images/brand/wattqila-logo-512.png"
                      alt="WATTQILA"
                      className="h-7 w-7 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-base font-bold uppercase tracking-[0.08em]">WATTQILA</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#bcf511]">
                      Energy Infrastructure
                    </p>
                  </div>
                </div>

                <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#bcf511]/30 bg-[#bcf511]/10 px-3 py-1">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#bcf511]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#bcf511]">
                    Grid Synced
                  </span>
                </div>

                <p className="mt-6 text-[44px] font-semibold leading-[52px] tracking-[-0.02em]">
                  Station 01
                </p>
                <p className="text-[13px] leading-5 text-white/60">Master Battery</p>

                <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/50">
                        Capacity
                      </p>
                      <p className="mt-1 text-[36px] font-bold leading-10 tracking-tight text-[#bcf511]">
                        99.4%
                      </p>
                    </div>
                    <div className="flex h-16 items-end gap-1.5" aria-hidden="true">
                      {[60, 75, 90, 72, 100, 84, 96, 68].map((h, i) => (
                        <span
                          key={i}
                          className="w-2 rounded-sm bg-[#bcf511]"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.08em] text-white/60">Active Invert</p>
                      <p className="text-sm font-bold">2,400 W</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.08em] text-white/60">Solar Yield</p>
                      <p className="text-sm font-bold text-[#bcf511]">1,240 W</p>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-[13px] leading-5 text-white/60">
                  Monitor real-time micro-grid telemetrics, activate off-grid EPS load shedding, and manage your commercial warranty coverage across Pakistan.
                </p>
              </div>

              <div className="relative mt-10 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="inline-flex items-center gap-2 text-[11px] text-white/60">
                  <span className="material-symbols-outlined text-[16px] text-[#bcf511]">verified_user</span>
                  Tier 1 LiFePO4 Protocol v4.8.2
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-white/60">
                  Node 01
                </span>
              </div>
            </aside>

            {/* Form panel */}
            <section className="bg-white p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">
                  <span className="h-2 w-2 rounded-full bg-[#b9f208]" />
                  Authorized Portal
                </div>
                <h1 className="text-[28px] font-semibold leading-9 tracking-[-0.02em] text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
                  Welcome Back
                </h1>
                <p className="text-[13px] leading-5 text-[#6b6e70]">
                  Sign in to your WATTQILA account to manage your orders, registered hardware, and telemetry details.
                </p>
              </div>

              {error && (
                <div className="mt-6 flex items-center gap-2 rounded-lg bg-[#ffdad6] p-3 text-[13px] font-semibold text-[#93000a]">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  <span>{error}</span>
                </div>
              )}
            {notice && (
              <div role="status" className="mt-6 rounded-lg border border-[#b9f208]/50 bg-[#f7ffe6] p-3 text-[13px] leading-5 text-[#304000]">
                {notice}
              </div>
            )}

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                    <label htmlFor="login-email" className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-[#75777a]">
                      mail
                    </span>
                    <input
                      type="email"
                        id="login-email"
                      required
                        maxLength={254}
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] pl-11 pr-4 text-[15px] leading-6 text-[#191c1b] outline-none transition-colors placeholder:text-[#75777a]/70 focus:border-[#000000] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="login-password" className="text-[14px] font-medium text-[#191c1b]">Password</label>
                    <Link
                      href="/account/reset-password"
                      className="text-[13px] font-semibold text-[#4d6700] hover:underline"
                    >
                      Forgot Password?
                    </Link>
                  </div>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-[#75777a]">
                      lock
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                        id="login-password"
                      required
                        maxLength={256}
                        autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] pl-11 pr-12 text-[15px] leading-6 text-[#191c1b] outline-none transition-colors placeholder:text-[#75777a]/70 focus:border-[#000000] focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[#75777a] transition-colors hover:text-[#191c1b]"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#44474a]">
                  <input type="checkbox" className="h-4 w-4 accent-[#000000]" />
                  Remember Me
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[#bcf511] text-[14px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#b9f208] disabled:opacity-50 lg:bg-[#000000] lg:text-white lg:hover:bg-[#1a1c1e]"
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 border-t border-[#c5c6ca]/40 pt-5 text-center text-[13px] text-[#6b6e70]">
                Don&apos;t have an account yet?{" "}
                <Link
                  href="/account/register"
                  className="ml-1 font-bold text-[#191c1b] underline hover:text-[#4d6700]"
                >
                  Create Account
                </Link>
              </div>

              <div className="mt-6 flex flex-col items-center gap-y-2 border-t border-[#c5c6ca]/40 pt-5 text-center text-[11px] text-[#6b6e70] sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#4d6700]">encrypted</span>
                  256-Bit Encrypted Secure Connection
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#4d6700]">verified_user</span>
                  Official Pakistan Warranty Registration &amp; Order Tracking
                </span>
              </div>
            </section>
          </div>

          {/* Mobile trust module */}
          <div className="mt-6 w-full rounded-xl border border-[#c5c6ca]/40 bg-white p-5 lg:hidden">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">
              Trusted Grid Access
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-3 rounded-lg bg-[#f9faf7] px-3 py-2.5">
                <span className="material-symbols-outlined text-[20px] text-[#4d6700]">shield</span>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">Encrypted</p>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-[#f9faf7] px-3 py-2.5">
                <span className="material-symbols-outlined text-[20px] text-[#4d6700]">bolt</span>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">Zero Latency</p>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-[#f9faf7] px-3 py-2.5">
                <span className="material-symbols-outlined text-[20px] text-[#4d6700]">support_agent</span>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">24/7 Support</p>
              </div>
            </div>
            <p className="mt-4 text-center text-[11px] text-[#6b6e70]">
              WATTQILA Ultra-Secure Grid Access Gateway
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
