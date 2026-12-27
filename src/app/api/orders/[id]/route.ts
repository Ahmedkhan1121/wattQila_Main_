import { NextResponse } from "next/server";
import { AuthError, requireAdmin } from "@/lib/auth";
import { appendAudit } from "@/lib/audit";
import { enforceRateLimit } from "@/lib/rateLimit";
import { deleteOrder, getOrderById } from "@/lib/storage";

type Context = { params: Promise<{ id: string }> };

/** Permanently deletes an order. Only an administrator may perform this action. */
export async function DELETE(request: Request, { params }: Context) {
  try {
    const admin = await requireAdmin();
    const limit = await enforceRateLimit("admin-order-delete", request.headers, 50, 60 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many order deletions. Try again later." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
      );
    }

    const { id } = await params;
    const existing = await getOrderById(id);
    if (!existing) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    const deleted = await deleteOrder(id);
    if (!deleted) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    await appendAudit({
      actorId: admin.sub,
      actorRole: admin.role,
      action: "ORDER_DELETE",
      target: deleted.id,
      detail: `Permanently deleted order with status ${deleted.status}`,
    });

    return NextResponse.json({ success: true, id: deleted.id });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Failed to delete order:", error);
    return NextResponse.json({ error: "Unable to delete order" }, { status: 500 });
  }
}
