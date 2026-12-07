import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";

test("public products API returns a product collection", async ({ request }) => {
  const response = await request.get("/api/products");
  expect(response.status()).toBe(200);
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response.headers()["x-frame-options"]).toBe("DENY");
  const body = await response.json();
  expect(Array.isArray(body.products)).toBe(true);
});

test("health endpoint reports database connectivity without exposing details", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ status: "ok" });
  expect(response.headers()["cache-control"]).toContain("no-store");
});

test("product lookup treats SQL-shaped input as a literal value", async ({ request }) => {
  const response = await request.get(`/api/products?slug=${encodeURIComponent("' OR '1'='1")}`);
  expect(response.status()).toBe(404);
  expect(await response.json()).toMatchObject({ error: "Product not found" });
});

test("order tracking treats SQL-shaped IDs as a literal value", async ({ request }) => {
  const response = await request.get(`/api/orders?id=${encodeURIComponent("' OR 1=1 --")}`);
  expect(response.status()).toBe(404);
  expect(await response.json()).toMatchObject({ error: "Order not found" });
});

test("Auth.js exposes the configured credentials provider", async ({ request }) => {
  const response = await request.get("/api/auth/providers");
  expect(response.status()).toBe(200);
  expect(await response.json()).toHaveProperty("credentials");
});

test("registration rejects missing fields before touching user storage", async ({ request }) => {
  const response = await request.post("/api/account/register", {
    headers: { "x-real-ip": `198.51.100.${randomUUID()}` },
    data: {},
  });
  expect(response.status()).toBe(400);
  expect((await response.json()).error).toContain("required");
});

test("registration rejects weak passwords and oversized credentials", async ({ request }) => {
  const clientIp = () => ({ "x-real-ip": `198.51.100.${randomUUID()}` });
  const short = await request.post("/api/account/register", {
    headers: clientIp(),
    data: { name: "Test", email: "short@example.com", password: "short123" },
  });
  expect(short.status()).toBe(400);
  expect((await short.json()).error).toContain("12");

  const long = await request.post("/api/account/register", {
    headers: clientIp(),
    data: { name: "Test", email: "long@example.com", password: "x".repeat(257) },
  });
  expect(long.status()).toBe(400);
});

test("password reset rejects malformed tokens before accessing account data", async ({ request }) => {
  const response = await request.post("/api/account/reset-password", {
    data: { token: "not-a-token", password: "a-strong-password-123" },
  });
  expect(response.status()).toBe(400);
  expect((await response.json()).error).toContain("invalid or expired");
});

test("admin API rejects an unauthenticated caller", async ({ request }) => {
  const response = await request.get("/api/admin/stats");
  expect(response.status()).toBe(401);
});

test("orders API rejects an empty cart without creating an order", async ({ request }) => {
  const response = await request.post("/api/orders", {
    data: { items: [], shipping: {}, paymentMethod: "whatsapp" },
  });
  expect(response.status()).toBe(400);
  expect((await response.json()).error).toContain("cart");
});
