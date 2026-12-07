import { createHmac, timingSafeEqual } from "crypto";

/**
 * Signed, order-specific access token.
 *
 * Guest checkout has no user session, so the order creation response sets an
 * HttpOnly cookie that proves this browser placed the order. Customer and admin
 * sessions remain the primary authorization path; the token only covers guests.
 */

export const ORDER_TOKEN_TTL = 60 * 60 * 24 * 7; // 7 days

export function orderCookieName(orderId: string): string {
  return `wq_order_${orderId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

function sign(value: string): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET is missing or too short (min 32 chars).");
  }
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function createOrderToken(orderId: string): string {
  const payload = `${orderId}.${Math.floor(Date.now() / 1000)}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyOrderToken(token: string | undefined, orderId: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [id, issuedAt, signature] = parts;
  if (id !== orderId) return false;
  const issued = Number(issuedAt);
  if (!Number.isFinite(issued) || issued > Math.floor(Date.now() / 1000) + 60) return false;
  if (Math.floor(Date.now() / 1000) - issued > ORDER_TOKEN_TTL) return false;

  const expected = Buffer.from(sign(`${id}.${issuedAt}`));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export const orderCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: ORDER_TOKEN_TTL,
};
