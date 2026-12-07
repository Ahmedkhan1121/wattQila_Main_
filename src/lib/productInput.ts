import { ProductInput } from "@/lib/catalog";
import {
  asFiniteNumber,
  asStringArray,
  asTrimmedString,
  sanitizeImages,
  slugify,
} from "@/lib/validation";
import { ProductStatus } from "@/types";

const STATUSES: ProductStatus[] = ["Pending", "Published", "Archived"];

/** Validates and normalizes an admin product payload. */
export function parseProductInput(body: unknown):
  | { ok: true; input: ProductInput }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid product payload" };
  const data = body as Record<string, unknown>;

  const productName = asTrimmedString(data.productName, 160);
  if (!productName) return { ok: false, error: "Product name is required" };

  const price = asFiniteNumber(data.price);
  if (price === null || price < 0) return { ok: false, error: "A valid price is required" };

  const capacityWh = asFiniteNumber(data.capacityWh) ?? 0;
  if (capacityWh < 0) return { ok: false, error: "Battery capacity cannot be negative" };

  const rawStatus = asTrimmedString(data.status, 20);
  const status = STATUSES.includes(rawStatus as ProductStatus)
    ? (rawStatus as ProductStatus)
    : "Pending";

  const images = sanitizeImages(data.images ?? data.image);
  if (!images.length) return { ok: false, error: "At least one product image is required" };

  const slug = asTrimmedString(data.slug, 120) || slugify(productName);
  if (!slug) return { ok: false, error: "A valid slug is required" };

  return {
    ok: true,
    input: {
      productName,
      slug,
      price,
      description: asTrimmedString(data.description ?? data.tagline, 4000),
      images,
      warranty: asTrimmedString(data.warranty, 160) || "Official Hardware Warranty",
      companyName: asTrimmedString(data.companyName, 120) || "WATTQILA",
      productType: asTrimmedString(data.productType, 120) || "Power Station",
      continuousOutput: asFiniteNumber(data.continuousOutput) ?? 0,
      surgeCapacity: asFiniteNumber(data.surgeCapacity) ?? 0,
      totalOutlets: asFiniteNumber(data.totalOutlets) ?? 0,
      unitWeight: asFiniteNumber(data.unitWeight) ?? 0,
      capacityWh,
      badge: asTrimmedString(data.badge, 120) || "Power Station",
      batteryChemistry: asTrimmedString(data.batteryChemistry, 160) || "LiFePO4",
      cycleLife: asTrimmedString(data.cycleLife, 160),
      upsLatency: asTrimmedString(data.upsLatency, 160),
      dimensions: asTrimmedString(data.dimensions, 160),
      expandable: data.expandable === true,
      maxExpandableWh: asFiniteNumber(data.maxExpandableWh) ?? undefined,
      tagline: asTrimmedString(data.tagline, 400),
      features: asStringArray(data.features, 20),
      recommendedUse: asStringArray(data.recommendedUse, 20),
      status,
    },
  };
}

/** Partial validator used by PATCH so admins can change a single field. */
export function parseProductPatch(body: unknown):
  | { ok: true; input: Partial<ProductInput> }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid product payload" };
  }
  const data = body as Record<string, unknown>;
  const input: Partial<ProductInput> = {};

  if (data.productName !== undefined) {
    input.productName = asTrimmedString(data.productName, 160);
    if (!input.productName) return { ok: false, error: "Product name cannot be empty" };
  }
  if (data.slug !== undefined) {
    input.slug = asTrimmedString(data.slug, 120) || slugify(input.productName ?? "");
    if (!input.slug) return { ok: false, error: "Slug cannot be empty" };
  }
  if (data.price !== undefined) {
    const price = asFiniteNumber(data.price);
    if (price === null || price < 0) return { ok: false, error: "Invalid price" };
    input.price = price;
  }
  if (data.capacityWh !== undefined) {
    const capacity = asFiniteNumber(data.capacityWh);
    if (capacity === null || capacity < 0) return { ok: false, error: "Invalid battery capacity" };
    input.capacityWh = capacity;
  }
  if (data.images !== undefined) {
    input.images = sanitizeImages(data.images);
    if (!input.images.length) return { ok: false, error: "At least one image is required" };
  }
  if (data.status !== undefined) {
    const status = asTrimmedString(data.status, 20);
    if (!STATUSES.includes(status as ProductStatus)) return { ok: false, error: "Invalid status" };
    input.status = status as ProductStatus;
  }

  for (const key of [
    "description", "warranty", "companyName", "productType", "badge",
    "batteryChemistry", "cycleLife", "upsLatency", "dimensions", "tagline",
  ] as const) {
    if (data[key] !== undefined) {
      (input as Record<string, unknown>)[key] = asTrimmedString(data[key], 4000);
    }
  }
  for (const key of [
    "continuousOutput", "surgeCapacity", "totalOutlets", "unitWeight",
    "maxExpandableWh",
  ] as const) {
    if (data[key] !== undefined) {
      (input as Record<string, unknown>)[key] = asFiniteNumber(data[key]) ?? 0;
    }
  }
  if (data.expandable !== undefined) input.expandable = data.expandable === true;
  if (data.features !== undefined) input.features = asStringArray(data.features, 20);
  if (data.recommendedUse !== undefined) {
    input.recommendedUse = asStringArray(data.recommendedUse, 20);
  }

  return { ok: true, input };
}
