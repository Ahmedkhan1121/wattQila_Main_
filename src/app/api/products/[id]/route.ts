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

    const { record, conflict } = await updateProduct(id, parsed.input);
    if (conflict) {
      return NextResponse.json(
        { error: "A product with this name or slug already exists" },
        { status: 409 }
      );
    }
    if (!record) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    await appendAudit({
      actorId: session.sub,
      actorRole: session.role,
      action: "PRODUCT_UPDATE",
      target: id,
      detail: record.productName,
    });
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

    await deleteProduct(id);
    await appendAudit({
      actorId: session.sub,
      actorRole: session.role,
      action: "PRODUCT_DELETE",
      target: id,
      detail: record.productName,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to delete product" }, { status: 500 });
  }
}
