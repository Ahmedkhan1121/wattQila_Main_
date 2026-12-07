import { Order } from "@/types";
import { formatPKR } from "@/lib/format";

export interface PendingOrderEmail {
  subject: string;
  text: string;
  html: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Builds the admin follow-up email for a newly placed pending order. */
export function buildPendingOrderEmail(order: Order): PendingOrderEmail {
  const products = order.items.map((item) => ({
    name: item.name,
    quantity: item.quantity,
    unitPrice: formatPKR(item.price),
    lineTotal: formatPKR(item.price * item.quantity),
  }));
  const address = [
    order.shipping.address,
    order.shipping.city,
    order.shipping.province,
    order.shipping.postalCode,
  ].filter(Boolean).join(", ");
  const createdAt = new Date(order.createdAt).toLocaleString("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Karachi",
  });

  const text = [
    `New pending order: ${order.id}`,
    `Placed: ${createdAt}`,
    "",
    "CUSTOMER DETAILS",
    `Name: ${order.shipping.fullName}`,
    `Phone: ${order.shipping.phone || "Not provided"}`,
    `WhatsApp: ${order.whatsapp}`,
    ...(order.shipping.email ? [`Email: ${order.shipping.email}`] : []),
    `Address: ${address}`,
    ...(order.shipping.deliveryNotes ? [`Delivery notes: ${order.shipping.deliveryNotes}`] : []),
    "",
    "ORDER DETAILS",
    ...products.map((item) => `${item.name} — Qty ${item.quantity} × ${item.unitPrice} = ${item.lineTotal}`),
    `Subtotal: ${formatPKR(order.subtotal)}`,
    ...(order.discount ? [`Discount: -${formatPKR(order.discount)}`] : []),
    `Order total: ${formatPKR(order.total)}`,
    "",
    "Status: Pending customer confirmation",
  ].join("\n");

  const productRows = products.map((item) => `
    <tr>
      <td style="padding:10px;border-bottom:1px solid #e5e7eb">${escapeHtml(item.name)}</td>
      <td style="padding:10px;text-align:center;border-bottom:1px solid #e5e7eb">${item.quantity}</td>
      <td style="padding:10px;text-align:right;border-bottom:1px solid #e5e7eb">${escapeHtml(item.unitPrice)}</td>
      <td style="padding:10px;text-align:right;border-bottom:1px solid #e5e7eb">${escapeHtml(item.lineTotal)}</td>
    </tr>`).join("");

  const detailRows = [
    ["Name", order.shipping.fullName],
    ["Phone", order.shipping.phone || "Not provided"],
    ["WhatsApp", order.whatsapp],
    ...(order.shipping.email ? [["Email", order.shipping.email]] : []),
    ["Address", address],
    ...(order.shipping.deliveryNotes ? [["Delivery notes", order.shipping.deliveryNotes]] : []),
  ].map(([label, value]) => `
    <tr><th style="padding:7px 12px;text-align:left;color:#6b7280;font-weight:500">${escapeHtml(label)}</th>
    <td style="padding:7px 12px;color:#111827">${escapeHtml(value)}</td></tr>`).join("");

  const html = `<!doctype html><html><body style="margin:0;background:#f6f7f4;font-family:Arial,sans-serif;color:#191c1b">
    <main style="max-width:680px;margin:24px auto;padding:24px;background:#fff;border:1px solid #e5e7eb;border-radius:12px">
      <p style="font-size:12px;font-weight:bold;letter-spacing:1px;color:#4d6700">WATTQILA · ORDER FOLLOW-UP</p>
      <h1 style="font-size:24px;margin:8px 0">Pending order ${escapeHtml(order.id)}</h1>
      <p style="color:#6b7280">Placed ${escapeHtml(createdAt)} · Waiting for customer confirmation</p>
      <h2 style="font-size:17px;margin:24px 0 8px">Customer details</h2>
      <table style="width:100%;border-collapse:collapse">${detailRows}</table>
      <h2 style="font-size:17px;margin:24px 0 8px">Order details</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <thead><tr style="background:#f6f7f4"><th style="padding:10px;text-align:left">Product</th><th>Qty</th><th style="text-align:right">Unit price</th><th style="text-align:right">Line total</th></tr></thead>
        <tbody>${productRows}</tbody>
      </table>
      <p style="text-align:right;color:#6b7280">Subtotal: ${escapeHtml(formatPKR(order.subtotal))}</p>
      ${order.discount ? `<p style="text-align:right;color:#4d6700">Discount: -${escapeHtml(formatPKR(order.discount))}</p>` : ""}
      <p style="text-align:right;font-size:18px;font-weight:bold">Order total: ${escapeHtml(formatPKR(order.total))}</p>
      <p style="margin-top:24px;padding:12px;background:#f7ffe6;border-radius:8px">Follow up with the customer on WhatsApp when convenient.</p>
    </main></body></html>`;

  return { subject: `Pending order ${order.id} — customer follow-up`, text, html };
}

export type OrderNotificationResult = "sent" | "not_configured" | "failed";

/** Sends a short lived password reset link with the same configured mail provider. */
export async function sendPasswordResetEmail(email: string, name: string, token: string): Promise<OrderNotificationResult> {
  const provider = process.env.ORDER_EMAIL_PROVIDER;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_EMAIL_FROM;
  const baseUrl = process.env.AUTH_URL || process.env.NEXT_PUBLIC_SITE_URL;
  if (provider !== "resend" || !apiKey || !from || !baseUrl) return "not_configured";

  try {
    const url = new URL(`/account/reset-password?token=${encodeURIComponent(token)}`, baseUrl).toString();
    const safeName = escapeHtml(name);
    const safeUrl = escapeHtml(url);
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "Reset your WATTQILA password",
        text: `Hello ${name},\n\nUse this link to reset your password. It expires in 30 minutes and can be used once:\n${url}\n\nIf you did not request this, ignore this email.`,
        html: `<p>Hello ${safeName},</p><p>Use the link below to reset your password. It expires in 30 minutes and can be used once.</p><p><a href="${safeUrl}">Reset password</a></p><p>If you did not request this, ignore this email.</p>`,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

/** Sends a pending-order alert through Resend when server credentials are set. */
export async function sendPendingOrderEmail(order: Order): Promise<OrderNotificationResult> {
  const provider = process.env.ORDER_EMAIL_PROVIDER;
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.ORDER_NOTIFICATION_EMAIL;
  const from = process.env.ORDER_EMAIL_FROM;

  if (provider !== "resend" || !apiKey || !recipient || !from) return "not_configured";

  try {
    const email = buildPendingOrderEmail(order);
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(8_000),
    });

    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
