"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { normalizeEmail, validateEmail, validateFullName, validateNewPassword, validatePhone } from "@/lib/accountValidation";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const nameError = validateFullName(formData.name);
    if (nameError) return setError(nameError);
    const emailError = validateEmail(formData.email);
    if (emailError) return setError(emailError);
    const phoneError = validatePhone(formData.phone);
    if (phoneError) return setError(phoneError);
    const passwordError = validateNewPassword(formData.password);
    if (passwordError) return setError(passwordError);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 12) {
      setError("Password must be at least 12 characters long");
      return;
    }

    if (!formData.acceptTerms) {
      setError("You must accept the WattQila hardware warranty and service terms.");
      return;
    }

    setLoading(true);

    try {
      const res = await register(
        formData.name,
        normalizeEmail(formData.email),
        formData.phone,
        formData.password,
        formData.confirmPassword,
        formData.acceptTerms,
      );

      if (!res.success) {
        setError(res.error || "Failed to create account");
        setLoading(false);
        return;
      }

      const next = new URLSearchParams(window.location.search).get("next");
      const safeNext = next?.startsWith("/") && !next.startsWith("//") ? next : null;
      const params = new URLSearchParams({ registered: "1", welcomeEmail: res.emailSent ? "sent" : "unavailable" });
      if (safeNext) params.set("next", safeNext);
      router.replace(`/account/login?${params.toString()}`);
    } catch {
      setError("An unexpected error occurred during account creation");
      setLoading(false);
    }
  };

  return (
    <>
      {/* Mobile-only compact portal header. */}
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
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#bcf511]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[#4d6700]/10 blur-3xl" />

        <div className="relative mx-auto w-full max-w-[540px] px-margin-mobile py-10 lg:px-0">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-[#c5c6ca]/50 bg-white p-2 shadow-sm">
              <img
                src="/images/brand/wattqila-logo-512.png"
                alt="WATTQILA"
                className="h-full w-full object-contain"
              />
              <span className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#b9f208] text-[#151f00] shadow-sm">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  bolt
                </span>
              </span>
            </div>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f3f4f1] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#4d6700]">
              <span className="h-2 w-2 rounded-full bg-[#b9f208]" />
              Grid-Ready Gateway
            </span>
          </div>

          <div className="rounded-xl border border-[#c5c6ca]/40 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.07)] sm:p-9">
            <div className="text-center">
              <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
                Create Your Account
              </h1>
              <p className="mt-2 text-[13px] leading-5 text-[#6b6e70]">
                Join WATTQILA and make your shopping experience easier.
              </p>
            </div>

            {error && (
              <div className="mt-6 flex items-center gap-2 rounded-lg bg-[#ffdad6] p-3 text-[13px] font-semibold text-[#93000a]">
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                  <label htmlFor="register-name" className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">
                  Full Name <span className="text-[#4d6700]">Required</span>
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-[#75777a]">person</span>
                  <input
                    type="text"
                    id="register-name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Tariq Mehmood"
                    className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] pl-11 pr-4 text-[15px] leading-6 text-[#191c1b] outline-none transition-colors placeholder:text-[#75777a]/70 focus:border-[#000000] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                  <label htmlFor="register-phone" className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">
                  Phone / WhatsApp Number <span className="text-[#93000a]">*</span>
                </label>
                <div className="relative flex">
                  <span className="inline-flex items-center gap-1 rounded-l-lg border border-r-0 border-[#c5c6ca] bg-[#f3f4f1] px-3 text-[13px] font-semibold text-[#191c1b]">
                    <span aria-hidden="true">🇵🇰</span> +92
                  </span>
                  <span className="material-symbols-outlined pointer-events-none absolute left-[calc(4.75rem)] top-1/2 -translate-y-1/2 text-[20px] text-[#75777a]">smartphone</span>
                  <input
                    type="tel"
                    id="register-phone"
                    name="phone"
                    maxLength={24}
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="300-1234567"
                    className="h-[50px] w-full rounded-r-lg border border-[#c5c6ca] bg-[#f9faf7] pl-11 pr-4 text-[15px] leading-6 text-[#191c1b] outline-none transition-colors placeholder:text-[#75777a]/70 focus:border-[#000000] focus:bg-white"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-[#6b6e70]">
                  Used to contact you about your orders. You can update it later in your profile.
                </p>
              </div>

              <div>
                  <label htmlFor="register-email" className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">
                  Email Address <span className="text-[#4d6700]">Required</span>
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-[#75777a]">mail</span>
                  <input
                    type="email"
                    id="register-email"
                    name="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tariq@example.com"
                    className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] pl-11 pr-4 text-[15px] leading-6 text-[#191c1b] outline-none transition-colors placeholder:text-[#75777a]/70 focus:border-[#000000] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                  <label htmlFor="register-password" className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">
                  Password <span className="text-[11px] font-normal uppercase tracking-[0.08em] text-[#6b6e70]">12+ characters · 3 character types</span>
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-[#75777a]">lock</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="register-password"
                    name="password"
                    required
                    minLength={12}
                    maxLength={128}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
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
                <p className="mt-1.5 text-[11px] leading-4 text-[#6b6e70]">At least 12 characters. Include any 3: lowercase, uppercase, number, or symbol.</p>
              </div>

              <div>
                  <label htmlFor="register-confirm-password" className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">
                  Confirm Password <span className="text-[11px] font-normal uppercase tracking-[0.08em] text-[#6b6e70]">Re-type</span>
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-[#75777a]">shield_locked</span>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="register-confirm-password"
                    name="confirmPassword"
                    required
                    minLength={12}
                    maxLength={128}
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] pl-11 pr-12 text-[15px] leading-6 text-[#191c1b] outline-none transition-colors placeholder:text-[#75777a]/70 focus:border-[#000000] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? "Hide confirmation" : "Show confirmation"}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[#75777a] transition-colors hover:text-[#191c1b]"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showConfirmPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  id="acceptTerms"
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 rounded accent-[#000000]"
                />
                <label htmlFor="acceptTerms" className="text-[13px] leading-5 text-[#6b6e70]">
                  I agree to WattQila&apos;s{" "}
                  <span className="font-semibold text-[#191c1b]">
                    Shipping &amp; Hardware warranty terms
                  </span>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[#bcf511] text-[14px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#b9f208] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 border-t border-[#c5c6ca]/40 pt-5 text-center text-[13px] text-[#6b6e70]">
              Already have an account?{" "}
              <Link
                href="/account/login"
                className="ml-1 font-bold text-[#191c1b] underline hover:text-[#4d6700]"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* Desktop perks strip */}
          <div className="mt-6 grid grid-cols-3 divide-x divide-[#c5c6ca]/40 rounded-xl border border-[#c5c6ca]/40 bg-white/70">
            {[
              { icon: "bolt", label: "Fast Checkout" },
              { icon: "verified_user", label: "Warranty Registration" },
              { icon: "local_shipping", label: "Real-Time Tracking" },
            ].map((perk) => (
              <div key={perk.label} className="flex flex-col items-center gap-1.5 px-2 py-4 text-center">
                <span className="material-symbols-outlined text-[20px] text-[#4d6700]">{perk.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">
                  {perk.label}
                </span>
              </div>
            ))}
          </div>

          {/* Mobile trust module */}
          <div className="mt-6 rounded-xl border border-[#c5c6ca]/40 bg-white p-5 lg:hidden">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">
              Official Resilience Shield
            </p>
            <div className="mt-3 space-y-3">
              <div className="flex items-start gap-3 rounded-lg bg-[#f9faf7] p-3">
                <span className="material-symbols-outlined text-[20px] text-[#4d6700]">verified</span>
                <p className="text-[12px] leading-5 text-[#44474a]">
                  Instant warranty activation with digital serial matching.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-lg bg-[#f9faf7] p-3">
                <span className="material-symbols-outlined text-[20px] text-[#4d6700]">local_shipping</span>
                <p className="text-[12px] leading-5 text-[#44474a]">
                  Live nationwide tracking from our Karachi dispatch hub.
                </p>
              </div>
            </div>
            <p className="mt-4 text-center text-[11px] text-[#6b6e70]">
              WATTQILA Ultra-Secure Grid Access Gateway
            </p>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-[#6b6e70]">
            <span className="material-symbols-outlined text-[15px] text-[#4d6700]">lock</span>
            256-Bit Encrypted High-Voltage Security Protocol
          </div>
        </div>
      </main>
    </>
  );
}
