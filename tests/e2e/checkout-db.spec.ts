import { expect, test } from "@playwright/test";
import { Pool } from "pg";

let pool: Pool;
let createdOrderId = "";
const customerName = `QA Checkout ${Date.now()}`;

test.beforeAll(async () => {
  await import("../../scripts/db/env.mjs");
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required for the PostgreSQL checkout integration test.");
  pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });
});

test.afterAll(async () => {
  if (createdOrderId) await pool.query("DELETE FROM orders WHERE id=$1", [createdOrderId]);
  await pool?.end();
});

test("checkout creates a PostgreSQL order, confirms it, and opens the prefilled WhatsApp message", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/power-stations");
  await page.getByRole("button", { name: /add to cart/i }).first().click();
  await page.getByRole("link", { name: /proceed to checkout/i }).click();
  await expect(page).toHaveURL(/\/checkout$/);

  await page.getByLabel("Full Name").fill(customerName);
  await page.getByLabel(/WhatsApp Number/).fill("3131234567");
  await page.getByLabel("Street Address").fill("QA Integration Street 12");
  await page.getByRole("button", { name: /review & confirm order/i }).click();

  const orderResponsePromise = page.waitForResponse((response) =>
    response.url().endsWith("/api/orders") && response.request().method() === "POST"
  );
  const confirmResponsePromise = page.waitForResponse((response) =>
    /\/api\/orders\/[^/]+\/confirm$/.test(new URL(response.url()).pathname) && response.request().method() === "POST"
  );
  await page.getByRole("button", { name: /confirm.*whatsapp/i }).first().click();

  const orderResponse = await orderResponsePromise;
  expect(orderResponse.status()).toBe(200);
  const created = (await orderResponse.json()).order;
  createdOrderId = created.id;
  expect(created.status).toBe("Pending Verification");

  const confirmResponse = await confirmResponsePromise;
  expect(confirmResponse.status()).toBe(200);
  const confirmed = await confirmResponse.json();
  expect(confirmed.order.status).toBe("Confirmed");
  const whatsappUrl = new URL(confirmed.whatsappUrl);
  expect(whatsappUrl.hostname).toBe("wa.me");
  expect(whatsappUrl.searchParams.get("text")).toContain(customerName);
  expect(whatsappUrl.searchParams.get("text")).toContain("QA Integration Street 12");

  const stored = await pool.query<{ status: string; data: Record<string, unknown> }>(
    "SELECT status,data FROM orders WHERE id=$1",
    [createdOrderId]
  );
  expect(stored.rowCount).toBe(1);
  expect(stored.rows[0].status).toBe("Confirmed");
  expect(stored.rows[0].data.shipping).toMatchObject({ fullName: customerName, address: "QA Integration Street 12" });
  await expect(page).toHaveURL(new RegExp(`/order-success\\?orderId=${createdOrderId}$`));
});
