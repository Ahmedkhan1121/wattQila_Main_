import { randomBytes, randomUUID, scrypt as callbackScrypt } from "node:crypto";
import { promisify } from "node:util";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";
import { Pool } from "pg";

const scrypt = promisify(callbackScrypt);
const fixtureId = `qa_admin_${randomUUID()}`;
const fixtureEmail = `${fixtureId}@example.test`;
const fixturePassword = randomBytes(24).toString("base64url");
const fixtureName = `QA Product ${randomUUID().slice(0, 8)}`;
const fixtureSlug = fixtureName.toLowerCase().replaceAll(" ", "-");
let pool: Pool;
let fixtureInserted = false;
let createdOrderId = "";
let uploadedImageIds: string[] = [];
const orderCustomerName = `QA Admin Order ${randomUUID().slice(0, 8)}`;

test.beforeAll(async () => {
  await import("../../scripts/db/env.mjs");
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required for the admin PostgreSQL integration test.");
  pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });
  const salt = randomBytes(16).toString("hex");
  const hash = (await scrypt(fixturePassword, salt, 64)) as Buffer;
  const user = { id: fixtureId, name: "Temporary QA Admin", email: fixtureEmail, phone: "", role: "admin", createdAt: new Date().toISOString() };
  await pool.query(
    `INSERT INTO users (id,email,email_normalized,name,phone,role,password_hash,created_at,data)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)`,
    [fixtureId, fixtureEmail, fixtureEmail, user.name, "", "admin", `scrypt:${salt}:${hash.toString("hex")}`, user.createdAt, JSON.stringify(user)]
  );
  fixtureInserted = true;
});

test.afterAll(async () => {
  if (pool) {
    try {
      if (fixtureInserted) {
        if (createdOrderId) await pool.query("DELETE FROM orders WHERE id=$1", [createdOrderId]);
        await pool.query("DELETE FROM products WHERE slug=$1", [fixtureSlug]);
        await pool.query("DELETE FROM audit_events WHERE actor_id=$1", [fixtureId]);
        await pool.query("DELETE FROM users WHERE id=$1", [fixtureId]);
      }
    } finally { await pool.end(); }
  }
});

test.afterEach(async ({ page }) => {
  for (const publicId of uploadedImageIds) {
    await page.request.delete("/api/admin/product-images", { data: { publicId } });
  }
  uploadedImageIds = [];
});

test("admin creates, publishes, reads, and deletes a catalogue item through the UI and PostgreSQL", async ({ page }) => {
  await page.goto("/account/login");
  await page.locator('input[type="email"]').fill(fixtureEmail);
  await page.locator('input[type="password"]').fill(fixturePassword);
  await page.getByRole("button", { name: /sign in/i }).click();
  await expect(page).toHaveURL(/\/admin\/dashboard$/, { timeout: 15_000 });
  await page.goto("/admin/products/new");
  await expect(page.getByRole("heading", { name: "Add Product" })).toBeVisible();
  for (const width of [320, 375, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(horizontalOverflow, `Add Product page should fit ${width}px viewport`).toBeLessThanOrEqual(0);
  }
  await page.setViewportSize({ width: 1280, height: 900 });

  await page.getByLabel("Product name").fill(fixtureName);
  await page.getByLabel("Slug").fill(fixtureSlug);
  const imageDirectory = resolve(process.cwd(), "public/images/products/zilo-aio");
  uploadedImageIds = [];
  page.on("response", async (response) => {
    if (response.url().endsWith("/api/admin/product-images") && response.request().method() === "POST" && response.status() === 201) {
      try { uploadedImageIds.push((await response.json()).image.publicId as string); } catch { /* ignore unrelated response */ }
    }
  });
  await page.getByLabel("Upload cover photo").setInputFiles(resolve(imageDirectory, "main.webp"));
  await expect(page.getByText("Uploaded").first()).toBeVisible({ timeout: 30_000 });
  const firstCoverUrl = await page.getByAltText("Product cover preview").getAttribute("src");
  await page.getByLabel("Upload cover photo").setInputFiles(resolve(imageDirectory, "angle.webp"));
  await expect(page.getByAltText("Product cover preview")).not.toHaveAttribute("src", firstCoverUrl ?? "");
  await page.getByRole("button", { name: /add photo/i }).click();
  await page.getByLabel("Upload additional photo 1").setInputFiles(resolve(imageDirectory, "front-display.webp"));
  await expect(page.getByText("Uploaded").nth(1)).toBeVisible({ timeout: 30_000 });
  await page.getByPlaceholder("e.g. Front Interface").fill("Front Interface");
  await page.getByRole("button", { name: /add photo/i }).click();
  await page.getByLabel("Upload additional photo 2").setInputFiles(resolve(imageDirectory, "input-side.webp"));
  await expect(page.getByText("Uploaded").nth(2)).toBeVisible({ timeout: 30_000 });
  await page.getByPlaceholder("e.g. Front Interface").nth(1).fill("Solar & AC Inputs");
  await page.getByRole("button", { name: /add photo/i }).click();
  await page.getByLabel("Upload additional photo 3").setInputFiles(resolve(imageDirectory, "outlet-side.webp"));
  await expect(page.getByText("Uploaded").nth(3)).toBeVisible({ timeout: 30_000 });
  await page.getByPlaceholder("e.g. Front Interface").nth(2).fill("Side View");
  await page.getByRole("button", { name: "Move photo 2 up" }).click();
  await expect(page.getByPlaceholder("e.g. Front Interface").nth(1)).toHaveValue("Solar & AC Inputs");
  await page.getByRole("button", { name: "Remove photo 2" }).click();
  await page.getByRole("button", { name: /add photo/i }).click();
  await page.getByLabel("Upload additional photo 3").setInputFiles(resolve(imageDirectory, "angle.webp"));
  await expect(page.getByText("Uploaded").nth(3)).toBeVisible({ timeout: 30_000 });
  await page.getByPlaceholder("e.g. Front Interface").nth(3).fill("Product Dimensions");
  await page.getByLabel("Price (PKR)").fill("19999");
  await page.getByLabel("Battery Capacity (Wh)").fill("500");
  await page.getByLabel("Status").selectOption("Published");
  await page.getByRole("button", { name: "Create Product" }).click();
  await expect(page).toHaveURL(/\/admin\/products$/);

  const stored = await pool.query<{ id: string; status: string; data: Record<string, unknown> }>(
    "SELECT id,status,data FROM products WHERE slug=$1",
    [fixtureSlug]
  );
  expect(stored.rowCount).toBe(1);
  expect(stored.rows[0].status).toBe("Published");
  expect(stored.rows[0].data.productName).toBe(fixtureName);
  expect(stored.rows[0].data.images).toHaveLength(4);
  expect(stored.rows[0].data.imageCaptions).toEqual(["", "Solar & AC Inputs", "Side View", "Product Dimensions"]);
  expect(stored.rows[0].data.imagePublicIds).toHaveLength(4);
  const publicResponse = await page.request.get("/api/products");
  const publicProducts = (await publicResponse.json()).products as Array<{ slug: string }>;
  expect(publicProducts.some((product) => product.slug === fixtureSlug)).toBe(true);

  const row = page.locator("tr").filter({ hasText: fixtureName });
  await expect(row).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await row.locator('button[title="Delete product"]').click();
  await expect(row).toHaveCount(0);
  const deleted = await pool.query("SELECT 1 FROM products WHERE slug=$1", [fixtureSlug]);
  expect(deleted.rowCount).toBe(0);

  const productResponse = await page.request.get("/api/products");
  const product = (await productResponse.json()).products[0] as { id: string; name: string; price: number; image: string };
  const orderResponse = await page.request.post("/api/orders", {
    data: {
      items: [{ productId: product.id, quantity: 1 }],
      shipping: { fullName: orderCustomerName, email: "qa-admin-order@example.test", phone: "3131234567", city: "Karachi", address: "QA Admin Street", province: "Sindh" },
      whatsapp: "923131234567",
      paymentMethod: "whatsapp",
    },
  });
  expect(orderResponse.status()).toBe(200);
  createdOrderId = (await orderResponse.json()).order.id;
  await page.goto("/admin/orders");
  const orderRow = page.locator("tr").filter({ hasText: orderCustomerName });
  await expect(orderRow).toBeVisible();
  await orderRow.click();
  await page.locator("select").last().selectOption("Done");
  await page.getByRole("button", { name: /apply & save status/i }).click();
  await expect(page.getByText("Order status updated successfully!")).toBeVisible();
  const completed = await pool.query<{ status: string }>("SELECT status FROM orders WHERE id=$1", [createdOrderId]);
  expect(completed.rows[0].status).toBe("Done");
});
