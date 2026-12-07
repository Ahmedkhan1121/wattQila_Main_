import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { getUserByEmail, registerUser } from "@/lib/storage";
import { hashPassword } from "@/lib/session";
import { User } from "@/types";
import { enforceRateLimit } from "@/lib/rateLimit";

export async function POST(request: Request) {
  const attempt = await enforceRateLimit("register", request.headers, 5, 60 * 60 * 1000);
  if (!attempt.allowed) {
    return NextResponse.json(
      { error: "Too many registration attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(attempt.retryAfterSeconds) } }
    );
  }
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_384) {
    return NextResponse.json({ error: "Request body is too large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > 16_384) {
      return NextResponse.json({ error: "Request body is too large" }, { status: 413 });
    }
    body = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!name || !email || !password) {
    return NextResponse.json({ error: "Missing required registration fields" }, { status: 400 });
  }
  if (name.length > 120 || email.length > 254 || phone.length > 40) {
    return NextResponse.json({ error: "One or more fields exceed the allowed length" }, { status: 400 });
  }
  if (password.length < 12 || password.length > 256) {
    return NextResponse.json({ error: "Password must be 12–256 characters" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "A valid email address is required" }, { status: 400 });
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

  return NextResponse.json({ success: true, user: created }, { status: 201 });
}
