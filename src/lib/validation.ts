/** Shared input sanitizers for backend API routes and admin forms. */

export function asTrimmedString(value: unknown, maxLength = 2000): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function asFiniteNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

export function asStringArray(value: unknown, maxItems = 12): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim().slice(0, 2000))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

const SAFE_IMAGE = /^(https?:\/\/|\/images\/|data:image\/(png|jpe?g|webp);base64,)[^\s]*$/i;

/** Only local asset paths, HTTPS URLs and small image data URLs are allowed. */
export function sanitizeImage(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 1_500_000) return null;
  return SAFE_IMAGE.test(trimmed) ? trimmed : null;
}

export function sanitizeImages(value: unknown): string[] {
  return asStringArray(value)
    .map(sanitizeImage)
    .filter((item): item is string => Boolean(item));
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

export function isValidWhatsApp(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

/** Normalizes local Pakistani numbers to the international WhatsApp format. */
export function normalizeWhatsappNumber(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) return digits.slice(2);
  // A leading 0 is the trunk prefix; 03001234567 -> 923001234567.
  if (digits.startsWith("0")) return `92${digits.slice(1)}`;
  // Some records store the same local number without that trunk prefix.
  if (digits.length === 10 && digits.startsWith("3")) return `92${digits}`;
  return digits;
}

export function whatsappLink(message: string, number: string): string {
  return `https://wa.me/${normalizeWhatsappNumber(number)}?text=${encodeURIComponent(message)}`;
}
