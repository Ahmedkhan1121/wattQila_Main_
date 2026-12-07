import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/session";

describe("password utilities", () => {
  it("hashes passwords asynchronously and verifies only the matching password", async () => {
    const encoded = await hashPassword("a-strong-test-password");
    expect(encoded).toMatch(/^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/);
    await expect(verifyPassword("a-strong-test-password", encoded)).resolves.toBe(true);
    await expect(verifyPassword("incorrect-password", encoded)).resolves.toBe(false);
  });
});
