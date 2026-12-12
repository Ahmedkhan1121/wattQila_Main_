import "server-only";

import { createHash, randomUUID } from "node:crypto";

const PRODUCT_IMAGE_PREFIX = "wattqila_product_";

function credentials() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

function signature(params: Record<string, string>, apiSecret: string) {
  const payload = Object.entries(params)
    .filter(([, value]) => value !== "")
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
  return createHash("sha1").update(`${payload}${apiSecret}`).digest("hex");
}

export function isWattQilaProductImageId(value: string) {
  return /^wattqila_product_[A-Za-z0-9_-]{1,100}$/.test(value);
}

export class CloudinaryConfigurationError extends Error {}

export async function uploadProductImage(
  bytes: Buffer,
  contentType: string
): Promise<{ url: string; publicId: string }> {
  const config = credentials();
  if (!config) throw new CloudinaryConfigurationError("Cloudinary is not configured");

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const publicId = `${PRODUCT_IMAGE_PREFIX}${randomUUID().replaceAll("-", "")}`;
  const signedParams = { public_id: publicId, timestamp };
  const body = new FormData();
  const blobBytes = new Uint8Array(bytes.byteLength);
  blobBytes.set(bytes);
  body.append("file", new Blob([blobBytes], { type: contentType }), `product.${contentType.split("/")[1]}`);
  body.append("public_id", publicId);
  body.append("timestamp", timestamp);
  body.append("api_key", config.apiKey);
  body.append("signature", signature(signedParams, config.apiSecret));

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`,
    { method: "POST", body, signal: AbortSignal.timeout(30_000) }
  );
  if (!response.ok) throw new Error("Cloudinary image upload failed");

  const result = (await response.json()) as { secure_url?: unknown; public_id?: unknown };
  if (
    typeof result.secure_url !== "string" ||
    typeof result.public_id !== "string" ||
    !isWattQilaProductImageId(result.public_id)
  ) {
    throw new Error("Cloudinary returned an invalid image response");
  }

  const imageUrl = new URL(result.secure_url);
  if (
    imageUrl.protocol !== "https:" ||
    imageUrl.hostname !== "res.cloudinary.com" ||
    !imageUrl.pathname.startsWith(`/${config.cloudName}/image/upload/`)
  ) {
    throw new Error("Cloudinary returned an unexpected image URL");
  }

  return { url: imageUrl.toString(), publicId: result.public_id };
}

export async function deleteProductImage(publicId: string): Promise<boolean> {
  if (!isWattQilaProductImageId(publicId)) return false;
  const config = credentials();
  if (!config) throw new CloudinaryConfigurationError("Cloudinary is not configured");

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signedParams = { public_id: publicId, timestamp };
  const body = new FormData();
  body.append("public_id", publicId);
  body.append("timestamp", timestamp);
  body.append("api_key", config.apiKey);
  body.append("signature", signature(signedParams, config.apiSecret));

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/destroy`,
    { method: "POST", body, signal: AbortSignal.timeout(15_000) }
  );
  if (!response.ok) return false;
  const result = (await response.json()) as { result?: unknown };
  return result.result === "ok" || result.result === "not found";
}
