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
import { enforceRateLimit } from "@/lib/rateLimit";
import { readJsonObject } from "@/lib/requestBody";
import {
  getOrders,
  getOrderById,
  getOrdersByCustomer,
  createOrder,
  updateOrder,
  getUserById,
  transitionOrderStatus,
} from "@/lib/storage";
import { normalizeOrderStatus, WORKFLOW_ORDER_STATUSES } from "@/lib/orderWorkflow";
import { sendPendingOrderEmail } from "@/lib/orderNotification";

export const runtime = "nodejs";

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

/**
 * Public tracking by order ID must not disclose the customer's address,
 * contact details, payment reference or internal notes. Order IDs are short
 * and enumerable, so unauthenticated lookups only receive order status.
 */
function toTrackingSummary(order: Order) {
  return {
    id: order.id,
    createdAt: order.createdAt,
    status: normalizeOrderStatus(order).status,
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
  const isDraft = body.intent === "draft";
  const shippingInput = body.shipping as Partial<Order["shipping"]> | undefined;
  const session = await getSession();
  if (!session || session.role !== "customer") {
    return error("Please sign in or register before placing an order", 401);
  }
  const customer = await getUserById(session.sub);
  if (!customer) return error("Customer account not found", 401);
  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 20) {
    return error("A cart with 1 to 20 items is required", 400);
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

  const profileShipping = customer.defaultShipping || {};
  const shipping: Order["shipping"] = {
    fullName: typeof shippingInput?.fullName === "string" ? shippingInput.fullName.trim() : customer.name.trim(),
    email: typeof shippingInput?.email === "string" ? shippingInput.email.trim().toLowerCase() : customer.email.trim().toLowerCase(),
    phone: typeof shippingInput?.phone === "string" ? shippingInput.phone.trim() : customer.phone.trim(),
    address: typeof shippingInput?.address === "string" ? shippingInput.address.trim() : profileShipping.address?.trim() || "",
    city: typeof shippingInput?.city === "string" ? shippingInput.city.trim() : profileShipping.city?.trim() || "",
    province: typeof shippingInput?.province === "string" ? shippingInput.province.trim() : profileShipping.province?.trim() || "",
    postalCode: typeof shippingInput?.postalCode === "string" ? shippingInput.postalCode.trim() : profileShipping.postalCode?.trim() || "",
  };
  const orderName = shipping.fullName;
  const email = shipping.email;
  const orderPhone = shipping.phone;
  if (!isDraft && (!orderName || !email || !orderPhone || !shipping.city || !shipping.address)) {
    return error("A contact address is required", 400);
  }
  if (
    orderName.length > 120 || email.length > 254 ||
    (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    (orderPhone && (orderPhone.replace(/\D/g, "").length < 7 || orderPhone.length > 24)) ||
    shipping.address.length > 300 || shipping.city.length > 80 ||
    shipping.province.length > 80 || (shipping.postalCode || "").length > 30
  ) {
    return error("One or more contact address fields exceed the allowed format or length", 400);
  }
  const whatsapp = orderPhone;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount =
    typeof body.promoCode === "string" && body.promoCode.trim().toUpperCase() === "WATTQILA10"
      ? Math.round(subtotal * 0.1)
      : 0;

  const slipUrl = validateSlipDataUrl(body.slipUrl);
  if (body.slipUrl !== undefined && !slipUrl) {
    return error("Invalid payment slip image", 400);
  }

  const checkoutKey = typeof body.checkoutKey === "string" ? body.checkoutKey.slice(0, 100) : undefined;
  if (isDraft && !checkoutKey) return error("Checkout session key is required", 400);

  if (isDraft && checkoutKey) {
    const prior = (await getOrdersByCustomer({ userId: session.sub })).find(
      (order) => order.checkoutKey === checkoutKey && order.status === "Pending" && order.checkoutDraft
    );
    if (prior) {
      const response = NextResponse.json({ success: true, message: "Pending checkout already saved", order: prior });
      response.cookies.set(orderCookieName(prior.id), createOrderToken(prior.id), orderCookieOptions);
      return response;
    }
  }

  const newOrder: Order = {
    id: `WQ-${randomInt(100000, 1000000)}`,
    createdAt: new Date().toISOString(),
    status: "Pending",
    items,
    subtotal,
    shippingFee: 0,
    discount,
    total: subtotal - discount,
    shipping: {
      ...shipping,
      fullName: orderName,
      email,
      address: shipping.address,
      city: shipping.city,
      province: shipping.province,
      phone: orderPhone,
      postalCode: shipping.postalCode,
    },
    paymentMethod,
    paymentReference:
      typeof body.paymentReference === "string" ? body.paymentReference.slice(0, 120) : undefined,
    slipUrl: slipUrl || undefined,
    whatsapp,
    userId: session.sub,
    checkoutKey,
    checkoutDraft: isDraft,
    history: [
      {
        status: "Pending",
        timestamp: new Date().toISOString(),
        note: "Order placed; waiting for customer confirmation.",
      },
    ],
  };

  try {
    let savedOrder: Order;
    const existingId = typeof body.orderId === "string" ? body.orderId : "";
    if (existingId && !isDraft) {
      const existing = await getOrderById(existingId);
      if (!existing || existing.userId !== session.sub) return error("Checkout order not found", 404);
      if (existing.status !== "Pending" || !existing.checkoutDraft) return error("Checkout order can no longer be edited", 409);
      const updated = await updateOrder(existing.id, {
        ...newOrder,
        id: existing.id,
        createdAt: existing.createdAt,
        history: existing.history,
        checkoutKey: existing.checkoutKey,
        checkoutDraft: false,
      });
      if (!updated) return error("Checkout order not found", 404);
      savedOrder = updated;
    } else {
      savedOrder = await createOrder(newOrder);
    }
    if (!existingId || isDraft) {
      const delivery = await sendPendingOrderEmail(savedOrder, "Pending");
      if (delivery === "failed") console.error("Pending order email delivery failed");
    }
    const response = NextResponse.json({
      success: true,
      message: isDraft ? "Checkout saved as pending" : "Order placed successfully",
      order: savedOrder,
    });
    // Lets the signed-in customer who placed this order confirm or cancel it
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
    // limited order summary. Full details require either a matching contact detail
    // or an authenticated session that owns the order.
    if (id) {
      const order = await getOrderById(id);
      if (!order) return error("Order not found", 404);

      const verified = await canAccessOrder(order);

      const normalized = normalizeOrderStatus(order);
      return NextResponse.json({
        order: verified
          ? session?.role === "admin"
            ? normalized
            : toCustomerOrder(normalized)
          : toTrackingSummary(normalized),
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
          orders: (await getOrdersByCustomer({
            email: email || undefined,
            phone: phone || undefined,
            userId: userId || undefined,
          })).map(normalizeOrderStatus),
        });
      }
      return NextResponse.json({ orders: (await getOrders()).map(normalizeOrderStatus) });
    }

    // Customers can only see orders tied to their account. Matching by email
    // would also expose guest orders placed with the same address.
    const ownOrders = await getOrdersByCustomer({ userId: session.sub });
    return NextResponse.json({ orders: ownOrders.map((order) => toCustomerOrder(normalizeOrderStatus(order))) });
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

    if (typeof body.status === "string" && !WORKFLOW_ORDER_STATUSES.includes(body.status as (typeof WORKFLOW_ORDER_STATUSES)[number])) {
      return error("Invalid order status", 400);
    }

    if (typeof body.status === "string") {
      const result = await transitionOrderStatus(id, body.status as (typeof WORKFLOW_ORDER_STATUSES)[number], {
        adminNotes: typeof body.adminNotes === "string" ? body.adminNotes.slice(0, 500) : undefined,
        note: `Admin changed order status to ${body.status}`,
      });
      if (!result.order) return error("Order not found", 404);
      if (result.conflict) return error("This order cannot move to that status", 409);
      return NextResponse.json({ success: true, message: "Order status updated", order: normalizeOrderStatus(result.order) });
    }

    const updated = await updateOrder(id, {
      ...(typeof body.adminNotes === "string" && { adminNotes: body.adminNotes.slice(0, 500) }),
    });

    if (!updated) return error("Order not found", 404);

    return NextResponse.json({
      success: true,
      message: "Order updated successfully",
      order: normalizeOrderStatus(updated),
    });
  } catch (err) {
    return handleAuthError(err);
  }
}
