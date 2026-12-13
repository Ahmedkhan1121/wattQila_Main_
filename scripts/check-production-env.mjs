import { requireDatabaseUrl } from "./db/env.mjs";

const problems = [];
const authSecret = process.env.AUTH_SECRET || "";
if (authSecret.length < 32 || /replace-with|change-me|example/i.test(authSecret)) {
  problems.push("AUTH_SECRET must be a private random value of at least 32 characters.");
}

try {
  const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "");
  if (siteUrl.protocol !== "https:" || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash) {
    problems.push("NEXT_PUBLIC_SITE_URL must be the production HTTPS origin (for example https://shop.example.com).");
  }
} catch {
  problems.push("NEXT_PUBLIC_SITE_URL must be the production HTTPS origin used for reset links.");
}

try {
  const databaseUrl = new URL(requireDatabaseUrl());
  const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);
  if (localHosts.has(databaseUrl.hostname.toLowerCase()) || databaseUrl.hostname.endsWith(".local")) {
    problems.push("DATABASE_URL must point to the hosted production PostgreSQL service, not this computer.");
  }
  if (databaseUrl.username.toLowerCase() === "postgres") {
    problems.push("Use a dedicated least-privilege application DB role instead of the postgres superuser.");
  }
  const sslMode = databaseUrl.searchParams.get("sslmode")?.toLowerCase();
  if (!sslMode || !["require", "verify-ca", "verify-full"].includes(sslMode)) {
    problems.push("Hosted DATABASE_URL must require TLS with sslmode=require, verify-ca, or verify-full.");
  }
  if (databaseUrl.protocol !== "postgres:" && databaseUrl.protocol !== "postgresql:") {
    problems.push("DATABASE_URL must use the PostgreSQL protocol.");
  }
} catch (error) {
  problems.push(error instanceof Error ? error.message : "DATABASE_URL is invalid.");
}

const recipient = process.env.ORDER_NOTIFICATION_EMAIL || "";
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
  problems.push("ORDER_NOTIFICATION_EMAIL must be a valid business inbox.");
}
if (!process.env.SMTP_HOST) problems.push("SMTP_HOST is required for account and order emails.");
if (!Number.isInteger(Number(process.env.SMTP_PORT)) || Number(process.env.SMTP_PORT) < 1 || Number(process.env.SMTP_PORT) > 65535) {
  problems.push("SMTP_PORT must be a valid SMTP port (Gmail commonly uses 465).");
}
if (process.env.SMTP_SECURE && !["true", "false"].includes(process.env.SMTP_SECURE.toLowerCase())) {
  problems.push("SMTP_SECURE must be true or false.");
}
if (!process.env.SMTP_USER || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.SMTP_USER)) {
  problems.push("SMTP_USER must be the sending mailbox address.");
}
if (!process.env.SMTP_PASS) problems.push("SMTP_PASS is required (use a Gmail App Password, not the account password).");
if (!process.env.SMTP_FROM || !/^[^<>]+<[^<>\s@]+@[^<>\s@]+\.[^<>\s@]+>$/.test(process.env.SMTP_FROM)) {
  problems.push("SMTP_FROM must be a sender label and mailbox, for example WATTQILA <mailbox@example.com>.");
}

if (problems.length) {
  console.error("Production configuration is not ready:");
  for (const problem of problems) console.error(`- ${problem}`);
  process.exitCode = 1;
} else {
  console.log("Required production secrets and email settings are present. Values were not printed.");
}
