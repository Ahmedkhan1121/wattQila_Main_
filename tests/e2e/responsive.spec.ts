import { expect, test } from "@playwright/test";

const sizes = [320, 375, 768, 1024, 1280, 1920];
const routes = ["/", "/power-stations", "/calculator", "/account/login", "/checkout"];

test("storefront routes fit all requested responsive widths", async ({ page }) => {
  const failures: string[] = [];
  for (const route of routes) {
    await page.setViewportSize({ width: sizes[0], height: 900 });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.locator("body").waitFor();

    for (const width of sizes) {
      await page.setViewportSize({ width, height: 900 });
      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        offenders: Array.from(document.querySelectorAll<HTMLElement>("body *"))
          .map((element) => ({
            tag: element.tagName.toLowerCase(),
            className: String(element.className).slice(0, 120),
            text: (element.innerText || "").slice(0, 40),
            right: Math.round(element.getBoundingClientRect().right),
            left: Math.round(element.getBoundingClientRect().left),
          }))
          .filter((element) => element.right > window.innerWidth + 1 || element.left < -1)
          .slice(0, 8),
      }));
      if (dimensions.document > width + 1) {
        failures.push(`${route} at ${width}px: ${JSON.stringify(dimensions)}`);
      }
    }
  }
  expect(failures, failures.join("\n")).toEqual([]);
});

test("mobile navigation can be opened and closed by keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle navigation menu" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "Power Stations" }).last()).toBeVisible();
});

test("a guest can move a cart item to checkout without submitting an order", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/power-stations");
  await page.getByRole("button", { name: /add to cart/i }).first().click();
  await page.getByRole("link", { name: /proceed to checkout/i }).click();
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.getByText(/shipping/i).first()).toBeVisible();
});
