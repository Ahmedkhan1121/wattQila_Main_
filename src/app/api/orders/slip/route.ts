import { NextResponse } from "next/server";
import { canAccessOrder } from "@/lib/orderAccess";
import { MAX_SLIP_DATA_URL_LENGTH, validateSlipDataUrl } from "@/lib/uploads";
import { getOrderById, updateOrder } from "@/lib/storage";
import { enforceRateLimit } from "@/lib/rateLimit";
import { readJsonObject } from "@/lib/requestBody";

/**
 * Attach a bank transfer receipt to an order.
 *
 * This is deliberately separate from `PATCH /api/orders`, which is an
 * admin-only fulfilment endpoint. A customer (or a guest who can supply the
 * matching contact detail) may add a slip to their own order without being
 * able to change its status, tracking fields or internal notes.
 */

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const attempt = await enforceRateLimit("order-slip", request.headers, 10, 60 * 60 * 1000);
  if (!attempt.allowed) {
    return NextResponse.json({ error: "Too many receipt upload attempts. Please try again later." }, {
      status: 429, headers: { "Retry-After": String(attempt.retryAfterSeconds) },
    });
  }
  const parsed = await readJsonObject(request, MAX_SLIP_DATA_URL_LENGTH + 1024);
  if (!parsed.ok) return error(parsed.error, parsed.status);
  const body = parsed.body;

  const orderId = typeof body.orderId === "string" ? body.orderId.trim() : "";
  if (!orderId) return error("Order ID is required", 400);
  const slipUrl = validateSlipDataUrl(body.slipUrl);
  if (!slipUrl) {
    return error("A valid image under 5 MB is required", 400);
  }

  const order = await getOrderById(orderId);
  if (!order) return error("Order not found", 404);
  if (order.paymentMethod !== "bank_transfer") {
    return error("This order does not require a bank transfer slip", 400);
  }
  if (order.status !== "Pending Verification") {
    return error("Payment has already been verified; the receipt cannot be changed", 409);
  }

  if (!(await canAccessOrder(order))) {
    return error("You are not allowed to modify this order", 403);
  }

  const updated = await updateOrder(order.id, { slipUrl });
  if (!updated) return error("Order not found", 404);

  // Keep internal admin notes out of customer-facing responses.
  const safe: typeof updated = { ...updated };
  delete safe.adminNotes;

  return NextResponse.json({ success: true, order: safe });
}
