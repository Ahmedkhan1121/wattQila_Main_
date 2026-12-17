import { Order } from "@/types";
import { formatPKR } from "@/lib/format";
import { sendMail, type MailDeliveryResult } from "@/lib/mailer";
import { normalizeOrderStatus } from "@/lib/orderWorkflow";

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
export function buildPendingOrderEmail(order: Order, status: "Pending" | "Pending Confirmation" = "Pending"): PendingOrderEmail {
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
    `${status === "Pending" ? "New pending checkout" : "WhatsApp handoff awaiting confirmation"}: ${order.id}`,
    `Placed: ${createdAt}`,
    "",
    "CUSTOMER DETAILS",
    `Name: ${order.shipping.fullName || "Not provided yet"}`,
    `Phone: ${order.shipping.phone || "Not provided"}`,
    `WhatsApp: ${order.whatsapp || "Not provided yet"}`,
    ...(order.shipping.email ? [`Email: ${order.shipping.email}`] : []),
    `Address: ${address || "Not provided yet"}`,
    "",
    "ORDER DETAILS",
    ...products.map((item) => `${item.name} — Qty ${item.quantity} × ${item.unitPrice} = ${item.lineTotal}`),
    `Subtotal: ${formatPKR(order.subtotal)}`,
    ...(order.discount ? [`Discount: -${formatPKR(order.discount)}`] : []),
    `Order total: ${formatPKR(order.total)}`,
    "",
    `Status: ${status}${status === "Pending" ? " — customer has not completed checkout details" : " — WhatsApp handoff opened; admin confirmation is still required"}`,
  ].join("\n");

  const productRows = products.map((item) => `
    <tr>
      <td style="padding:10px;border-bottom:1px solid #e5e7eb">${escapeHtml(item.name)}</td>
      <td style="padding:10px;text-align:center;border-bottom:1px solid #e5e7eb">${item.quantity}</td>
      <td style="padding:10px;text-align:right;border-bottom:1px solid #e5e7eb">${escapeHtml(item.unitPrice)}</td>
      <td style="padding:10px;text-align:right;border-bottom:1px solid #e5e7eb">${escapeHtml(item.lineTotal)}</td>
    </tr>`).join("");

  const detailRows = [
    ["Name", order.shipping.fullName || "Not provided yet"],
    ["Phone", order.shipping.phone || "Not provided"],
    ["WhatsApp", order.whatsapp || "Not provided yet"],
    ...(order.shipping.email ? [["Email", order.shipping.email]] : []),
    ["Address", address || "Not provided yet"],
  ].map(([label, value]) => `
    <tr><th style="padding:7px 12px;text-align:left;color:#6b7280;font-weight:500">${escapeHtml(label)}</th>
    <td style="padding:7px 12px;color:#111827">${escapeHtml(value)}</td></tr>`).join("");

  const html = `<!doctype html><html><body style="margin:0;background:#f6f7f4;font-family:Arial,sans-serif;color:#191c1b">
    <main style="max-width:680px;margin:24px auto;padding:24px;background:#fff;border:1px solid #e5e7eb;border-radius:12px">
      <p style="font-size:12px;font-weight:bold;letter-spacing:1px;color:#4d6700">WATTQILA · ORDER FOLLOW-UP</p>
      <h1 style="font-size:24px;margin:8px 0">${status === "Pending" ? "Pending checkout" : "Pending Confirmation"} ${escapeHtml(order.id)}</h1>
      <p style="color:#6b7280">Placed ${escapeHtml(createdAt)} · ${status === "Pending" ? "Customer has not completed checkout details yet" : "WhatsApp handoff opened; admin confirmation is still required"}</p>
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
      <p style="margin-top:24px;padding:12px;background:#f7ffe6;border-radius:8px">${status === "Pending" ? "This order was saved when checkout opened. Contact details may not be complete yet." : "Opening WhatsApp does not prove the message was sent. Confirm only after speaking with the customer."}</p>
    </main></body></html>`;

  return { subject: `${status} order ${order.id} — customer follow-up`, text, html };
}

export type OrderNotificationResult = MailDeliveryResult;

/** One nightly digest with separate Pending and Pending Confirmation tables. */
export function buildPendingOrdersDigest(orders: Order[], date: string): PendingOrderEmail {
  const pending = orders.filter((order) => normalizeOrderStatus(order).status === "Pending");
  const awaiting = orders.filter((order) => normalizeOrderStatus(order).status === "Pending Confirmation");
  const groups = [
    { title: "Pending — checkout started, WhatsApp not opened", rows: pending },
    { title: "Pending Confirmation — WhatsApp handoff opened, awaiting admin review", rows: awaiting },
  ];
  const timestamp = (value: string) => new Date(value).toLocaleString("en-PK", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi",
  });
  const orderDetails = (order: Order) => {
    const address = [order.shipping.address, order.shipping.city, order.shipping.province, order.shipping.postalCode].filter(Boolean).join(", ");
    const items = order.items.map((item) => `${item.name} × ${item.quantity}`).join("; ");
    return { address, items, status: normalizeOrderStatus(order).status };
  };
  const htmlGroups = groups.map(({ title, rows }) => `
    <h2 style="font-size:18px;margin:28px 0 10px">${escapeHtml(title)} (${rows.length})</h2>
    ${rows.length ? `<table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr style="background:#f3f4f1"><th style="padding:9px;text-align:left">Order / Time</th><th style="padding:9px;text-align:left">Customer / Contact</th><th style="padding:9px;text-align:left">Products</th><th style="padding:9px;text-align:left">Address</th><th style="padding:9px;text-align:right">Total</th></tr></thead><tbody>${rows.map((order) => {
      const details = orderDetails(order);
      return `<tr><td style="padding:9px;border-bottom:1px solid #e5e7eb"><strong>${escapeHtml(order.id)}</strong><br>${escapeHtml(timestamp(order.createdAt))}<br>${escapeHtml(details.status)}</td><td style="padding:9px;border-bottom:1px solid #e5e7eb">${escapeHtml(order.shipping.fullName)}<br>${escapeHtml(order.shipping.email || "No email")}<br>Phone / WhatsApp: ${escapeHtml(order.whatsapp || order.shipping.phone || "Not provided")}</td><td style="padding:9px;border-bottom:1px solid #e5e7eb">${escapeHtml(details.items)}</td><td style="padding:9px;border-bottom:1px solid #e5e7eb">${escapeHtml(details.address || "Not provided")}</td><td style="padding:9px;text-align:right;border-bottom:1px solid #e5e7eb">${escapeHtml(formatPKR(order.total))}</td></tr>`;
    }).join("")}</tbody></table>` : `<p style="color:#6b7280">No orders in this status.</p>`}`).join("");
  const textGroups = groups.map(({ title, rows }) => [
    `${title} (${rows.length})`,
    ...(rows.length ? rows.flatMap((order) => {
      const details = orderDetails(order);
      return [
        `${order.id} | ${details.status} | ${timestamp(order.createdAt)}`,
        `Customer: ${order.shipping.fullName} | Email: ${order.shipping.email || "Not provided"} | Phone/WhatsApp: ${order.whatsapp || order.shipping.phone || "Not provided"}`,
        `Address: ${details.address || "Not provided"}`,
        `Products: ${details.items}`,
        `Total: ${formatPKR(order.total)}`,
        "",
      ];
    }) : ["No orders."]),
  ].join("\n")).join("\n\n");
  return {
    subject: `WATTQILA pending orders digest — ${date} (${pending.length + awaiting.length})`,
    text: `WATTQILA DAILY ORDER DIGEST — ${date}\n\n${textGroups}`,
    html: `<!doctype html><html><body style="margin:0;background:#f6f7f4;font-family:Arial,sans-serif;color:#191c1b"><main style="max-width:1000px;margin:24px auto;padding:24px;background:#fff;border:1px solid #e5e7eb;border-radius:12px"><p style="font-size:12px;font-weight:bold;letter-spacing:1px;color:#4d6700">WATTQILA · DAILY ORDER FOLLOW-UP</p><h1 style="font-size:24px;margin:8px 0">Pending orders — ${escapeHtml(date)}</h1><p style="color:#6b7280">${pending.length} Pending · ${awaiting.length} Pending Confirmation</p>${htmlGroups}</main></body></html>`,
  };
}

function getSiteUrl(): URL | null {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || process.env.AUTH_URL;
  if (!configured) return null;
  try {
    const url = new URL(configured);
    if (url.protocol !== "https:" && process.env.NODE_ENV === "production") return null;
    if (url.protocol !== "https:" && url.hostname !== "localhost") return null;
    return url;
  } catch {
    return null;
  }
}

/** Roman Urdu registration confirmation. This does not verify or block login. */
export async function sendWelcomeEmail(email: string, name: string): Promise<MailDeliveryResult> {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return "not_configured";
  const loginUrl = new URL("/account/login", siteUrl).toString();
  const safeName = escapeHtml(name);
  const safeUrl = escapeHtml(loginUrl);
  return sendMail({
    to: email,
    subject: "WATTQILA mein aapka account register ho gaya",
    text: `Assalam-o-alaikum ${name},\n\nWATTQILA par account register karne ka shukriya. Aapka account kamyabi se register ho gaya hai.\n\nAb aap apne email aur password se login karke hamare power stations explore kar sakte hain aur apne orders manage kar sakte hain.\n\nLogin karein: ${loginUrl}\n\nAgar aap ne yeh account khud create nahi kiya, to is email ko nazarandaz karein ya hamari support team se rabta karein.\n\nThank you,\nWATTQILA Team\nHelpline: 03138869009`,
    html: `<!doctype html><html lang="ur"><body style="margin:0;background:#f4f6f1;font-family:Arial,sans-serif;color:#191c1b"><main style="max-width:600px;margin:28px auto;padding:32px 28px;background:#fff;border:1px solid #e3e6df;border-radius:16px"><p style="font-size:12px;font-weight:bold;letter-spacing:1.5px;color:#4d6700">WATTQILA</p><h1 style="font-size:24px;line-height:1.35;margin:20px 0 12px">Assalam-o-alaikum ${safeName},</h1><p style="font-size:15px;line-height:1.8">WATTQILA par account register karne ka shukriya. Aapka account kamyabi se register ho gaya hai.</p><p style="font-size:15px;line-height:1.8">Ab aap apne email aur password se login karke hamare power stations explore kar sakte hain aur apne orders manage kar sakte hain.</p><p style="margin:26px 0"><a href="${safeUrl}" style="display:inline-block;padding:13px 22px;border-radius:8px;background:#bcf511;color:#151f00;text-decoration:none;font-weight:bold">WATTQILA par login karein</a></p><p style="font-size:13px;line-height:1.7;color:#626762">Agar aap ne yeh account khud create nahi kiya, to is email ko nazarandaz karein ya hamari support team se rabta karein.</p><p style="font-size:14px;line-height:1.8;margin-top:28px">Thank you,<br><strong>WATTQILA Team</strong><br>Helpline: <a href="tel:+923138869009" style="color:#4d6700">03138869009</a></p></main></body></html>`,
  });
}

/** Sends a short-lived, single-use password reset link through configured SMTP. */
export async function sendPasswordResetEmail(email: string, name: string, token: string): Promise<MailDeliveryResult> {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return "not_configured";
  const resetUrl = new URL(`/account/reset-password?token=${encodeURIComponent(token)}`, siteUrl).toString();
  const safeName = escapeHtml(name);
  const safeUrl = escapeHtml(resetUrl);
  return sendMail({
    to: email,
    subject: "WATTQILA password reset link",
    text: `Assalam-o-alaikum ${name},\n\nAapke WATTQILA account ke liye password reset ki request mili hai. Naya password set karne ke liye is link par click karein. Yeh link 30 minute tak valid hai aur sirf ek martaba use ho sakta hai:\n${resetUrl}\n\nAgar aap ne yeh request nahi ki, to is email ko nazarandaz karein. Aapka maujooda password tab tak nahi badlega jab tak aap reset link use na karein.\n\nThank you,\nWATTQILA Team\nHelpline: 03138869009`,
    html: `<!doctype html><html lang="ur"><body style="margin:0;background:#f4f6f1;font-family:Arial,sans-serif;color:#191c1b"><main style="max-width:600px;margin:28px auto;padding:32px 28px;background:#fff;border:1px solid #e3e6df;border-radius:16px"><p style="font-size:12px;font-weight:bold;letter-spacing:1.5px;color:#4d6700">WATTQILA ACCOUNT SECURITY</p><h1 style="font-size:24px;line-height:1.35;margin:20px 0 12px">Assalam-o-alaikum ${safeName},</h1><p style="font-size:15px;line-height:1.8">Aapke WATTQILA account ke liye password reset ki request mili hai. Naya password set karne ke liye neeche diye gaye button par click karein.</p><p style="margin:26px 0"><a href="${safeUrl}" style="display:inline-block;padding:13px 22px;border-radius:8px;background:#bcf511;color:#151f00;text-decoration:none;font-weight:bold">Naya password set karein</a></p><p style="font-size:13px;line-height:1.7;color:#626762">Yeh link 30 minute tak valid hai aur sirf ek martaba use ho sakta hai. Agar aap ne yeh request nahi ki, to is email ko nazarandaz karein. Aapka maujooda password tab tak nahi badlega jab tak aap reset link use na karein.</p><p style="font-size:14px;line-height:1.8;margin-top:28px">Thank you,<br><strong>WATTQILA Team</strong><br>Helpline: <a href="tel:+923138869009" style="color:#4d6700">03138869009</a></p></main></body></html>`,
  });
}

/** Sends a pending-order alert to the configured operations inbox. */
export async function sendPendingOrderEmail(order: Order, status: "Pending" | "Pending Confirmation" = "Pending"): Promise<OrderNotificationResult> {
  const recipient = process.env.ORDER_NOTIFICATION_EMAIL?.trim();
  if (!recipient) return "not_configured";

  const email = buildPendingOrderEmail(order, status);
  return sendMail({ to: recipient, ...email });
}

export async function sendPendingOrdersDigest(orders: Order[], date: string): Promise<OrderNotificationResult> {
  const recipient = process.env.ORDER_NOTIFICATION_EMAIL?.trim();
  if (!recipient) return "not_configured";
  return sendMail({ to: recipient, ...buildPendingOrdersDigest(orders, date) });
}
