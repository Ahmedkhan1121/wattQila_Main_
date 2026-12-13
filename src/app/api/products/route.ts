import { NextResponse } from "next/server";
import { requireAdmin, AuthError } from "@/lib/auth";
import {
  createProduct,
  getProductRecordBySlug,
  listAllProducts,
  listProducts,
} from "@/lib/catalog";
import { appendAudit } from "@/lib/audit";
import { parseProductInput } from "@/lib/productInput";
import { getSession } from "@/lib/auth";
import { toProduct } from "@/lib/catalog";
import { readJsonObject } from "@/lib/requestBody";
import { revalidatePath } from "next/cache";

function uncachedJson(body: unknown, init?: ResponseInit) {
  const headers = new Headers(init?.headers);
  headers.set("Cache-Control", "no-store, max-age=0");
  return NextResponse.json(body, { ...init, headers });
}

function revalidateProductPages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/power-stations");
  revalidatePath("/power-stations/[slug]", "page");
  if (slug) revalidatePath(`/power-stations/${slug}`);
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug") || searchParams.get("id");
    const includeAll = searchParams.get("all") === "true";
    const session = await getSession();
    const adminView = includeAll && session?.role === "admin";

    if (slug) {
      const record = await getProductRecordBySlug(slug);
      if (!record || (record.status !== "Published" && !adminView)) {
        return uncachedJson({ error: "Product not found" }, { status: 404 });
      }
      return uncachedJson({ product: toProduct(record) });
    }

    const products = adminView ? await listAllProducts() : await listProducts();
    return uncachedJson({ count: products.length, products });
  } catch {
    return uncachedJson({ error: "Unable to load products" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAdmin();
    const requestBody = await readJsonObject(request, 2 * 1024 * 1024);
    if (!requestBody.ok) {
      return NextResponse.json({ error: requestBody.error }, { status: requestBody.status });
    }
    const parsed = parseProductInput(requestBody.body);
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const { record, conflict } = await createProduct(parsed.input);
    if (conflict) {
      return NextResponse.json(
        { error: "A product with this name or slug already exists" },
        { status: 409 }
      );
    }
    if (!record) {
      return NextResponse.json({ error: "Unable to create product" }, { status: 500 });
    }

    await appendAudit({
      actorId: session.sub,
      actorRole: session.role,
      action: "PRODUCT_CREATE",
      target: record.id,
      detail: record.productName,
    });

    revalidateProductPages(record.slug);

    return uncachedJson(
      { success: true, product: record },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to create product" }, { status: 500 });
  }
}
