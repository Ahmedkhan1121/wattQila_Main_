import { NextResponse } from "next/server";
import { AuthError, requireAdmin } from "@/lib/auth";
import { appendAudit } from "@/lib/audit";
import {
  deleteProduct,
  getProductRecordById,
  updateProduct,
} from "@/lib/catalog";
import { parseProductPatch } from "@/lib/productInput";
import { readJsonObject } from "@/lib/requestBody";
import { deleteUnreferencedProductImage } from "@/lib/productImageCleanup";
import { revalidatePath } from "next/cache";

function revalidateProductPages(...slugs: Array<string | undefined>) {
  revalidatePath("/");
  revalidatePath("/power-stations");
  revalidatePath("/power-stations/[slug]", "page");
  for (const slug of new Set(slugs.filter((value): value is string => Boolean(value)))) {
    revalidatePath(`/power-stations/${slug}`);
  }
}

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  try {
    await requireAdmin();
    const { id } = await params;
    const record = await getProductRecordById(id);
    if (!record) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    return NextResponse.json({ product: record });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to load product" }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    const session = await requireAdmin();
    const { id } = await params;
    const requestBody = await readJsonObject(request, 2 * 1024 * 1024);
    if (!requestBody.ok) {
      return NextResponse.json({ error: requestBody.error }, { status: requestBody.status });
    }
    const parsed = parseProductPatch(requestBody.body);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

    const previous = await getProductRecordById(id);
    if (!previous) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    const { record, conflict } = await updateProduct(id, parsed.input);
    if (conflict) {
      return NextResponse.json(
        { error: "A product with this name or slug already exists" },
        { status: 409 }
      );
    }
    if (!record) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    // The new image list is persisted before any removed Cloudinary asset is considered for deletion.
    const retainedIds = new Set(record.imagePublicIds ?? []);
    await Promise.all([...new Set(previous.imagePublicIds ?? [])]
      .filter((publicId) => publicId && !retainedIds.has(publicId))
      .map(async (publicId) => {
        try {
          const cleanup = await deleteUnreferencedProductImage(publicId);
          if (cleanup === "failed") console.error("[product-image-cleanup] Cloudinary removal failed after product update");
        } catch {
          console.error("[product-image-cleanup] Could not verify asset references after product update");
        }
      }));

    await appendAudit({
      actorId: session.sub,
      actorRole: session.role,
      action: "PRODUCT_UPDATE",
      target: id,
      detail: record.productName,
    });
    revalidateProductPages(previous.slug, record.slug);
    return NextResponse.json({ success: true, product: record });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to update product" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  try {
    const session = await requireAdmin();
    const { id } = await params;
    const record = await getProductRecordById(id);
    if (!record) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    const deleted = await deleteProduct(id);
    if (!deleted) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    await Promise.all([...new Set(record.imagePublicIds ?? [])]
      .filter(Boolean)
      .map(async (publicId) => {
        try {
          const cleanup = await deleteUnreferencedProductImage(publicId);
          if (cleanup === "failed") console.error("[product-image-cleanup] Cloudinary removal failed after product delete");
        } catch {
          console.error("[product-image-cleanup] Could not verify asset references after product delete");
        }
      }));
    await appendAudit({
      actorId: session.sub,
      actorRole: session.role,
      action: "PRODUCT_DELETE",
      target: id,
      detail: record.productName,
    });
    revalidateProductPages(record.slug);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to delete product" }, { status: 500 });
  }
}
