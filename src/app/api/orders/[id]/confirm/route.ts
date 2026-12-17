import { NextResponse } from "next/server";
import { canAccessOrder } from "@/lib/orderAccess";
import { getOrderById, markOrderPendingConfirmation } from "@/lib/storage";
import { orderWhatsappLink } from "@/lib/whatsapp";
import { normalizeOrderStatus } from "@/lib/orderWorkflow";
import { sendPendingOrderEmail } from "@/lib/orderNotification";

type Context = { params: Promise<{ id: string }> };

/**
 * Records the customer clicking the WhatsApp handoff. The site cannot verify
 * that the customer sent the message; only an admin can confirm the order.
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

    const current = normalizeOrderStatus(order);
    if (current.status === "Cancelled") {
      return NextResponse.json({ error: "A cancelled order cannot be confirmed" }, { status: 409 });
    }
    if (current.status === "Pending Confirmation") {
      return NextResponse.json({
        success: true,
        message: "WhatsApp handoff already recorded; awaiting admin confirmation",
        order: current,
        whatsappUrl: orderWhatsappLink(current),
      });
    }
    const result = await markOrderPendingConfirmation(order.id);
    if (result.conflict) {
      return NextResponse.json({ error: "This order can no longer be confirmed" }, { status: 409 });
    }
    const updated = result.order;
    if (!updated) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    const emailResult = await sendPendingOrderEmail(updated, "Pending Confirmation");
    if (emailResult === "failed") console.error("Pending Confirmation email delivery failed");

    return NextResponse.json({
      success: true,
      message: "WhatsApp handoff recorded. The order is awaiting admin confirmation.",
      order: normalizeOrderStatus(updated),
      whatsappUrl: orderWhatsappLink(updated),
    });
  } catch {
    return NextResponse.json({ error: "Unable to confirm order" }, { status: 500 });
  }
}
