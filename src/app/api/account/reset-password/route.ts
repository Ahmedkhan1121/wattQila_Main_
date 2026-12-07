import { NextResponse } from "next/server";
import { enforceRateLimit } from "@/lib/rateLimit";
import { hashPassword } from "@/lib/session";
import { resetPasswordWithToken } from "@/lib/storage";
import { readJsonObject } from "@/lib/requestBody";

export async function POST(request: Request) {
  const limit = await enforceRateLimit("password-reset-complete", request.headers, 10, 60 * 60 * 1000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  const parsed = await readJsonObject(request, 4 * 1024);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  const token = typeof parsed.body.token === "string" ? parsed.body.token : "";
  const password = typeof parsed.body.password === "string" ? parsed.body.password : "";
  if (!/^[A-Za-z0-9_-]{40,50}$/.test(token)) return NextResponse.json({ error: "This reset link is invalid or expired." }, { status: 400 });
  if (password.length < 12 || password.length > 256) return NextResponse.json({ error: "Password must be 12–256 characters." }, { status: 400 });

  const success = await resetPasswordWithToken(token, await hashPassword(password));
  if (!success) return NextResponse.json({ error: "This reset link is invalid or expired." }, { status: 400 });
  return NextResponse.json({ success: true });
}
