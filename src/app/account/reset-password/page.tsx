"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { normalizeEmail, validateEmail, validateNewPassword } from "@/lib/accountValidation";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setToken(new URLSearchParams(window.location.search).get("token") || "");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!token) {
      const emailError = validateEmail(email);
      if (emailError) return setError(emailError);
    } else {
      const passwordError = validateNewPassword(password);
      if (passwordError) return setError(passwordError);
      if (password !== confirmPassword) return setError("Passwords do not match.");
    }
    setBusy(true);
    try {
      if (token) {
        const response = await fetch("/api/account/reset-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, password, confirmPassword }) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not reset password.");
      } else {
        const response = await fetch("/api/account/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: normalizeEmail(email) }) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not submit your request.");
      }
      setSubmitted(true);
      if (token) window.setTimeout(() => router.replace("/account/login?passwordReset=1"), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* Mobile-only compact portal header. */}
      <div className="fixed inset-x-0 top-0 z-[60] flex h-16 items-center justify-between border-b border-[#c5c6ca]/30 bg-[#f9faf7]/90 px-margin-mobile backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2">
          <Link href="/account/login" aria-label="Back to sign in" className="flex h-11 w-11 items-center justify-center -ml-2 text-[#191c1b]">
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
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#bcf511]/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#4d6700]/10 blur-3xl" />

        <div className="relative mx-auto w-full max-w-[390px] px-margin-mobile py-10 lg:max-w-[520px] lg:px-0">
          <div className="overflow-hidden rounded-xl border border-[#c5c6ca]/40 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)]">
            {/* Accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-[#000000] via-[#4d6700] to-[#b9f208]" />

            <div className="p-6 sm:p-9">
              <div className="flex flex-col items-start gap-2 min-[360px]:flex-row min-[360px]:items-center min-[360px]:justify-between min-[360px]:gap-3">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/brand/wattqila-logo-512.png"
                    alt="WATTQILA"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4d6700]">
                    Energy Architecture
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f4f1] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#191c1b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b9f208]" />
                  Secured Node
                </span>
              </div>

              <div className="mt-8 flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f3f4f1] text-[#191c1b]">
                  <span className="material-symbols-outlined text-[26px]">key</span>
                </div>
                <h1 className="mt-5 text-[28px] font-semibold leading-9 tracking-[-0.02em] text-[#191c1b] lg:text-[44px] lg:leading-[52px]">
                  Reset Your Password
                </h1>
                <p className="mt-2 text-[13px] leading-5 text-[#6b6e70]">
                  {token ? "Create a new password for your account." : "Enter your account email and we’ll send a secure reset link."}
                </p>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#c5c6ca]/50 bg-[#f9faf7] p-3.5">
                <span className="material-symbols-outlined mt-0.5 text-[20px] text-[#4d6700]">shield</span>
                <p className="text-[12px] leading-5 text-[#44474a]">
                  {token ? "Choose a new password. Reset links expire after 30 minutes and can only be used once." : "We will send a single-use reset link if an account exists for this email."}
                </p>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-lg border border-[#c5c6ca]/50 bg-[#f3f4f1] p-6 text-center">
                  <span className="material-symbols-outlined text-[36px] text-[#6b6e70]">info</span>
                  <h2 className="mt-3 text-[14px] font-semibold text-[#191c1b]">
                    {token ? "Password Updated" : "Check Your Email"}
                  </h2>
                  <p className="mt-2 text-[12px] leading-5 text-[#6b6e70]">
                    {token ? "Your password was reset successfully. You can now sign in using the new password." : "If an account exists for that email, password reset instructions will be sent shortly."}
                  </p>
                  <div className="mt-5">
                    <Link
                      href="/account/login"
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#000000] px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1a1c1e]"
                    >
                      <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                      Back to Sign In
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {!token ? <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">
                      Registered Email Address
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-[#75777a]">alternate_email</span>
                      <input
                        type="email"
                        id="reset-email"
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
                  </div> : <>
                    <div>
                      <label htmlFor="new-password" className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">New password (12–128 characters)</label>
                      <input id="new-password" type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={password} onChange={(e) => setPassword(e.target.value)} className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] px-4 text-[15px] text-[#191c1b] outline-none focus:border-[#000000] focus:bg-white" />
                    </div>
                    <div>
                      <label htmlFor="confirm-password" className="mb-1.5 block text-[14px] font-medium text-[#191c1b]">Confirm new password</label>
                      <input id="confirm-password" type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="h-[50px] w-full rounded-lg border border-[#c5c6ca] bg-[#f9faf7] px-4 text-[15px] text-[#191c1b] outline-none focus:border-[#000000] focus:bg-white" />
                    </div>
                  </>}
                  {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

                  <button
                    type="submit"
                    disabled={busy}
                    className="flex h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[#bcf511] text-[14px] font-semibold uppercase tracking-[0.08em] text-[#151f00] transition-colors hover:bg-[#b9f208]"
                  >
                    <span>{busy ? "Please wait…" : token ? "Reset password" : "Send reset link"}</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </form>
              )}

              <div className="mt-6 border-t border-[#c5c6ca]/40 pt-5 text-center">
                <Link
                  href="/account/login"
                  className="inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold text-[#6b6e70] transition-colors hover:text-[#191c1b]"
                >
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                  Back to Sign In
                </Link>
              </div>
            </div>
          </div>

          {/* Status + support module */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-[#c5c6ca]/40 bg-white p-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Grid System Status</p>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] font-semibold text-[#191c1b]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#b9f208]" />
                Operational
              </p>
            </div>
            <Link href="/contact" className="rounded-lg border border-[#c5c6ca]/40 bg-white p-3 transition-colors hover:bg-[#f3f4f1]">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6b6e70]">Need Field Assistance?</p>
              <p className="mt-1 text-[13px] font-semibold text-[#191c1b]">
                <span className="material-symbols-outlined mr-1 align-[-3px] text-[16px] text-[#4d6700]">headset_mic</span>
                Contact Support
              </p>
            </Link>
          </div>

          <div className="mt-5 flex items-center justify-center gap-4 text-[11px] text-[#6b6e70]">
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[15px] text-[#4d6700]">verified_user</span>
              Encrypted Key
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[15px] text-[#4d6700]">bolt</span>
              Zero Grid Latency
            </span>
          </div>
        </div>
      </main>
    </>
  );
}
