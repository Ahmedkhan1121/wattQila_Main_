import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import { Order } from "@/types";
import { expansionPrice, VALID_EXPANSION_TIERS } from "@/data/products";
import { listProducts } from "@/lib/catalog";
import { getSession, requireAdmin, AuthError } from "@/lib/auth";
import {
  createOrderToken,
  orderCookieName,
  orderCookieOptions,
} from "@/lib/orderToken";
import { canAccessOrder } from "@/lib/orderAccess";
import { validateSlipDataUrl } from "@/lib/uploads";
import { sendPendingOrderEmail } from "@/lib/orderNotification";
import { enforceRateLimit } from "@/lib/rateLimit";
import { readJsonObject } from "@/lib/requestBody";
import {
  getOrders,
  getOrderById,
  getOrdersByCustomer,
  createOrder,
  updateOrder,
} from "@/lib/storage";

export const runtime = "nodejs";

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

/**
 * Public tracking by order ID must not disclose the customer's address,
 * contact details, payment reference or internal notes. Order IDs are short
 * and enumerable, so unauthenticated lookups only receive shipment progress.
 */
function toTrackingSummary(order: Order) {
  return {
    id: order.id,
    createdAt: order.createdAt,
    status: order.status,
    estimatedDelivery: order.estimatedDelivery,
    courierName: order.courierName,
    trackingNumber: order.trackingNumber,
    items: order.items.map((item) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    })),
    subtotal: order.subtotal,
    discount: order.discount,
    total: order.total,
    paymentMethod: order.paymentMethod,
    deliveryCity: order.shipping.city,
    hasSlip: Boolean(order.slipUrl),
    redacted: true,
  };
}

/** Customers and guests must never receive internal admin-only notes. */
function toCustomerOrder(order: Order): Order {
  const safe: Order = { ...order };
  delete safe.adminNotes;
  return safe;
}

function handleAuthError(err: unknown) {
  if (err instanceof AuthError) return error(err.message, err.status);
  console.error("Unexpected API error:", err);
  return error("An internal error occurred", 500);
}

export async function POST(request: Request) {
  const attempt = await enforceRateLimit("order-create", request.headers, 10, 10 * 60 * 1000);
  if (!attempt.allowed) {
    return NextResponse.json({ error: "Too many order attempts. Please try again later." }, {
      status: 429, headers: { "Retry-After": String(attempt.retryAfterSeconds) },
    });
  }
  const parsedBody = await readJsonObject(request, 32 * 1024);
  if (!parsedBody.ok) return error(parsedBody.error, parsedBody.status);
  const body = parsedBody.body;

  const rawItems = body.items;
  const shipping = body.shipping as Order["shipping"] | undefined;

  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 20) {
    return error("A cart with 1 to 20 items is required", 400);
  }
  const email = shipping && typeof shipping.email === "string" ? shipping.email.trim() : "";
  if (
    !shipping ||
    typeof shipping.fullName !== "string" ||
    !shipping.fullName.trim() ||
    typeof shipping.email !== "string" ||
    typeof shipping.city !== "string" ||
    !shipping.city.trim() ||
    typeof shipping.address !== "string" ||
    !shipping.address.trim()
  ) {
    return error("A complete shipping address is required", 400);
  }
  if (
    shipping.fullName.trim().length > 120 || email.length > 254 ||
    (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    shipping.address.trim().length > 300 || shipping.city.trim().length > 80 ||
    typeof shipping.phone !== "string" || shipping.phone.length > 40 ||
    typeof shipping.province !== "string" || shipping.province.length > 80 ||
    (shipping.postalCode !== undefined && (typeof shipping.postalCode !== "string" || shipping.postalCode.length > 30)) ||
    (shipping.deliveryNotes !== undefined && (typeof shipping.deliveryNotes !== "string" || shipping.deliveryNotes.length > 500))
  ) {
    return error("One or more shipping fields exceed the allowed format or length", 400);
  }

  const whatsapp =
    typeof body.whatsapp === "string" ? body.whatsapp.trim().slice(0, 40) : "";
  if (whatsapp.replace(/\D/g, "").length < 10) {
    return error("A valid WhatsApp number is required", 400);
  }

  // Never trust client-supplied prices: resolve every line item from the catalog.
  const catalog = await listProducts();
  const items: Order["items"] = [];
  for (const raw of rawItems) {
    if (!raw || typeof raw !== "object") return error("Invalid line item", 400);
    const item = raw as Record<string, unknown>;
    const productId = typeof item.productId === "string" ? item.productId : "";
    const quantity = item.quantity;
    const product = catalog.find(
      (p) => p.id === productId || p.slug === productId
    );

    if (!product) return error(`Unknown product: ${productId}`, 400);
    if (!Number.isInteger(quantity) || (quantity as number) < 1 || (quantity as number) > 10) {
      return error("Quantity must be a whole number between 1 and 10", 400);
    }

    const expansionTier = (item.expansionTier ?? 0) as number;
    if (!VALID_EXPANSION_TIERS.includes(expansionTier as 0 | 1 | 3)) {
      return error("Invalid expansion configuration", 400);
    }
    if (expansionTier > 0 && !product.expandable) {
      return error("This power station cannot be expanded", 400);
    }

    items.push({
      productId: product.id,
      name:
        expansionTier > 0
          ? `${product.name} +${expansionTier} Expansion Pack${expansionTier > 1 ? "s" : ""}`
          : product.name,
      price: product.price + expansionPrice(expansionTier),
      quantity: quantity as number,
      image: product.image,
      expansionTier,
      description: product.description || product.tagline,
      companyName: product.companyName,
      productType: product.productType,
      warranty: product.warranty,
      capacityWh: product.capacityWh,
      continuousOutput: product.continuousOutput,
      surgeCapacity: product.surgeCapacity,
      totalOutlets: product.totalOutlets,
      unitWeight: product.unitWeight,
      images: product.images,
    });
  }

  const paymentMethod = body.paymentMethod;
  // This checkout confirms the order through WhatsApp and does not collect payment.
  if (paymentMethod !== "whatsapp") {
    return error("Orders must be confirmed through WhatsApp", 400);
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount =
    typeof body.promoCode === "string" && body.promoCode.trim().toUpperCase() === "WATTQILA10"
      ? Math.round(subtotal * 0.1)
      : 0;

  const slipUrl = validateSlipDataUrl(body.slipUrl);
  if (body.slipUrl !== undefined && !slipUrl) {
    return error("Invalid payment slip image", 400);
  }

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);

  const session = await getSession(); // guest checkout is allowed

  const newOrder: Order = {
    id: `WQ-${randomInt(100000, 1000000)}`,
    createdAt: new Date().toISOString(),
    status: "Pending Verification",
    items,
    subtotal,
    shippingFee: 0, // Free nationwide delivery across Pakistan
    discount,
    total: subtotal - discount,
    shipping: {
      ...shipping,
      fullName: shipping.fullName.trim(),
      email,
      address: shipping.address.trim(),
      city: shipping.city.trim(),
      province: shipping.province.trim(),
      phone: shipping.phone.trim(),
      postalCode: shipping.postalCode?.trim(),
      deliveryNotes: shipping.deliveryNotes?.trim(),
    },
    paymentMethod,
    paymentReference:
      typeof body.paymentReference === "string" ? body.paymentReference.slice(0, 120) : undefined,
    slipUrl: slipUrl || undefined,
    whatsapp,
    userId: session?.sub, // derive from the signed session, never from the body
    estimatedDelivery: deliveryDate.toLocaleDateString("en-PK", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    history: [
      {
        status: "Pending Verification",
        timestamp: new Date().toISOString(),
        note: "Order placed; waiting for customer confirmation.",
      },
    ],
  };

  try {
    const savedOrder = await createOrder(newOrder);
    const notificationStatus = await sendPendingOrderEmail(savedOrder);
    if (notificationStatus !== "sent") {
      console.warn(`Pending-order email ${notificationStatus} for ${savedOrder.id}`);
    }
    const response = NextResponse.json({
      success: true,
      message: "Order placed successfully",
      order: savedOrder,
      notificationStatus,
    });
    // Lets the guest who placed this order confirm, upload a slip and cancel it
    // without exposing those actions to anyone who merely guesses the order ID.
    response.cookies.set(
      orderCookieName(savedOrder.id),
      createOrderToken(savedOrder.id),
      orderCookieOptions
    );
    return response;
  } catch (err) {
    console.error("Unable to save order:", err);
    return error("Unable to save your order. Please try again.", 500);
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    const session = await getSession();

    // Order-ID lookup stays available to guests, but only as a redacted
    // shipment summary. Full details require either a matching contact detail
    // or an authenticated session that owns the order.
    if (id) {
      const order = await getOrderById(id);
      if (!order) return error("Order not found", 404);

      const verified = await canAccessOrder(order);

      return NextResponse.json({
        order: verified
          ? session?.role === "admin"
            ? order
            : toCustomerOrder(order)
          : toTrackingSummary(order),
      });
    }

    // Everything else (email/phone/customer/all) requires a session.
    if (!session) return error("Authentication required", 401);

    const email = searchParams.get("email");
    const phone = searchParams.get("phone");
    const userId = searchParams.get("userId");

    if (session.role === "admin") {
      if (email || phone || userId) {
        return NextResponse.json({
          orders: await getOrdersByCustomer({
            email: email || undefined,
            phone: phone || undefined,
            userId: userId || undefined,
          }),
        });
      }
      return NextResponse.json({ orders: await getOrders() });
    }

    // Customers can only see orders tied to their account. Matching by email
    // would also expose guest orders placed with the same address.
    const ownOrders = await getOrdersByCustomer({ userId: session.sub });
    return NextResponse.json({ orders: ownOrders.map(toCustomerOrder) });
  } catch (err) {
    return handleAuthError(err);
  }
}

export async function PATCH(request: Request) {
  try {
    await requireAdmin();

    const parsedBody = await readJsonObject(request, 16 * 1024);
    if (!parsedBody.ok) return error(parsedBody.error, parsedBody.status);
    const body = parsedBody.body;

    const id = typeof body.id === "string" ? body.id : "";
    if (!id) return error("Order ID is required", 400);

    const validStatuses = [
      "Pending Verification",
      "Processing",
      "Dispatched",
      "Delivered",
      "Confirmed",
      "Done",
      "Cancelled",
    ];
    if (typeof body.status === "string" && !validStatuses.includes(body.status)) {
      return error("Invalid order status", 400);
    }

    const updated = await updateOrder(id, {
      ...(typeof body.status === "string" && { status: body.status as Order["status"] }),
      ...(typeof body.trackingNumber === "string" && { trackingNumber: body.trackingNumber.slice(0, 120) }),
      ...(typeof body.courierName === "string" && { courierName: body.courierName.slice(0, 120) }),
      ...(typeof body.adminNotes === "string" && { adminNotes: body.adminNotes.slice(0, 500) }),
    });

    if (!updated) return error("Order not found", 404);

    return NextResponse.json({
      success: true,
      message: "Order updated successfully",
      order: updated,
    });
  } catch (err) {
    return handleAuthError(err);
  }
}
