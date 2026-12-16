import fs from "node:fs";
import { expect, test } from "@playwright/test";
import { mailtoHref } from "../lib/mailto.mjs";

// The studio's facts come from the knowledge base export (data/knowledge, fetched before build).
const read = (rel) => JSON.parse(fs.readFileSync(new URL(`../data/knowledge/${rel}`, import.meta.url), "utf8"));
const org = read("v1/organizations/neural-nexus-studios.json").item;
const owned = read("v1/projects.json").items.filter((p) => p.owner === org.id);
const products = new Map(read("v1/products.json").items.map((p) => [p.id, p]));
const titleOf = (p) => (p.product ? products.get(p.product).name : p.title);

test("home shows the studio's tagline, mission and every published project", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByText(org.tagline, { exact: true })).toBeVisible();
  await expect(page.getByText(org.mission, { exact: true })).toBeVisible();
  for (const p of owned) await expect(page.locator("#products").getByRole("link", { name: new RegExp(titleOf(p)) })).toBeVisible();
});

test("about shows about, mission, values and the founding month", async ({ page }) => {
  await page.goto("./about/");
  for (const text of [org.about, org.mission, org.values]) await expect(page.getByText(text, { exact: true })).toBeVisible();
  const [y, m] = org.founded.date.split("-");
  const month = new Date(Date.UTC(Number(y), Number(m) - 1)).toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  await expect(page.getByText(`${month} ${y}`)).toBeVisible();
});

test("each project page has its store, release and source links, and nothing private is listed", async ({ page }) => {
  for (const p of owned) {
    const slug = p.id.split(":")[1];
    await page.goto(`./projects/${slug}/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(titleOf(p));
    const product = p.product ? products.get(p.product) : null;
    const listing = product?.listings?.find((l) => l.store === "microsoft");
    if (listing) await expect(page.getByRole("link", { name: "Get it from Microsoft Store" })).toHaveAttribute("href", new RegExp(listing.product_id.toLowerCase()));
    const releases = product?.links?.releases ?? p.links?.releases;
    if (releases) await expect(page.getByRole("link", { name: /GitHub Releases/ })).toHaveAttribute("href", releases);
    else await expect(page.getByRole("link", { name: /GitHub Releases/ })).toHaveCount(0);
  }
  await page.goto("./projects/");
  for (const hidden of ["NexCode", "NexGuild"]) await expect(page.getByText(hidden)).toHaveCount(0);
});

test("contact composes an email to the studio address in the visitor's own mail app", async ({ page }) => {
  await page.goto("./contact/");
  await expect(page.getByRole("link", { name: org.contact_email })).toHaveAttribute("href", `mailto:${org.contact_email}`);
  await page.getByLabel("Your name").fill("Ada");
  await page.getByLabel("Subject").fill("Hi & hello");
  await page.getByLabel("Message").fill("Line one\nLine two");
  const href = await page.getByRole("link", { name: "Open in my email app" }).getAttribute("href");
  expect(href).toBe(mailtoHref(org.contact_email, { name: "Ada", subject: "Hi & hello", message: "Line one\nLine two" }));
  expect(href).toBe(`mailto:${org.contact_email}?subject=Hi%20%26%20hello&body=Line%20one%0ALine%20two%0A%0AAda`);
});

test("the services page is gone and llms.txt carries the studio brief", async ({ page, request }) => {
  expect((await page.goto("./services/"))?.status()).toBe(404);
  const txt = await (await request.get("./llms.txt")).text();
  expect(txt.startsWith(`# ${org.name}\n\n> ${org.tagline}`)).toBe(true);
  for (const p of owned) expect(txt).toContain(`/projects/${p.id.split(":")[1]}/`);
});

test("the footer's copyright year follows the visitor's clock, not the build", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2031-06-01T10:00:00Z"));
  await page.goto("./about/");
  await expect(page.locator("footer")).toContainText("© 2031 Neural Nexus Studios");
});
