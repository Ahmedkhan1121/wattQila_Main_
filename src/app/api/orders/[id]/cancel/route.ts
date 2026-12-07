import { NextResponse } from "next/server";
import { AuthError, getSession } from "@/lib/auth";
import { appendAudit } from "@/lib/audit";
import { canAccessOrder } from "@/lib/orderAccess";
import { cancelOrder, getOrderById } from "@/lib/storage";
import { asTrimmedString } from "@/lib/validation";
import { readJsonObject } from "@/lib/requestBody";

type Context = { params: Promise<{ id: string }> };

/** Customers may cancel only before fulfillment; admins retain override access. */
export async function POST(request: Request, { params }: Context) {
  try {
    const { id } = await params;
    const order = await getOrderById(id);
    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    const parsed = await readJsonObject(request, 8 * 1024);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
    const body = parsed.body;
    const allowed = await canAccessOrder(order);
    if (!allowed) {
      return NextResponse.json({ error: "Not allowed to cancel this order" }, { status: 403 });
    }
    const session = await getSession();
    const isAdmin = session?.role === "admin";
    const result = await cancelOrder(
      order.id,
      asTrimmedString(body.reason, 500),
      isAdmin
    );
    if (result.conflict) {
      return NextResponse.json(
        { error: result.order?.status === "Cancelled" ? "Order is already cancelled" : "This order can no longer be cancelled" },
        { status: 409 }
      );
    }
    const updated = result.order;
    if (!updated) {
      return NextResponse.json({ error: "Unable to cancel order" }, { status: 500 });
    }

    if (session) {
      await appendAudit({
        actorId: session.sub,
        actorRole: session.role,
        action: "ORDER_CANCEL",
        target: order.id,
        detail: asTrimmedString(body.reason, 200) || undefined,
      });
    }

    return NextResponse.json({ success: true, order: updated });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to cancel order" }, { status: 500 });
  }
}
