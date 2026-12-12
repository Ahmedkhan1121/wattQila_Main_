import { NextResponse } from "next/server";
import { AuthError, requireAdmin } from "@/lib/auth";
import {
  CloudinaryConfigurationError,
  isWattQilaProductImageId,
  uploadProductImage,
} from "@/lib/cloudinary";
import { deleteUnreferencedProductImage } from "@/lib/productImageCleanup";
import { enforceRateLimit } from "@/lib/rateLimit";
import { readJsonObject } from "@/lib/requestBody";

export const runtime = "nodejs";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

function detectImageType(bytes: Buffer): string | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (
    bytes.length >= 8 &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  ) return "image/png";
  if (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  ) return "image/webp";
  if (
    bytes.length >= 12 &&
    bytes.toString("ascii", 4, 8) === "ftyp" &&
    ["avif", "avis"].includes(bytes.toString("ascii", 8, 12))
  ) return "image/avif";
  return null;
}

function errorResponse(error: unknown) {
  if (error instanceof AuthError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  if (error instanceof CloudinaryConfigurationError) {
    return NextResponse.json({ error: "Image uploads are not configured" }, { status: 503 });
  }
  return NextResponse.json({ error: "Image upload failed. Please try again." }, { status: 502 });
}

async function authorizeUpload(request: Request) {
  await requireAdmin();
  const limit = await enforceRateLimit("admin-product-image", request.headers, 40, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many image uploads. Try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }
  return null;
}

export async function POST(request: Request) {
  try {
    const denied = await authorizeUpload(request);
    if (denied) return denied;

    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Choose an image to upload" }, { status: 400 });
    }
    if (!file.size || file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: "Images must be 4 MB or smaller" }, { status: 413 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const detectedType = detectImageType(bytes);
    if (!detectedType || !ALLOWED_MIME_TYPES.has(detectedType)) {
      return NextResponse.json({ error: "Use a JPG, PNG, WebP, or AVIF image" }, { status: 415 });
    }

    const image = await uploadProductImage(bytes, detectedType);
    return NextResponse.json({ image }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    await requireAdmin();
    const limit = await enforceRateLimit("admin-product-image-delete", request.headers, 80, 60 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many image removals. Try again later." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
      );
    }
    const parsed = await readJsonObject(request, 2_000);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
    const publicId = typeof parsed.body.publicId === "string" ? parsed.body.publicId : "";
    if (!isWattQilaProductImageId(publicId)) {
      return NextResponse.json({ error: "Invalid product image" }, { status: 400 });
    }
    const result = await deleteUnreferencedProductImage(publicId);
    if (result === "referenced") {
      return NextResponse.json({ error: "This image is still used by a product" }, { status: 409 });
    }
    if (result === "invalid") return NextResponse.json({ error: "Invalid product image" }, { status: 400 });
    if (result === "failed") return NextResponse.json({ error: "Could not remove the uploaded image" }, { status: 502 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return errorResponse(error);
  }
}
