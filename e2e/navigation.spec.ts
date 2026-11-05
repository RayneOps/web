import { expect, test } from "@playwright/test";

const PRIMARY_NAV = [
  { label: "Solutions", path: /\/solutions$/ },
  { label: "GTM", path: /\/gtm$/ },
  { label: "Products", path: /\/products$/ },
  { label: "Aeryn Systems", path: /\/aeryn$/ },
  { label: "Insights", path: /\/insights$/ },
  { label: "Company", path: /\/company$/ },
  { label: "Contact", path: /\/contact$/ },
];

test.describe("Primary navigation (desktop)", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("shows exactly the approved V3 items, in order", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    const labels = await nav.getByRole("link").allTextContents();
    expect(labels.map((label) => label.trim())).toEqual(PRIMARY_NAV.map((item) => item.label));
  });

  for (const item of PRIMARY_NAV) {
    test(`"${item.label}" navigates to its page`, async ({ page }) => {
      await page.goto("/");
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: item.label, exact: true }).click();
      await expect(page).toHaveURL(item.path);
      await expect(page.locator("h1").first()).toBeVisible();
    });
  }

  test("does not list discontinued products or the Developer Hub", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const name of ["VenturePilot", "RayneChat", "Orvia", "Operyn", "Developer Hub", "Early Access", "RayneOps Store"]) {
      await expect(nav.getByRole("link", { name })).toHaveCount(0);
    }
  });

  test("skip link is the first focusable element", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });
});

test.describe("Mobile navigation", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("opens, lists the approved items, and closes on Escape", async ({ page }) => {
    await page.goto("/");
    const openButton = page.getByRole("button", { name: "Open menu" });
    await expect(openButton).toBeVisible();
    await openButton.click();

    const panel = page.getByRole("dialog", { name: "Site menu" });
    await expect(panel).toBeVisible();
    for (const item of PRIMARY_NAV) {
      await expect(panel.getByRole("link", { name: item.label, exact: true })).toBeVisible();
    }

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
  });

  test("closes after choosing an item and navigates there", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();

    const panel = page.getByRole("dialog", { name: "Site menu" });
    await panel.getByRole("link", { name: "GTM", exact: true }).click();

    await expect(page).toHaveURL(/\/gtm$/);
    await expect(panel).toBeHidden();
  });

  test("locks background scroll while open", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  });
});
