import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { enforceRateLimit } from "@/lib/rateLimit";
import { createPasswordResetToken, getUserByEmail } from "@/lib/storage";
import { sendPasswordResetEmail } from "@/lib/orderNotification";
import { readJsonObject } from "@/lib/requestBody";
import { normalizeEmail, validateEmail } from "@/lib/accountValidation";
import { isSmtpConfigured } from "@/lib/mailer";

export const runtime = "nodejs";

const genericResponse = () => NextResponse.json({ success: true, message: "If an account exists for that email, reset instructions will be sent." });

export async function POST(request: Request) {
  const limit = await enforceRateLimit("password-reset-request", request.headers, 5, 60 * 60 * 1000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  const parsed = await readJsonObject(request, 4 * 1024);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  const rawEmail = typeof parsed.body.email === "string" ? parsed.body.email : "";
  const email = normalizeEmail(rawEmail);
  if (validateEmail(rawEmail)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  if (!isSmtpConfigured()) {
    return NextResponse.json({ error: "Password reset email is not configured yet. Please contact WATTQILA support." }, { status: 503 });
  }

  try {
    const record = await getUserByEmail(email);
    if (!record) return genericResponse();
    const token = randomBytes(32).toString("base64url");
    const user = await createPasswordResetToken(email, token);
    if (user) {
      const result = await sendPasswordResetEmail(email, user.name, token);
      if (result !== "sent") console.error("Password reset email delivery is unavailable or failed.");
    }
  } catch {
    // Avoid account enumeration and avoid returning database/provider details.
    console.error("Password reset request could not be completed.");
  }
  return genericResponse();
}
