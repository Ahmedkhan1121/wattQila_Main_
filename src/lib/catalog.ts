import { PRODUCTS } from "@/data/products";
import { formatPKR } from "@/lib/format";
import { mutateJson, readJson } from "@/lib/jsonStore";
import { Product, ProductRecord, ProductStatus } from "@/types";
import { inTransaction, isPostgresConfigured, isProductionRuntime, isUniqueViolation, query as pgQuery } from "@/lib/postgres";
import { slugify } from "@/lib/validation";

/**
 * Product catalogue repository.
 *
 * The storefront and the admin master both read from `data/products.json`.
 * On first use the file is seeded from the curated static catalogue so no
 * existing product data is lost. The database phase only needs to replace the
 * file access below; all callers keep the same API.
 */

const PRODUCTS_FILE = "products.json";

export function formatPrice(price: number): string {
  return formatPKR(price);
}

/** Converts a legacy storefront product into the persisted admin record. */
export function toRecord(product: Product): ProductRecord {
  return {
    ...product,
    images: [product.image, product.heroImage].filter(Boolean) as string[],
    warranty: "Official Hardware Warranty",
    companyName: product.name.startsWith("EcoFlow") ? "EcoFlow" : "WATTQILA",
    productType: product.series,
    productName: product.name,
    continuousOutput: product.acContinuousW,
    surgeCapacity: product.surgeW,
    totalOutlets: product.portsCount,
    unitWeight: product.weightKg,
    description: product.tagline,
    status: "Published",
    updatedAt: new Date(0).toISOString(),
  };
}

/** Converts a persisted record back into the storefront view model. */
export function toProduct(record: ProductRecord): Product {
  const images = record.images?.length ? record.images : [record.image];
  return {
    ...record,
    name: record.productName || record.name,
    series: record.productType || record.series,
    tagline: record.description || record.tagline,
    image: images[0] || record.image,
    heroImage: images[1] || record.heroImage,
    price: Number(record.price) || 0,
    formattedPrice: formatPrice(Number(record.price) || 0),
    capacityWh: Number(record.capacityWh) || 0,
    acContinuousW: Number(record.continuousOutput) || 0,
    surgeW: Number(record.surgeCapacity) || 0,
    weightKg: Number(record.unitWeight) || 0,
    portsCount: Number(record.totalOutlets) || 0,
  };
}

export interface ProductInput {
  productName: string;
  slug: string;
  price: number;
  description: string;
  images: string[];
  imageCaptions?: string[];
  imagePublicIds?: string[];
  warranty: string;
  companyName: string;
  productType: string;
  continuousOutput: number;
  surgeCapacity: number;
  totalOutlets: number;
  unitWeight: number;
  capacityWh: number;
  badge?: string;
  batteryChemistry?: string;
  cycleLife?: string;
  upsLatency?: string;
  dimensions?: string;
  expandable?: boolean;
  maxExpandableWh?: number;
  tagline?: string;
  features?: string[];
  recommendedUse?: string[];
  status?: ProductStatus;
}

function isProductRecord(value: unknown): value is ProductRecord {
  return Boolean(
    value &&
      typeof value === "object" &&
      typeof (value as ProductRecord).id === "string" &&
      typeof (value as ProductRecord).productName === "string"
  );
}

type ProductImageRow = {
  product_id: string;
  image_order: number;
  image_url: string;
  caption: string;
  public_id: string | null;
};

async function hydrateProductImages(records: ProductRecord[]): Promise<ProductRecord[]> {
  if (!records.length) return records;
  const imageRows = await pgQuery<ProductImageRow>(
    `SELECT product_id, image_order, image_url, caption, public_id
     FROM product_images WHERE product_id = ANY($1::text[])
     ORDER BY product_id, image_order`,
    [records.map((record) => record.id)]
  );
  const grouped = new Map<string, ProductImageRow[]>();
  for (const row of imageRows.rows) {
    const rows = grouped.get(row.product_id) ?? [];
    rows.push(row);
    grouped.set(row.product_id, rows);
  }
  return records.map((record) => {
    const rows = grouped.get(record.id);
    if (!rows?.length) return record;
    const images = rows.map((row) => row.image_url);
    return {
      ...record,
      images,
      imageCaptions: rows.map((row) => row.caption ?? ""),
      imagePublicIds: rows.map((row) => row.public_id ?? ""),
      image: images[0] || record.image,
      heroImage: images[1] || record.heroImage,
    };
  });
}

async function saveProductImages(
  client: { query: (text: string, values?: unknown[]) => Promise<unknown> },
  record: ProductRecord
) {
  await client.query("DELETE FROM product_images WHERE product_id = $1", [record.id]);
  for (let index = 0; index < record.images.length; index += 1) {
    await client.query(
      `INSERT INTO product_images (product_id, image_order, image_url, caption, public_id)
       VALUES ($1, $2, $3, $4, NULLIF($5, ''))`,
      [
        record.id,
        index,
        record.images[index],
        record.imageCaptions?.[index] ?? "",
        record.imagePublicIds?.[index] ?? "",
      ]
    );
  }
}

export async function getProductRecords(): Promise<ProductRecord[]> {
  if (isPostgresConfigured()) {
    let result = await pgQuery<{ data: ProductRecord }>("SELECT data FROM products ORDER BY updated_at DESC");
    if (result.rows.length === 0) {
      // Bootstrap only the curated static catalogue. Runtime JSON records are
      // imported explicitly with `npm run db:import-json` to avoid importing QA data by accident.
      for (const product of PRODUCTS.map(toRecord)) {
        await inTransaction(async (client) => {
          const inserted = await client.query(
            `INSERT INTO products (id,slug,product_name,status,price,updated_at,data)
             VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb) ON CONFLICT DO NOTHING RETURNING id`,
            [product.id, product.slug, product.productName, product.status, product.price, product.updatedAt, JSON.stringify(product)]
          );
          if (inserted.rowCount) await saveProductImages(client, product);
        });
      }
      result = await pgQuery<{ data: ProductRecord }>("SELECT data FROM products ORDER BY updated_at DESC");
    }
    return hydrateProductImages(result.rows.map(({ data }) => data));
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  // Read first: prerendering many pages concurrently must not rewrite the
  // catalogue file on every read. Only an empty/missing file triggers a seed.
  const stored = await readJson<ProductRecord[]>(PRODUCTS_FILE, []);
  const valid = stored.filter(isProductRecord);
  if (valid.length > 0) return valid;

  return mutateJson<ProductRecord[]>(PRODUCTS_FILE, [], (current) => {
    const existing = current.filter(isProductRecord);
    return existing.length > 0 ? existing : PRODUCTS.map(toRecord);
  });
}

/** Storefront-visible products only. Pending drafts stay hidden until published. */
export async function listProducts(): Promise<ProductRecord[]> {
  const records = await getProductRecords();
  return records.filter((record) => record.status === "Published");
}

/** Every product, including archived ones, for the admin master. */
export async function listAllProducts(): Promise<ProductRecord[]> {
  return getProductRecords();
}

/** Checks all products before deleting an uploaded asset, including archived drafts. */
export async function isProductImageReferenced(publicId: string): Promise<boolean> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ referenced: boolean }>(
      `SELECT EXISTS (
         SELECT 1 FROM product_images
         WHERE public_id = $1 OR position($1::text in image_url) > 0
         UNION ALL
         SELECT 1 FROM products
         WHERE data->'imagePublicIds' @> jsonb_build_array($1::text)
            OR position($1::text in COALESCE(data->>'image', '')) > 0
            OR EXISTS (
              SELECT 1 FROM jsonb_array_elements_text(
                CASE WHEN jsonb_typeof(data->'images') = 'array' THEN data->'images' ELSE '[]'::jsonb END
              ) AS image(url) WHERE position($1::text in image.url) > 0
            )
       ) AS referenced`,
      [publicId]
    );
    return result.rows[0]?.referenced === true;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  const products = await getProductRecords();
  return products.some((product) =>
    product.imagePublicIds?.includes(publicId) ||
    product.images?.some((imageUrl) => imageUrl.includes(publicId))
  );
}

export async function getProductRecordById(id: string): Promise<ProductRecord | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: ProductRecord }>("SELECT data FROM products WHERE id=$1 LIMIT 1", [id]);
    if (!result.rows[0]) return null;
    const [record] = await hydrateProductImages([result.rows[0].data]);
    return record;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  const records = await getProductRecords();
  return records.find((record) => record.id === id) ?? null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const record = await getProductRecordById(id);
  return record ? toProduct(record) : null;
}

export async function getProductRecordBySlug(
  slug: string
): Promise<ProductRecord | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: ProductRecord }>("SELECT data FROM products WHERE slug=$1 OR id=$1 LIMIT 1", [slug]);
    if (result.rows[0]) {
      const [record] = await hydrateProductImages([result.rows[0].data]);
      return record;
    }
    // Legacy admin entries may have been saved with spaces or punctuation in
    // their slugs. Resolve their normalized URL aliases without changing data.
    const records = await getProductRecords();
    return records.find((item) => slugify(item.slug) === slugify(slug)) ?? null;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  const records = await getProductRecords();
  return records.find((item) => item.slug === slug || item.id === slug)
    ?? records.find((item) => slugify(item.slug) === slugify(slug))
    ?? null;
}

/** Public product lookup. Pending drafts and archived items never render on the storefront. */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const record = await getProductRecordBySlug(slug);
  return record?.status === "Published" ? toProduct(record) : null;
}

function applyInput(
  input: ProductInput,
  existing?: ProductRecord,
  id?: string
): ProductRecord {
  const images = input.images.filter(Boolean);
  const base: ProductRecord = existing ?? toRecord(PRODUCTS[0]);
  const now = new Date().toISOString();

  return {
    ...base,
    id: existing?.id ?? id ?? `prd_${Date.now().toString(36)}`,
    productName: input.productName,
    name: input.productName,
    slug: input.slug,
    price: Number(input.price) || 0,
    formattedPrice: formatPrice(Number(input.price) || 0),
    description: input.description,
    tagline: input.tagline || input.description,
    images,
    imageCaptions: (input.imageCaptions ?? base.imageCaptions ?? []).slice(0, images.length),
    imagePublicIds: (input.imagePublicIds ?? base.imagePublicIds ?? []).slice(0, images.length),
    image: images[0] || base.image,
    heroImage: images[1] || base.heroImage,
    warranty: input.warranty,
    companyName: input.companyName,
    productType: input.productType,
    series: input.productType,
    continuousOutput: Number(input.continuousOutput) || 0,
    surgeCapacity: Number(input.surgeCapacity) || 0,
    totalOutlets: Number(input.totalOutlets) || 0,
    unitWeight: Number(input.unitWeight) || 0,
    capacityWh: Number(input.capacityWh) || 0,
    acContinuousW: Number(input.continuousOutput) || 0,
    surgeW: Number(input.surgeCapacity) || 0,
    weightKg: Number(input.unitWeight) || 0,
    portsCount: Number(input.totalOutlets) || 0,
    badge: input.badge ?? base.badge,
    batteryChemistry: input.batteryChemistry ?? base.batteryChemistry,
    cycleLife: input.cycleLife ?? base.cycleLife,
    upsLatency: input.upsLatency ?? base.upsLatency,
    dimensions: input.dimensions ?? base.dimensions,
    expandable: input.expandable ?? base.expandable,
    maxExpandableWh: input.maxExpandableWh ?? base.maxExpandableWh,
    features: input.features ?? base.features,
    recommendedUse: input.recommendedUse ?? base.recommendedUse,
    status: input.status ?? existing?.status ?? "Pending",
    updatedAt: now,
  };
}

function slugOrNameConflict(records: ProductRecord[], input: ProductInput): boolean {
  return records.some(
    (record) =>
      record.slug === input.slug ||
      record.id === input.slug ||
      record.productName.toLowerCase() === input.productName.toLowerCase()
  );
}

export async function createProduct(
  input: ProductInput
): Promise<{ record: ProductRecord | null; conflict: boolean }> {
  if (isPostgresConfigured()) {
    const current = await getProductRecords();
    if (slugOrNameConflict(current, input)) return { record: null, conflict: true };
    const record = applyInput(input, undefined, `prd_${Date.now().toString(36)}`);
    try {
      await inTransaction(async (client) => {
        await client.query(
          `INSERT INTO products (id,slug,product_name,status,price,updated_at,data) VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb)`,
          [record.id, record.slug, record.productName, record.status, record.price, record.updatedAt, JSON.stringify(record)]
        );
        await saveProductImages(client, record);
      });
      return { record, conflict: false };
    } catch (error) {
      if (isUniqueViolation(error)) return { record: null, conflict: true };
      throw error;
    }
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  const current = await getProductRecords();
  if (slugOrNameConflict(current, input)) return { record: null, conflict: true };

  const records = await mutateJson<ProductRecord[]>(PRODUCTS_FILE, [], (items) => {
    const safeItems = items.length ? items : current;
    const record = applyInput(input, undefined, `prd_${Date.now().toString(36)}`);
    return [...safeItems, record];
  });
  return {
    record: records.find((record) => record.slug === input.slug) ?? null,
    conflict: false,
  };
}

/**
 * Updates an existing product. Returns `{ changed: false }` when the slug or
 * name would collide with another record so callers can report a clean 409.
 */
export async function updateProduct(
  id: string,
  input: Partial<ProductInput>
): Promise<{ record: ProductRecord | null; conflict: boolean }> {
  if (isPostgresConfigured()) {
    const records = await getProductRecords();
    const existing = records.find((record) => record.id === id);
    if (!existing) return { record: null, conflict: false };
    const conflict = records.some((record) => record.id !== id && (
      record.slug === (input.slug ?? existing.slug) ||
      record.productName.toLowerCase() === (input.productName ?? existing.productName).toLowerCase()
    ));
    if (conflict) return { record: null, conflict: true };
    const merged: ProductInput = {
      productName: input.productName ?? existing.productName,
      slug: input.slug ?? existing.slug,
      price: input.price ?? existing.price,
      description: input.description ?? existing.description,
      images: input.images ?? existing.images,
      imageCaptions: input.imageCaptions ?? (input.images
        ? input.images.map((_, index) => existing.imageCaptions?.[index] ?? "")
        : existing.imageCaptions),
      imagePublicIds: input.imagePublicIds ?? (input.images
        ? input.images.map((_, index) => existing.imagePublicIds?.[index] ?? "")
        : existing.imagePublicIds),
      warranty: input.warranty ?? existing.warranty,
      companyName: input.companyName ?? existing.companyName,
      productType: input.productType ?? existing.productType,
      continuousOutput: input.continuousOutput ?? existing.continuousOutput,
      surgeCapacity: input.surgeCapacity ?? existing.surgeCapacity,
      totalOutlets: input.totalOutlets ?? existing.totalOutlets,
      unitWeight: input.unitWeight ?? existing.unitWeight,
      capacityWh: input.capacityWh ?? existing.capacityWh,
      badge: input.badge ?? existing.badge,
      batteryChemistry: input.batteryChemistry ?? existing.batteryChemistry,
      cycleLife: input.cycleLife ?? existing.cycleLife,
      upsLatency: input.upsLatency ?? existing.upsLatency,
      dimensions: input.dimensions ?? existing.dimensions,
      expandable: input.expandable ?? existing.expandable,
      maxExpandableWh: input.maxExpandableWh ?? existing.maxExpandableWh,
      tagline: input.tagline ?? existing.tagline,
      features: input.features ?? existing.features,
      recommendedUse: input.recommendedUse ?? existing.recommendedUse,
      status: input.status ?? existing.status,
    };
    const record = applyInput(merged, existing, id);
    try {
      await inTransaction(async (client) => {
        await client.query(
          `UPDATE products SET slug=$2,product_name=$3,status=$4,price=$5,updated_at=$6,data=$7::jsonb WHERE id=$1`,
          [id, record.slug, record.productName, record.status, record.price, record.updatedAt, JSON.stringify(record)]
        );
        await saveProductImages(client, record);
      });
      return { record, conflict: false };
    } catch (error) {
      if (isUniqueViolation(error)) return { record: null, conflict: true };
      throw error;
    }
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  const records = await getProductRecords();
  const existing = records.find((record) => record.id === id);
  if (!existing) return { record: null, conflict: false };

  const conflict = records.some(
    (record) =>
      record.id !== id &&
      (record.slug === (input.slug ?? existing.slug) ||
        record.productName.toLowerCase() ===
          (input.productName ?? existing.productName).toLowerCase())
  );
  if (conflict) return { record: null, conflict: true };

  const merged: ProductInput = {
    productName: input.productName ?? existing.productName,
    slug: input.slug ?? existing.slug,
    price: input.price ?? existing.price,
    description: input.description ?? existing.description,
    images: input.images ?? existing.images,
    imageCaptions: input.imageCaptions ?? (input.images
      ? input.images.map((_, index) => existing.imageCaptions?.[index] ?? "")
      : existing.imageCaptions),
    imagePublicIds: input.imagePublicIds ?? (input.images
      ? input.images.map((_, index) => existing.imagePublicIds?.[index] ?? "")
      : existing.imagePublicIds),
    warranty: input.warranty ?? existing.warranty,
    companyName: input.companyName ?? existing.companyName,
    productType: input.productType ?? existing.productType,
    continuousOutput: input.continuousOutput ?? existing.continuousOutput,
    surgeCapacity: input.surgeCapacity ?? existing.surgeCapacity,
    totalOutlets: input.totalOutlets ?? existing.totalOutlets,
    unitWeight: input.unitWeight ?? existing.unitWeight,
    capacityWh: input.capacityWh ?? existing.capacityWh,
    badge: input.badge ?? existing.badge,
    batteryChemistry: input.batteryChemistry ?? existing.batteryChemistry,
    cycleLife: input.cycleLife ?? existing.cycleLife,
    upsLatency: input.upsLatency ?? existing.upsLatency,
    dimensions: input.dimensions ?? existing.dimensions,
    expandable: input.expandable ?? existing.expandable,
    maxExpandableWh: input.maxExpandableWh ?? existing.maxExpandableWh,
    tagline: input.tagline ?? existing.tagline,
    features: input.features ?? existing.features,
    recommendedUse: input.recommendedUse ?? existing.recommendedUse,
    status: input.status ?? existing.status,
  };

  const updated = await mutateJson<ProductRecord[]>(PRODUCTS_FILE, [], (current) =>
    current.map((record) => (record.id === id ? applyInput(merged, record, id) : record))
  );
  return { record: updated.find((record) => record.id === id) ?? null, conflict: false };
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (isPostgresConfigured()) {
    const result = await pgQuery("DELETE FROM products WHERE id=$1", [id]);
    return (result.rowCount || 0) > 0;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  const current = await getProductRecords();
  if (!current.some((record) => record.id === id)) return false;
  await mutateJson<ProductRecord[]>(PRODUCTS_FILE, [], (items) =>
    items.filter((record) => record.id !== id)
  );
  return true;
}

/** Exposed for scripts that need a deterministic seed file. */
export async function seedProducts(): Promise<number> {
  const records = await getProductRecords();
  return records.length;
}

/** Re-exported for routes that only need raw reads. */
export async function peekProductsFile(): Promise<ProductRecord[]> {
  return readJson<ProductRecord[]>(PRODUCTS_FILE, []);
}
