import { expect, test, type Page } from "@playwright/test";
import { looks } from "../data/looks";
import { hasStock, products } from "../data/products";

async function waitForLoaderGone(page: Page) {
  const loader = page.getByRole("status", { name: "Loading" });
  await expect(loader).toHaveCount(0, { timeout: 3500 });
}

test.describe("OFFRACK Smoke & QA Suite", () => {
  test("Latest Drop fills every row on desktop and mobile without repeating products", async ({ page }) => {
    await page.goto("/");
    await waitForLoaderGone(page);
    const drop = page.locator("#new-in");
    const cards = drop.locator("article a:has(img)");
    for (const [width, columns] of [[1275, 3], [375, 2]]) {
      await page.setViewportSize({ width, height: 812 });
      for (const name of ["All", "Women", "Men", "Clothing", "Accessories"]) {
        await drop.getByRole("button", { name, exact: true }).click();
        const links = await cards.evaluateAll((items) => items.map((item) => item.getAttribute("href")));
        expect(links.length, name).toBeGreaterThanOrEqual(6);
        expect(new Set(links).size, name).toBe(links.length);
        expect(links.length % columns, name).toBe(0);
        if (name === "Men" || name === "Women") {
          await expect(drop.getByRole("link", { name: "View All" })).toHaveAttribute("href", `/shop/${name.toLowerCase()}`);
        }
      }
    }
  });

  test("Latest Drop shows a full selection of distinct, available accessories", async ({ page }) => {
    await page.goto("/");
    await waitForLoaderGone(page);
    const drop = page.locator("#new-in");
    const available = products
      .filter((product) => product.category === "accessories" && hasStock(product))
      .map((product) => `/product/${product.slug}`);
    const cards = drop.locator("article a[href^='/product/']:has(img)");
    const links = () => cards.evaluateAll((items) => items.map((item) => item.getAttribute("href")));
    const featured = (await links()).filter((href) => href && available.includes(href));
    expect(featured.length).toBeGreaterThan(1);
    await drop.getByRole("button", { name: "Accessories", exact: true }).click();
    await expect(cards).toHaveCount(Math.min(12, available.length));
    const selected = await links();
    expect(new Set(selected).size).toBe(selected.length);
    expect(available).toEqual(expect.arrayContaining(selected));
    expect(selected).toEqual(expect.arrayContaining(featured));
    await expect(drop.getByRole("link", { name: "View All" })).toHaveAttribute("href", "/shop/accessories");
  });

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

  test("navigation and filters never leave a blocking loading screen", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);

    // Navigate to /shop via navbar
    await page.getByRole("link", { name: "New In" }).first().click();
    await expect(page).toHaveURL(/\/new-in$/);
    await waitForLoaderGone(page);

    // A local filter update does not start a route transition.
    await page.goto("/shop", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    const inStock = page.getByRole("checkbox", { name: "In stock only" });
    await expect(inStock).toHaveCount(0);
    await page.getByRole("button", { name: "Filters" }).click();
    await inStock.click();
    await expect(inStock).toBeChecked();
    await page.getByRole("button", { name: /Show \d+ pieces/ }).click();
    await expect(page).toHaveURL(/inStock=1/);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("status", { name: "Loading" })).toHaveCount(0);
  });

  test("search, filters, sort, product variants, bag persistence, wishlist, and checkout prototype", async ({
    page,
  }) => {
    // 1. Open the search route and check the empty state before searching.
    await page.goto("/shop", { waitUntil: "domcontentloaded" });
    await waitForLoaderGone(page);
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/\/search$/);
    await expect(page.getByRole("region", { name: "Featured pieces" }).locator("article")).toHaveCount(8);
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

  test("only the centred outfit zooms, and selecting a neighbour restores the carousel", async ({ page }) => {
    await page.goto("/");
    await waitForLoaderGone(page);
    const stage = page.locator("#looks-Men [aria-label='Outfit preview']");
    await page.locator("#try-the-look").scrollIntoViewIfNeeded();
    const side = stage.locator('[data-depth="1"] button').first();
    const title = await side.getAttribute("aria-label");
    await side.click();
    const model = stage.getByRole("button", { name: /^Explore / });
    await expect(model).toHaveAttribute("aria-expanded", "false");
    expect(await model.getAttribute("aria-label")).toContain(title);
    await model.click();
    await expect(stage.locator("[data-zoom]")).toHaveCount(1);
    await side.click();
    await expect(stage.locator("[data-zoom]")).toHaveCount(0);
  });

  test("Looks filters the new portraits and adds the selected sizes together", async ({ page }) => {
    await page.goto("/looks");
    const main = page.getByRole("main");
    const portraits = main.locator('a[href^="/looks/"] img');
    await expect(portraits).toHaveCount(looks.length);
    await main.getByRole("button", { name: "Women" }).click();
    await expect(portraits).toHaveCount(looks.filter((look) => look.collection === "Women").length);
    await main.getByRole("button", { name: "Men", exact: true }).click();
    await expect(portraits).toHaveCount(looks.filter((look) => look.collection === "Men").length);
    await main.getByRole("link", { name: "Number 27" }).click();
    await expect(main.getByRole("heading", { name: "Number 27" })).toBeVisible();
    await expect(main.getByRole("button", { name: /Choose options/ })).toBeDisabled();
    for (const select of await main.getByRole("combobox", { name: /^Colour for/ }).all()) {
      await select.selectOption({ index: 1 });
    }
    for (const select of await main.getByRole("combobox", { name: /^Size for/ }).all()) {
      await select.selectOption("M");
    }
    await main.getByRole("button", { name: /Add all to bag/ }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("button", { name: "Open bag, 3 items", includeHidden: true })).toHaveCount(1);
  });

  test("product photo zooms, pans within bounds, resets and closes", async ({ page }) => {
    await page.setViewportSize({ width: 894, height: 686 });
    await page.goto("/product/cobalt-boxy-knit");
    const open = page.getByRole("button", { name: "Zoom Cobalt Boxy Knit image" });
    await open.click();
    const viewer = page.getByRole("dialog", { name: /zoomed view/ });
    const photo = viewer.locator("img");
    await expect(photo).toHaveAttribute("data-ready", "true");
    const fit = (await photo.boundingBox())!;
    const plus = viewer.getByRole("button", { name: "Zoom in", exact: true });
    const minus = viewer.getByRole("button", { name: "Zoom out" });
    const reset = viewer.getByRole("button", { name: "Reset zoom" });
    await expect(minus).toBeDisabled();
    await plus.click();
    await expect(reset).toHaveText("150%");
    await expect.poll(async () => (await photo.boundingBox())!.height).toBeGreaterThan(fit.height * 1.45);
    await minus.click();
    await expect(reset).toHaveText("100%");
    await viewer.getByRole("button", { name: "Magnify photo" }).click();
    await expect(reset).toHaveText("200%");
    const before = (await photo.boundingBox())!;
    await page.mouse.move(447, 320);
    await page.mouse.down();
    await page.mouse.move(447, 430, { steps: 6 });
    await page.mouse.up();
    await expect(reset).toHaveText("200%");
    expect((await photo.boundingBox())!.y).toBeGreaterThan(before.y + 90);
    await reset.click();
    await expect(reset).toHaveText("100%");
    await page.keyboard.press("Escape");
    await expect(viewer).toHaveCount(0);
    await expect(open).toBeFocused();
  });

  test.describe("Phone shopping", () => {
    test.use({ isMobile: true, hasTouch: true, viewport: { width: 375, height: 812 } });

    test("studio outfits use the selected photo and the removed hoodie stays out of the carousel", async ({ page }) => {
      await page.goto("/");
      const carousel = page.locator("#try-the-look");
      await carousel.scrollIntoViewIfNeeded();
      for (const collection of ["Men", "Women"]) {
        await carousel.getByRole("button", { name: collection, exact: true }).tap();
        const stage = carousel.getByRole("group", { name: "Outfit preview" });
        await expect(carousel.getByRole("button", { name: /Blue Sky/ })).toHaveCount(0);
        for (const photo of collection === "Men" ? [1] : [1, 2]) {
          const src = `/images/editorial/cutout-${collection.toLowerCase()}-${photo}.webp`;
          await expect(stage.locator('[data-depth="0"] svg image')).toHaveAttribute("href", src);
          await stage.getByRole("button", { name: /^Explore / }).tap();
          await stage.getByRole("button", { name: /^Inspect / }).first().tap();
          await expect(stage.getByRole("dialog").locator("svg image")).toHaveAttribute("href", src);
          await stage.getByRole("button", { name: "Close outfit" }).tap();
          await carousel.getByRole("button", { name: "Next look" }).tap();
        }
      }
    });

    test("the mobile zoom button opens at 2x with a 4x limit", async ({ page }) => {
      await page.goto("/product/cobalt-boxy-knit");
      const trigger = page.getByRole("button", { name: "Zoom in", exact: true });
      await trigger.tap();
      const dialog = page.getByRole("dialog");
      const reset = dialog.getByRole("button", { name: "Reset zoom" });
      await expect(reset).toHaveText("200%");
      const plus = dialog.getByRole("button", { name: "Zoom in", exact: true });
      for (let i = 0; i < 4; i++) await plus.tap();
      await expect(plus).toBeDisabled();
      await expect(reset).toHaveText("400%");
      await reset.tap();
      await expect(reset).toHaveText("100%");
      await dialog.getByRole("button", { name: "Close zoom" }).tap();
      await expect(dialog).toHaveCount(0);
      await trigger.tap();
      await expect(reset).toHaveText("200%");
    });

    test("mobile photos fit the frame on product pages and search opens with suggestions", async ({ page }) => {
      await page.goto("/product/longline-wool-coat");
      await expect(page.getByRole("button", { name: /^Zoom .* image$/ }).locator("img")).toHaveCSS("object-fit", "contain");
      await page.getByRole("button", { name: "Search", exact: true }).tap();
      await expect(page).toHaveURL(/\/search$/);
      await expect(page.locator("main article").first()).toBeInViewport();
      await page.getByRole("button", { name: "Close search" }).tap();
      await expect(page).toHaveURL(/\/product\/longline-wool-coat$/);
    });

    test("tapping a model zooms that outfit and its piece buttons", async ({ page }) => {
      await page.goto("/");
      const looks = page.locator("#try-the-look");
      await looks.scrollIntoViewIfNeeded();
      const model = looks.getByRole("button", { name: /^Explore / });
      const original = await model.boundingBox();
      await model.tap();
      const zoom = page.getByRole("button", { name: "Zoom out" });
      await expect.poll(async () => (await zoom.boundingBox())?.height).toBeGreaterThan(original!.height);
      await page.getByRole("button", { name: /^Inspect / }).first().tap();
      await expect(page.getByRole("button", { name: "View full look" })).toBeVisible();
      await page.getByRole("button", { name: "Close outfit" }).tap();
      await expect(zoom).toHaveCount(0);
      await expect(model).toBeVisible();
    });

    test("filter drafts, sorting and Quick Add work by touch", async ({ page }) => {
      await page.goto("/new-in");
      const first = page.locator("main article").first();
      await expect(first).toBeInViewport({ ratio: 0.8 });
      const filter = page.getByRole("button", { name: "Filters", exact: true });
      const sheet = page.getByRole("dialog");
      await filter.tap();
      await sheet.getByRole("button", { name: /^men$/i }).tap();
      await sheet.getByRole("button", { name: "Close filters" }).tap();
      await expect(page).not.toHaveURL(/gender=/);
      await filter.tap();
      await sheet.getByRole("button", { name: /^men$/i }).tap();
      await sheet.getByRole("button", { name: /Show \d+ pieces/ }).tap();
      await expect(page).toHaveURL(/gender=men/);
      await page.getByLabel("Sort", { exact: true }).selectOption("price-asc");
      await expect(page).toHaveURL(/sort=price-asc/);
      await first.getByRole("button", { name: /Quick add/ }).tap();
      await expect(sheet).toBeInViewport({ ratio: 0.95 });
      await sheet.locator('[aria-label="Size options"] button:enabled').first().tap();
      await sheet.getByRole("button", { name: /Add to Bag/ }).tap();
      await expect(sheet).toHaveCount(0);
      await page.getByRole("button", { name: "Open bag, 1 item" }).tap();
      await expect(sheet.getByRole("link", { name: "Proceed to checkout" })).toBeInViewport();
    });
  });

  for (const width of [320, 375, 390, 430]) {
    test(`no horizontal overflow and centered navbar logo at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      for (const route of ["/", "/shop", "/new-in", "/shop/accessories", "/search", "/looks", "/product/cobalt-boxy-knit", "/login", "/bag", "/faqs"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        await waitForLoaderGone(page);

        const metrics = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth ||
            Array.from(document.querySelectorAll("main h1, main h2, footer h3, .shop-rail")).some((el) =>
              el.getBoundingClientRect().right > window.innerWidth + 1);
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
