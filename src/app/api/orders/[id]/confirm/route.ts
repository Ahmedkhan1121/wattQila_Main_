import { NextResponse } from "next/server";
import { canAccessOrder } from "@/lib/orderAccess";
import { confirmOrder, getOrderById } from "@/lib/storage";
import { orderWhatsappLink } from "@/lib/whatsapp";

type Context = { params: Promise<{ id: string }> };

/**
 * Customer confirmation step. Moves a pending order to Confirmed and returns
 * the prefilled WhatsApp chat link containing every product detail.
 */
export async function POST(_request: Request, { params }: Context) {
  try {
    const { id } = await params;
    const order = await getOrderById(id);
    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    const allowed = await canAccessOrder(order);
    if (!allowed) {
      return NextResponse.json({ error: "Not allowed to confirm this order" }, { status: 403 });
    }

    if (order.status === "Cancelled") {
      return NextResponse.json({ error: "A cancelled order cannot be confirmed" }, { status: 409 });
    }
    if (order.status !== "Pending Verification" && order.status !== "Confirmed") {
      return NextResponse.json({ error: "This order can no longer be confirmed" }, { status: 409 });
    }

    const result = await confirmOrder(order.id);
    if (result.conflict) {
      return NextResponse.json({ error: "This order can no longer be confirmed" }, { status: 409 });
    }
    const updated = result.order;
    if (!updated) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    return NextResponse.json({
      success: true,
      message: "Order confirmed",
      order: updated,
      whatsappUrl: orderWhatsappLink(updated),
    });
  } catch {
    return NextResponse.json({ error: "Unable to confirm order" }, { status: 500 });
  }
}
