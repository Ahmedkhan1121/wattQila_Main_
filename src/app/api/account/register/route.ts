import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { getUserByEmail, registerUser } from "@/lib/storage";
import { hashPassword } from "@/lib/session";
import { User } from "@/types";
import { enforceRateLimit } from "@/lib/rateLimit";
import { normalizeEmail, validateEmail, validateFullName, validateNewPassword, validatePhone } from "@/lib/accountValidation";
import { sendWelcomeEmail } from "@/lib/orderNotification";
import { readJsonObject } from "@/lib/requestBody";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const attempt = await enforceRateLimit("register", request.headers, 5, 60 * 60 * 1000);
  if (!attempt.allowed) {
    return NextResponse.json(
      { error: "Too many registration attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(attempt.retryAfterSeconds) } }
    );
  }
  const parsed = await readJsonObject(request, 16 * 1024);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  const name = typeof parsed.body.name === "string" ? parsed.body.name.trim().replace(/\s+/g, " ") : "";
  const emailInput = typeof parsed.body.email === "string" ? parsed.body.email : "";
  const email = normalizeEmail(emailInput);
  const phone = typeof parsed.body.phone === "string" ? parsed.body.phone.trim() : "";
  const confirmPassword = typeof parsed.body.confirmPassword === "string" ? parsed.body.confirmPassword : "";
  const password = typeof parsed.body.password === "string" ? parsed.body.password : "";
  if (parsed.body.acceptTerms !== true) return NextResponse.json({ error: "Please accept the WATTQILA terms to continue." }, { status: 400 });

  const nameError = validateFullName(name);
  if (nameError) return NextResponse.json({ error: nameError }, { status: 400 });
  const emailError = validateEmail(emailInput);
  if (emailError) return NextResponse.json({ error: emailError }, { status: 400 });
  const phoneError = validatePhone(phone);
  if (phoneError) return NextResponse.json({ error: phoneError }, { status: 400 });
  const passwordError = validateNewPassword(password);
  if (passwordError) return NextResponse.json({ error: passwordError }, { status: 400 });
  if (!confirmPassword || password !== confirmPassword) {
    return NextResponse.json({ error: "Password and confirmation must match." }, { status: 400 });
  }
  if (await getUserByEmail(email)) {
    return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
  }

  const user: User = {
    id: `usr_${randomUUID()}`,
    name,
    email,
    phone,
    role: "customer",
    createdAt: new Date().toISOString(),
  };
  const created = await registerUser(user, await hashPassword(password));
  if (!created) {
    return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
  }

  const emailStatus = await sendWelcomeEmail(created.email, created.name);
  if (emailStatus !== "sent") console.error("Registration completed, but welcome email delivery was unavailable or failed.");
  return NextResponse.json({ success: true, emailSent: emailStatus === "sent" }, { status: 201 });
}
