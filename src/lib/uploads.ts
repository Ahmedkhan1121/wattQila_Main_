/** Shared validation for bank-transfer receipt images. */

export const MAX_SLIP_BYTES = 5 * 1024 * 1024;
export const MAX_SLIP_DATA_URL_LENGTH = Math.ceil((MAX_SLIP_BYTES * 4) / 3) + 128;

const DATA_URL = /^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

/**
 * Accepts only small JPEG/PNG/WebP data URLs. Rejecting arbitrary URLs here
 * prevents unchecked strings (javascript:, external URLs, huge blobs) from
 * being persisted into orders.json and later rendered as links.
 */
export function validateSlipDataUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value || value.length > MAX_SLIP_DATA_URL_LENGTH) {
    return null;
  }
  if (!DATA_URL.test(value)) return null;

  const base64 = value.slice(value.indexOf(",") + 1);
  try {
    if (Buffer.from(base64, "base64").byteLength > MAX_SLIP_BYTES) return null;
  } catch {
    return null;
  }
  return value;
}
