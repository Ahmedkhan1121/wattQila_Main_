import { randomBytes, scrypt, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { User } from "@/types";

/** Password and profile utilities shared by registration and Auth.js. */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
const scryptAsync = promisify(scrypt);

/* ----------------------------- password hashing ---------------------------- */

/** scrypt with a random 16-byte salt. No native dependency required. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const hash = (await scryptAsync(password, salt, 64)) as Buffer;
  return `scrypt:${salt}:${hash.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  if (stored.startsWith("scrypt:")) {
    const [, salt, hash] = stored.split(":");
    if (!/^[a-f0-9]{32}$/.test(salt) || !/^[a-f0-9]{128}$/.test(hash)) return false;
    const expected = Buffer.from(hash, "hex");
    const actual = (await scryptAsync(password, salt, expected.length)) as Buffer;
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  }
  // Legacy plaintext records created before hashing was introduced.
  // Kept only so existing local data remains usable; new records are hashed.
  return password === stored;
}

/** Whitelist of profile fields a user (or the API) is allowed to change. */
export function sanitizeProfileUpdates(updates: unknown): Partial<User> {
  if (!updates || typeof updates !== "object") return {};
  const source = updates as Record<string, unknown>;
  const allowed: Partial<User> = {};
  if (typeof source.name === "string") allowed.name = source.name.slice(0, 120);
  if (typeof source.phone === "string") allowed.phone = source.phone.slice(0, 40);
  if (source.defaultShipping && typeof source.defaultShipping === "object") {
    allowed.defaultShipping = source.defaultShipping as User["defaultShipping"];
  }
  // id, email, role and createdAt are deliberately NOT mutable here.
  return allowed;
}
