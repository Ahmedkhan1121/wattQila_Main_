import { describe, expect, it } from "vitest";
import { rateLimit } from "@/lib/rateLimit";

describe("process-local rate limiter", () => {
  it("allows the configured number of attempts and blocks the next one", () => {
    const key = `test:${crypto.randomUUID()}`;
    expect(rateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(rateLimit(key, 2, 60_000).allowed).toBe(true);
    const blocked = rateLimit(key, 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });
});
