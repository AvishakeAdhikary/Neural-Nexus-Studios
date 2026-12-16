import { expect, test } from "@playwright/test";

// Design-language adoption: tokens, settings before paint, fail-safe reveal.

test("home uses the design tokens and reads its title as one word", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1, name: "Neural Nexus Studios" })).toBeVisible();
  const look = await page.evaluate(() => {
    // The build may rewrite oklch() as an equivalent lab(); compare what is painted.
    const paint = (color) => {
      const c = document.createElement("canvas").getContext("2d");
      c.fillStyle = color;
      c.fillRect(0, 0, 1, 1);
      return [...c.getImageData(0, 0, 1, 1).data.slice(0, 3)];
    };
    const css = getComputedStyle(document.documentElement);
    const a = paint(css.getPropertyValue("--signal").trim());
    const b = paint("oklch(0.637 0.237 25.3)");
    return {
      signalDelta: Math.max(...a.map((v, i) => Math.abs(v - b[i]))),
      motion: document.documentElement.dataset.motion,
      font: getComputedStyle(document.body).fontFamily,
    };
  });
  expect(look.signalDelta).toBeLessThanOrEqual(2);
  expect(look.motion).toBe("full");
  expect(look.font).toContain("Inter Variable");
});

test("every revealed block ends visible after scrolling", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 300) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  });
  await expect.poll(() => page.locator("[data-pending]").count()).toBe(0);
  for (const el of await page.locator("[data-reveal]").all()) await expect(el).toHaveCSS("opacity", "1");
});

test("Reduced motion (saved setting) shows everything at once and stops the caret", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("nns-settings", JSON.stringify({ motion: "reduced" })));
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
  await expect(page.locator("html")).not.toHaveClass(/\bjs\b/);
  expect(await page.locator("[data-pending]").count()).toBe(0);
  await expect(page.locator(".caret")).toHaveCSS("animation-iteration-count", "1");
});

test("the studio mark keeps the logo's own accent node", async ({ page }) => {
  await page.goto("./");
  const accents = await page.locator('header svg circle[fill="#FF5252"]').count();
  expect(accents).toBeGreaterThan(0);
});

test("the hero title is painted, not clipped away", async ({ page }) => {
  await page.goto("./");
  await page.waitForTimeout(1200);
  const color = await page.locator("h1 .type-in .word > span").first().evaluate((el) => getComputedStyle(el).color);
  expect(color).not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
  await expect(page.locator("h1 .type-in .word > span").first()).toHaveCSS("opacity", "1");
});

test("hero buttons stay on one line on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("./");
  for (const b of await page.locator("main .btn").all()) {
    const h = await b.evaluate((el) => el.getBoundingClientRect().height);
    expect(h).toBeLessThanOrEqual(42);
  }
});

test("the hero title breaks only between words on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("./");
  // Letters rise in with a staggered translate: measure the settled layout, not a frame mid-animation.
  await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity).map((a) => a.finished)));
  const tops = await page.locator("h1 .word").evaluateAll((ws) => ws.map((w) => {
    const letters = [...w.children].map((c) => Math.round(c.getBoundingClientRect().top));
    return new Set(letters).size;
  }));
  expect(tops.every((n) => n === 1)).toBe(true);
});
