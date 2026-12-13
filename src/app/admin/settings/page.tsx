import React from "react";
import { SESSION_MAX_AGE } from "@/lib/session";
import { isPostgresConfigured, query } from "@/lib/postgres";
import { isSmtpConfigured } from "@/lib/mailer";

const eyebrow =
  "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const panel = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";

const sessionDays = Math.round(SESSION_MAX_AGE / (60 * 60 * 24));

export default async function AdminSettingsPage() {
  let persistenceStatus = "Not configured";
  let migrationStatus = "Unavailable";
  let persistenceTone: "active" | "pending" = "pending";

  if (isPostgresConfigured()) {
    try {
      const result = await query<{ name: string }>(
        "SELECT name FROM schema_migrations ORDER BY name"
      );
      const applied = new Set(result.rows.map((row) => row.name));
      const required = ["001_initial", "002_rate_limit_buckets"];
      const missing = required.filter((name) => !applied.has(name));
      persistenceStatus = "PostgreSQL connected";
      persistenceTone = "active";
      migrationStatus = missing.length
        ? `Pending: ${missing.join(", ")}`
        : `${required.length}/${required.length} applied`;
    } catch {
      persistenceStatus = "Connection error";
      migrationStatus = "Could not verify";
    }
  }

  const sections = [
    {
      icon: "lock",
      title: "Access control",
      note: "Enforced on the server before any admin page renders.",
      rows: [
        { label: "Admin role gate", value: "Enforced", tone: "active" },
        { label: "Session cookie", value: "httpOnly · SameSite=Lax", tone: "neutral" },
        { label: "Cookie identifier", value: "Auth.js managed", tone: "neutral" },
        { label: "Session lifetime", value: `${sessionDays} days`, tone: "neutral" },
      ],
    },
    {
      icon: "shield",
      title: "Storefront safety",
      note: "Read-only safeguards currently applied to customer-facing pages.",
      rows: [
        { label: "Encrypted Auth.js JWT", value: "Enabled", tone: "active" },
        { label: "Password hashing", value: "scrypt + salt", tone: "active" },
        { label: "Calculator handoff", value: "Client-side", tone: "pending" },
        { label: "Product catalogue", value: "Curated data", tone: "neutral" },
      ],
    },
    {
      icon: "database",
      title: "Data layer",
      note: "Production persistence and migration state, checked from PostgreSQL.",
      rows: [
        { label: "Persistence", value: persistenceStatus, tone: persistenceTone },
        { label: "Repository module", value: "src/lib/storage.ts", tone: "neutral" },
        { label: "Admin API protection", value: "401 / 403 responses", tone: "active" },
        { label: "Database migrations", value: migrationStatus, tone: migrationStatus.includes("applied") ? "active" : "pending" },
      ],
    },
    {
      icon: "mark_email_unread",
      title: "Account and order emails",
      note: "Registration confirmation, password reset, and pending-order alerts use Nodemailer over the configured SMTP account.",
      rows: [
        {
          label: "Notification recipient",
          value: process.env.ORDER_NOTIFICATION_EMAIL || "Not set",
          tone: "neutral",
        },
        {
          label: "SMTP delivery",
          value: isSmtpConfigured() ? "Configured" : "SMTP settings missing",
          tone: isSmtpConfigured() ? "active" : "pending",
        },
        { label: "Sender account", value: process.env.SMTP_USER || "Not set", tone: process.env.SMTP_USER ? "neutral" : "pending" },
        { label: "Email templates", value: "Welcome, reset, order alert", tone: "active" },
      ],
    },
  ];

  return (
    <main className="space-y-space-xl">
      <section data-motion-reveal>
        <span className={`${eyebrow} text-[#4d6700]`}>Enterprise</span>
        <h1 className="mt-space-xs text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-[#191c1b]">
          Settings &amp; Audit Logs
        </h1>
        <p className="mt-space-xs max-w-2xl text-[14px] leading-6 text-[#6b6e70]">
          Current security posture for the admin-only area. Values shown here
          are read from the active configuration and never include secrets.
        </p>
      </section>

      <section
        data-motion-reveal
        className="grid grid-cols-1 gap-space-md lg:grid-cols-3"
      >
        {sections.map((section) => (
          <div key={section.title} className={panel}>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#17191b] text-white">
              <span className="material-symbols-outlined text-[22px]">
                {section.icon}
              </span>
            </span>
            <h2 className="mt-space-sm text-[18px] font-semibold text-[#191c1b]">
              {section.title}
            </h2>
            <p className="mt-1 text-[12px] leading-5 text-[#6b6e70]">
              {section.note}
            </p>

            <div className="mt-space-md space-y-2 border-t border-[#c5c6ca]/30 pt-space-md">
              {section.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-space-sm text-[12px]"
                >
                  <span className="text-[#6b6e70]">{row.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-right text-[10px] font-bold uppercase tracking-wider ${
                      row.tone === "active"
                        ? "bg-[#bcf511]/30 text-[#151f00]"
                        : row.tone === "pending"
                          ? "bg-[#ffdad6] text-[#93000a]"
                          : "bg-[#edeeeb] text-[#44474a]"
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section data-motion-reveal className={panel}>
        <span className={`${eyebrow} text-[#4d6700]`}>Change Policy</span>
        <h2 className="mt-space-xs text-[20px] font-semibold text-[#191c1b]">
          Store settings are read-only here
        </h2>
        <p className="mt-space-xs max-w-2xl text-[13px] leading-6 text-[#6b6e70]">
          Product, order, and inquiry changes are managed in their dedicated
          admin screens. No editable store-wide settings are configured here.
        </p>
      </section>
    </main>
  );
}
