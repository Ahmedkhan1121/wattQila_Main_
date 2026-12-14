import { formatPKR } from "@/lib/format";
import { normalizeWhatsappNumber, whatsappLink } from "@/lib/validation";
import { Order } from "@/types";

/** Official WATTQILA WhatsApp desk used for customer order confirmations. */
export const BUSINESS_WHATSAPP = "03138869009";

/** Pure (client-safe) order handoff message builder. */
export function buildOrderMessage(order: Order): string {
  const lines: string[] = [
    "WATTQILA Order WhatsApp Handoff",
    `Order ID: ${order.id}`,
    `Customer: ${order.shipping.fullName}`,
    `WhatsApp: ${order.whatsapp}`,
    `Phone: ${order.shipping.phone || "Not provided"}`,
    `Address: ${order.shipping.address}`,
    `City: ${order.shipping.city}, ${order.shipping.province}`,
  ];
  if (order.shipping.email) lines.splice(5, 0, `Email: ${order.shipping.email}`);
  if (order.shipping.postalCode) lines.push(`Postal Code: ${order.shipping.postalCode}`);

  lines.push("", "Products:");
  order.items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.name} x ${item.quantity}`);
    if (item.description) lines.push(`   Description: ${item.description}`);
    if (item.companyName) lines.push(`   Company: ${item.companyName}`);
    if (item.productType) lines.push(`   Product Type: ${item.productType}`);
    if (item.warranty) lines.push(`   Warranty: ${item.warranty}`);
    if (item.capacityWh) lines.push(`   Battery Capacity: ${item.capacityWh}Wh`);
    if (item.continuousOutput) lines.push(`   Continuous Output: ${item.continuousOutput}W`);
    if (item.surgeCapacity) lines.push(`   Surge Capacity: ${item.surgeCapacity}W`);
    if (item.totalOutlets) lines.push(`   Total Outlets: ${item.totalOutlets}`);
    if (item.unitWeight) lines.push(`   Unit Weight: ${item.unitWeight}kg`);
    if (item.expansionTier) lines.push(`   Expansion Packs: ${item.expansionTier}`);
    lines.push(`   Unit Price: ${formatPKR(item.price)}`);
    if (item.images?.length) lines.push(`   Images: ${item.images.join(", ")}`);
  });

  lines.push(
    "",
    `Subtotal: ${formatPKR(order.subtotal)}`,
    `Total: ${formatPKR(order.total)}`,
    `Payment: ${order.paymentMethod === "whatsapp" ? "To be arranged with WATTQILA" : order.paymentMethod.replace("_", " ")}`,
    `Current Status: ${order.status}`,
    "Note: Opening this message does not confirm the order; the WATTQILA team will confirm it after speaking with the customer."
  );
  return lines.join("\n");
}

/**
 * Customer-facing confirmation link. The prefilled message is sent to the
 * WATTQILA desk; the customer's WhatsApp number stays inside the message body.
 */
export function orderWhatsappLink(order: Order): string {
  return whatsappLink(buildOrderMessage(order), BUSINESS_WHATSAPP);
}

/**
 * Best number for admin-to-customer contact. Legacy seeded orders stored our
 * own desk number in `whatsapp`; for those, fall back to the customer's phone.
 */
export function customerWhatsappNumber(order: Order): string {
  const stored = order.whatsapp?.trim() || "";
  const phone = order.shipping.phone?.trim() || "";
  const isBusinessNumber =
    Boolean(stored) &&
    normalizeWhatsappNumber(stored) === normalizeWhatsappNumber(BUSINESS_WHATSAPP);

  if (stored && !isBusinessNumber) return stored;
  return phone || stored;
}

/** Prefilled message an admin can send to ask a customer to confirm a pending order. */
export function buildAdminConfirmationRequestMessage(order: Order): string {
  const details = buildOrderMessage(order)
    .split("\n")
    .filter(
      (line) =>
        !line.startsWith("WATTQILA Order WhatsApp Handoff") &&
        !line.startsWith("Current Status:")
    );

  return [
    "Order Confirmation Request - WATTQILA",
    `Assalam o Alaikum ${order.shipping.fullName},`,
    `Aap ka order ${order.id} confirmation ka intezaar kar raha hai.`,
    'Agar order confirm hai to isi chat par "CONFIRM" reply kar dein.',
    "",
    ...details,
  ].join("\n");
}

/** Admin-facing shortcut that opens a chat with the customer who placed the order. */
export function customerWhatsappLink(order: Order): string {
  const number = customerWhatsappNumber(order);
  if (!number) return "";

  const message =
    order.status === "Pending" || order.status === "Pending Confirmation"
      ? buildAdminConfirmationRequestMessage(order)
      : [
          `Hi ${order.shipping.fullName}, this is WATTQILA regarding your order ${order.id}.`,
          `Current status: ${order.status}.`,
          "Please reply here if you need any update.",
        ].join("\n");

  return whatsappLink(message, number);
}
