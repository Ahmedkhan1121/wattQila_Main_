/** Client-safe price formatting shared by storefront, admin and WhatsApp copy. */
export function formatPKR(value: number): string {
  return `PKR ${Math.round(Number(value) || 0).toLocaleString("en-PK")}`;
}
