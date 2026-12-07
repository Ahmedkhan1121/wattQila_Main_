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
if (process.env.ORDER_EMAIL_PROVIDER !== "resend") {
  problems.push("ORDER_EMAIL_PROVIDER=resend is required for pending-order email notifications.");
}
if (!process.env.RESEND_API_KEY) problems.push("RESEND_API_KEY is required for pending-order email notifications.");
if (!process.env.ORDER_EMAIL_FROM || !/^[^<>]+<[^<>\s@]+@[^<>\s@]+\.[^<>\s@]+>$/.test(process.env.ORDER_EMAIL_FROM)) {
  problems.push("ORDER_EMAIL_FROM must be a verified sender, for example WATTQILA <orders@your-domain.com>.");
}

if (problems.length) {
  console.error("Production configuration is not ready:");
  for (const problem of problems) console.error(`- ${problem}`);
  process.exitCode = 1;
} else {
  console.log("Required production secrets and email settings are present. Values were not printed.");
}
