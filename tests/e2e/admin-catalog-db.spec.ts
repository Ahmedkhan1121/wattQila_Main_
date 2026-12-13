import { randomBytes, randomUUID, scrypt as callbackScrypt } from "node:crypto";
import { promisify } from "node:util";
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
let uploadedImageIds: string[] = [];

async function uploadProductImage(page: import("@playwright/test").Page, label: string, path: string) {
  const responsePromise = page.waitForResponse((response) =>
    response.url().endsWith("/api/admin/product-images") && response.request().method() === "POST"
  );
  await page.getByLabel(label).setInputFiles(path);
  const response = await responsePromise;
  expect(response.status()).toBe(201);
  await expect(page.getByText("Uploading…")).toHaveCount(0);
}

async function authenticateAdmin(page: import("@playwright/test").Page) {
  const csrfResponse = await page.request.get("/api/auth/csrf");
  expect(csrfResponse.ok()).toBeTruthy();
  const { csrfToken } = await csrfResponse.json() as { csrfToken: string };
  const response = await page.request.post("/api/auth/callback/credentials", {
    form: { csrfToken, email: fixtureEmail, password: fixturePassword, callbackUrl: "/admin/dashboard", json: "true" },
  });
  expect(response.ok()).toBeTruthy();
  const sessionResponse = await page.request.get("/api/auth/session");
  const session = await sessionResponse.json();
  expect(session?.user?.role).toBe("admin");
}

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
        await pool.query("DELETE FROM products WHERE slug=$1", [fixtureSlug]);
        await pool.query("DELETE FROM audit_events WHERE actor_id=$1", [fixtureId]);
        await pool.query("DELETE FROM users WHERE id=$1", [fixtureId]);
      }
    } finally { await pool.end(); }
  }
});

test.afterEach(async ({ page }) => {
  const product = await pool.query<{ id: string }>("SELECT id FROM products WHERE slug=$1", [fixtureSlug]);
  if (product.rows[0] && page.url().startsWith(process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000")) {
    // Fallback cleanup for failed assertions; the main test still exercises the admin delete button.
    await page.request.delete(`/api/products/${encodeURIComponent(product.rows[0].id)}`);
    uploadedImageIds = [];
  }
  for (const publicId of uploadedImageIds) {
    try { await page.request.delete("/api/admin/product-images", { data: { publicId }, timeout: 15_000 }); } catch { /* best effort after the product CRUD assertions */ }
  }
  uploadedImageIds = [];
});

test("admin product CRUD updates PostgreSQL and the storefront", async ({ page }) => {
  await authenticateAdmin(page);
  await page.goto("/admin/products/new", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Add Product" })).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 900 });

  await page.getByLabel("Product name").fill(fixtureName);
  await page.getByLabel("Slug").fill(fixtureSlug);
  const ecoflowImage = process.env.QA_ECOFLOW_IMAGE;
  if (!ecoflowImage) throw new Error("Set QA_ECOFLOW_IMAGE to an image inside the EcoFlow Documents folder.");
  uploadedImageIds = [];
  page.on("response", async (response) => {
    if (response.url().endsWith("/api/admin/product-images") && response.request().method() === "POST" && response.status() === 201) {
      try { uploadedImageIds.push((await response.json()).image.publicId as string); } catch { /* ignore unrelated response */ }
    }
  });
  await uploadProductImage(page, "Upload cover photo", ecoflowImage);
  const firstCoverUrl = await page.getByAltText("Product cover photo preview").getAttribute("src");
  await uploadProductImage(page, "Upload cover photo", ecoflowImage);
  await expect(page.getByAltText("Product cover photo preview")).not.toHaveAttribute("src", firstCoverUrl ?? "");
  await page.getByRole("button", { name: /add photo/i }).click();
  await uploadProductImage(page, "Choose an additional product photo", ecoflowImage);
  await page.getByPlaceholder("What does this image show?").fill("Front Interface");
  await page.getByRole("button", { name: /add photo/i }).click();
  await uploadProductImage(page, "Choose an additional product photo", ecoflowImage);
  await page.getByPlaceholder("What does this image show?").nth(1).fill("Solar & AC Inputs");
  await page.getByRole("button", { name: /add photo/i }).click();
  await uploadProductImage(page, "Choose an additional product photo", ecoflowImage);
  await page.getByPlaceholder("What does this image show?").nth(2).fill("Side View");
  await page.getByRole("button", { name: "Move photo 2 up" }).click();
  await expect(page.getByPlaceholder("What does this image show?").nth(0)).toHaveValue("Solar & AC Inputs");
  await page.getByRole("button", { name: "Remove photo 2" }).click();
  await page.getByRole("button", { name: /add photo/i }).click();
  await uploadProductImage(page, "Choose an additional product photo", ecoflowImage);
  await page.getByPlaceholder("What does this image show?").nth(2).fill("Product Dimensions");
  // This price intentionally exceeds the old PKR 450,000 storefront cap.
  await page.getByLabel("Price (PKR)").fill("500000");
  await page.getByLabel("Battery Capacity (Wh)").fill("500");
  await page.getByLabel("Status").selectOption("Published");
  await page.getByRole("button", { name: "Create Product" }).click();
  await expect(page).toHaveURL(/\/admin\/products$/, { timeout: 30_000 });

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
  const storedImages = await pool.query<{ image_order: number; image_url: string; caption: string; public_id: string | null }>(
    "SELECT image_order,image_url,caption,public_id FROM product_images WHERE product_id=$1 ORDER BY image_order",
    [stored.rows[0].id]
  );
  expect(storedImages.rows).toHaveLength(4);
  expect(storedImages.rows.map((image) => image.caption)).toEqual(["", "Solar & AC Inputs", "Side View", "Product Dimensions"]);
  expect(storedImages.rows.every((image) => image.image_url.startsWith("https://") && Boolean(image.public_id))).toBe(true);
  const publicResponse = await page.request.get("/api/products");
  const publicProducts = (await publicResponse.json()).products as Array<{ slug: string }>;
  expect(publicProducts.some((product) => product.slug === fixtureSlug)).toBe(true);

  await page.goto("/power-stations", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("link", { name: fixtureName, exact: true })).toBeVisible();
  await page.goto(`/power-stations/${fixtureSlug}`, { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(new RegExp(`/power-stations/${fixtureSlug}$`), { timeout: 30_000 });
  await expect(page.getByRole("heading", { name: fixtureName, exact: true })).toBeVisible();
  await expect(page.getByText("Solar & AC Inputs")).toBeVisible();

  await page.goto("/admin/products", { waitUntil: "domcontentloaded" });
  const row = page.locator("tr").filter({ hasText: fixtureName });
  await expect(row).toBeVisible({ timeout: 30_000 });
  await row.locator('a[title="Edit product"]').click();
  await expect(page).toHaveURL(/\/admin\/products\/[^/]+\/edit$/, { timeout: 15_000 });
  await expect(page.getByRole("heading", { name: "Edit Product" })).toBeVisible();
  await page.getByLabel("Description").fill("Edited by the temporary EcoFlow image CRUD verification.");
  const updateResponse = page.waitForResponse((response) => response.url().match(/\/api\/products\/[^/]+$/) !== null && response.request().method() === "PATCH");
  await page.getByRole("button", { name: "Save changes" }).click();
  expect((await updateResponse).status()).toBe(200);
  const edited = await pool.query<{ data: Record<string, unknown> }>("SELECT data FROM products WHERE slug=$1", [fixtureSlug]);
  expect(edited.rows[0].data.description).toBe("Edited by the temporary EcoFlow image CRUD verification.");
  const publicEditedResponse = await page.request.get(`/api/products?slug=${encodeURIComponent(fixtureSlug)}`);
  const publicEdited = (await publicEditedResponse.json()).product as { description: string };
  expect(publicEdited.description).toBe("Edited by the temporary EcoFlow image CRUD verification.");
  await page.goto(`/power-stations/${fixtureSlug}`);
  await expect(page.getByText("Edited by the temporary EcoFlow image CRUD verification.")).toBeVisible();

  await page.goto("/admin/products", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/admin\/products$/,{timeout:30_000});
  const updatedRow = page.locator("tr").filter({ hasText: fixtureName });
  await expect(updatedRow).toBeVisible({timeout:30_000});
  page.once("dialog", (dialog) => dialog.accept());
  const deleteResponse = page.waitForResponse((response) => response.url().includes(`/api/products/${stored.rows[0].id}`) && response.request().method() === "DELETE");
  await updatedRow.locator('button[title="Delete product"]').click();
  await expect.poll(async () => (await deleteResponse).status(), { timeout: 90_000 }).toBe(200);
  await expect(updatedRow).toHaveCount(0, { timeout: 15_000 });
  const deleted = await pool.query("SELECT 1 FROM products WHERE slug=$1", [fixtureSlug]);
  expect(deleted.rowCount).toBe(0);
  const deletedImages = await pool.query("SELECT 1 FROM product_images WHERE product_id=$1", [stored.rows[0].id]);
  expect(deletedImages.rowCount).toBe(0);
  const publicAfterDelete = await page.request.get(`/api/products?slug=${encodeURIComponent(fixtureSlug)}`);
  expect(publicAfterDelete.status()).toBe(404);
});
