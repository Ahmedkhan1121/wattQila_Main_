import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import { Inquiry } from "@/types";
import { createInquiry } from "@/lib/storage";
import { enforceRateLimit } from "@/lib/rateLimit";
import { readJsonObject } from "@/lib/requestBody";

export async function POST(request: Request) {
  const attempt = await enforceRateLimit("contact", request.headers, 5, 10 * 60 * 1000);
  if (!attempt.allowed) {
    return NextResponse.json({ error: "Too many inquiry attempts. Please try again later." }, {
      status: 429, headers: { "Retry-After": String(attempt.retryAfterSeconds) },
    });
  }
  const parsed = await readJsonObject(request, 16 * 1024);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  const body = parsed.body;

  const text = (key: string) =>
    typeof body[key] === "string" ? (body[key] as string).trim() : "";
  const name = text("name");
  const email = text("email");
  const message = text("message");

  if (!name || !email || !message || name.length > 120 || email.length > 254 || message.length > 4000) {
    return NextResponse.json(
      { error: "Name, email, and inquiry message are required." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  const inquiry: Inquiry = {
    id: `TKT-${randomInt(10000, 100000)}`,
    name: name.slice(0, 120),
    email,
    phone: text("phone").slice(0, 40) || undefined,
    city: text("city").slice(0, 80) || undefined,
    inquiryType: text("inquiryType").slice(0, 80) || undefined,
    message: message.slice(0, 4000),
    createdAt: new Date().toISOString(),
    status: "New",
  };

  try {
    await createInquiry(inquiry);
  } catch (err) {
    console.error("Failed to persist inquiry:", err);
    return NextResponse.json(
      { error: "We could not save your inquiry. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    ticketId: inquiry.id,
    message: `Thank you ${name}. Your inquiry has been logged with reference ${inquiry.id} and our team will review it.`,
  });
}
