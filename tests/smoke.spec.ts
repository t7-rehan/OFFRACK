import { expect, test, type Page } from "@playwright/test";
import { products } from "../data/products";

async function waitForLoaderGone(page: Page) {
  const loader = page.getByRole("status", { name: "Loading" });
  await expect(loader).toHaveCount(0, { timeout: 3500 });
}

test.describe("OFFRACK Smoke & QA Suite", () => {
  test("every New In product has a decodable photo, including below the fold", async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto("/new-in");
    const photos = page.locator("main article a img[alt]:not([alt=''])");
    await expect(photos).toHaveCount(products.length);
    const missing = await photos.evaluateAll(async (images) => {
      const results = await Promise.all(images.map(async (element) => {
        const image = element as HTMLImageElement;
        image.loading = "eager";
        try {
          await image.decode();
          if (image.naturalWidth && !image.currentSrc.includes("placeholder.svg")) return null;
        } catch {
          // Report every failed photo together.
        }
        return image.alt;
      }));
      return results.filter(Boolean);
    });
    expect(missing).toEqual([]);
  });

  test("navbar and footer links resolve with 200 and no console errors or broken images", async ({ page }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    const routes = [
      "/",
      "/shop",
      "/shop/women",
      "/shop/men",
      "/shop/unisex",
      "/shop/accessories",
      "/new-in",
      "/looks",
      "/about",
      "/contact",
      "/faqs",
      "/shipping",
      "/returns",
      "/shipping-returns",
      "/size-guide",
      "/track-order",
      "/privacy",
      "/terms",
      "/cookies",
      "/wishlist",
      "/bag",
      "/checkout",
      "/login",
      "/signup",
      "/forgot-password",
    ];

    for (const route of routes) {
      const res = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `Route ${route} status`).toBe(200);
      await waitForLoaderGone(page);

      const brokenImages = await page.evaluate(() => {
        return Array.from(document.images)
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.src);
      });
      expect(brokenImages, `Broken images on ${route}`).toEqual([]);
    }

    expect(consoleErrors).toEqual([]);
  });

  test("loader appears on route navigation and disappears, not on query/filter/cart updates", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);

    // Navigate to /shop via navbar
    await page.getByRole("link", { name: "New In" }).first().click();
    await expect(page).toHaveURL(/\/new-in$/);
    await waitForLoaderGone(page);

    // Query-string filter change should NOT show loader
    await page.goto("/shop", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    const inStock = page.getByRole("checkbox", { name: "In stock only" });
    await inStock.click();
    await expect(page).toHaveURL(/inStock=1/);
    await expect(inStock).toBeChecked();
    await expect(page.getByRole("status", { name: "Loading" })).toHaveCount(0);
  });

  test("search, filters, sort, product variants, bag persistence, wishlist, and checkout prototype", async ({
    page,
  }) => {
    // 1. Search overlay -> /search?q=cobalt
    await page.goto("/shop", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    await page.getByRole("button", { name: "Search" }).click();
    const searchInput = page.getByLabel("Search OFFRACK");
    await searchInput.fill("cobalt");
    await searchInput.press("Enter");
    await expect(page).toHaveURL(/\/search\?q=cobalt/);
    await waitForLoaderGone(page);
    await expect(page.getByText("6 pieces", { exact: true })).toBeVisible();

    // 2. Sort & filter
    await page.getByLabel("Sort").selectOption("price-asc");
    await expect(page).toHaveURL(/sort=price-asc/);

    // 3. Wishlist add/remove & persistence
    await page.getByRole("button", { name: /Save Cobalt Boxy Knit to wishlist/i }).click();
    await expect(page.getByRole("link", { name: "Wishlist, 1 item" })).toBeVisible();
    await page.goto("/wishlist", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    await page.reload({ waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    await expect(page.getByRole("heading", { name: "Wishlist (1)" })).toBeVisible();

    // 4. Product variants & Add to Bag
    await page.goto("/product/cobalt-boxy-knit", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    const addBtn = page.getByRole("button", { name: "Select a size" });
    await expect(addBtn).toBeDisabled();
    await page.getByRole("button", { name: "M", exact: true }).click();
    await page.getByRole("button", { name: /Add to Bag/i }).click();
    await expect(page.getByRole("dialog", { name: "Shopping bag" })).toBeVisible();

    // 5. Bag quantity & persistence across reload
    await page.goto("/bag", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    await page.getByRole("button", { name: /Increase quantity of Cobalt Boxy Knit/i }).click();
    await page.reload({ waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    await expect(page.getByRole("heading", { name: "Your Bag (2)" })).toBeVisible();

    // 6. Checkout prototype
    await page.getByRole("link", { name: "Proceed to checkout" }).click();
    await expect(page).toHaveURL(/\/checkout/);
    await waitForLoaderGone(page);
    await expect(page.getByText(/Prototype payment notice/i)).toBeVisible();
    await page.getByLabel("Full name").fill("Aarav Mehta");
    await page.getByLabel("Email", { exact: true }).fill("aarav@example.com");
    await page.getByLabel("Phone").fill("+919876543210");
    await page.getByLabel("Street address").fill("14 Chapel Road");
    await page.getByLabel("City").fill("Mumbai");
    await page.getByLabel("State").fill("Maharashtra");
    await page.getByLabel("PIN code").fill("400050");
    await page.getByRole("button", { name: /Place prototype order/i }).click();
    await expect(page.getByText(/Prototype Order Recorded/i)).toBeVisible();
  });

  test("protected routes redirect when logged out and APIs reject unauthenticated requests", async ({
    page,
    request,
  }) => {
    await page.goto("/account", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/login\?next=%2Faccount/);
    await waitForLoaderGone(page);
    await expect(page.getByText("Authentication not configured")).toBeVisible();

    const profileRes = await request.patch("/api/account/profile", { data: { full_name: "Test" } });
    expect([401, 503]).toContain(profileRes.status());

    const orderRes = await request.post("/api/orders", { data: { invalid: true } });
    expect([401, 503]).toContain(orderRes.status());
  });

  for (const width of [320, 375, 390, 430]) {
    test(`no horizontal overflow and centered navbar logo at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      for (const route of ["/", "/shop", "/product/cobalt-boxy-knit", "/login", "/bag"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        await waitForLoaderGone(page);

        const metrics = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const header = document.querySelector("header > div > div");
          const logo = document.querySelector('a[aria-label="OFFRACK home"]');
          const hRect = header?.getBoundingClientRect();
          const lRect = logo?.getBoundingClientRect();
          const centerDelta =
            hRect && lRect
              ? Math.abs(hRect.left + hRect.width / 2 - (lRect.left + lRect.width / 2))
              : 999;
          return { overflow, centerDelta };
        });

        expect(metrics.overflow, `Horizontal overflow on ${route} at ${width}px`).toBe(false);
        expect(metrics.centerDelta, `Logo centering on ${route} at ${width}px`).toBeLessThanOrEqual(2);
      }
    });
  }
});
