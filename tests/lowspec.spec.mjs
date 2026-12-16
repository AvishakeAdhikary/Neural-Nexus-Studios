import { test } from "@playwright/test";
import { assertBudget, measure, prepare } from "./lowspec.mjs";

// CPU 4x slower, software GL, laptop viewport. Budgets: Core Web Vitals "good" for
// LCP/INP, and caps with headroom over the baseline for the rest.
const BUDGET = { lcp: 2500, inp: 200, maxLongTask: 250, heapMB: 25, domNodes: 1200, webglContexts: 0 };

for (const route of ["/", "/projects/", "/contact/"]) {
  test(`${route} stays inside the low-spec budget`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    const probe = await prepare(page, { cpu: 4 });
    await page.goto(`.${route}`, { waitUntil: "load" });
    const loaded = await page.evaluate(() => performance.now());
    await page.waitForTimeout(800);
    // A first interaction: open the first link-like control on keyboard focus, then scroll.
    await page.keyboard.press("Tab");
    await page.mouse.wheel(0, 1200);
    await page.waitForTimeout(1200);
    const m = await measure(page, probe, { sinceMs: loaded });
    console.log(`low-spec ${route}: ${JSON.stringify(m)}`);
    assertBudget(m, BUDGET);
    if (probe.console.length) throw new Error(probe.console.join("\n"));
  });
}
