import { describe, expect, it } from "vitest";
import {
  isValidEmail,
  isValidWhatsApp,
  normalizeWhatsappNumber,
  sanitizeImage,
  whatsappLink,
} from "@/lib/validation";

describe("shared validation and WhatsApp helpers", () => {
  it("accepts ordinary email addresses and rejects malformed ones", () => {
    expect(isValidEmail("buyer@example.com")).toBe(true);
    expect(isValidEmail("buyer@localhost")).toBe(false);
  });

  it("normalizes Pakistani WhatsApp numbers", () => {
    expect(isValidWhatsApp("0312 3456789")).toBe(true);
    expect(normalizeWhatsappNumber("03123456789")).toBe("923123456789");
  });

  it("allows only approved image URL schemes", () => {
    expect(sanitizeImage("/images/product.webp")).toBe("/images/product.webp");
    expect(sanitizeImage("javascript:alert(1)")).toBeNull();
  });

  it("encodes message content in WhatsApp links", () => {
    const url = new URL(whatsappLink("Order WQ-123", "03123456789"));
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/923123456789");
    expect(url.searchParams.get("text")).toBe("Order WQ-123");
  });
});
