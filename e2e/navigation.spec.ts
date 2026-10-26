import { expect, test } from "@playwright/test";

test.describe("Primary navigation", () => {
  test("desktop nav links navigate to the right pages", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const nav = page.getByRole("navigation", { name: "Primary" });
    await nav.getByRole("link", { name: "Products" }).click();
    await expect(page).toHaveURL(/\/products$/);
    await expect(page.locator("h1, h2").first()).toBeVisible();

    await page.goBack();
    await nav.getByRole("link", { name: "Solutions" }).click();
    await expect(page).toHaveURL(/\/solutions$/);

    await page.goBack();
    await nav.getByRole("link", { name: "Company" }).click();
    await expect(page).toHaveURL(/\/company$/);
  });

  test("skip link moves focus to main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });
});

test.describe("Mobile navigation", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("opens, lists links, and closes on Escape", async ({ page }) => {
    await page.goto("/");

    const openButton = page.getByRole("button", { name: "Open menu" });
    await expect(openButton).toBeVisible();
    await openButton.click();

    const panel = page.getByRole("dialog", { name: "Site menu" });
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("link", { name: "Products" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
  });

  test("closes after clicking a nav link and navigates there", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();

    const panel = page.getByRole("dialog", { name: "Site menu" });
    await panel.getByRole("link", { name: "Solutions" }).click();

    await expect(page).toHaveURL(/\/solutions$/);
    await expect(panel).toBeHidden();
  });

  test("does not allow background scroll while open", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();

    const overflow = await page.evaluate(() => document.body.style.overflow);
    expect(overflow).toBe("hidden");
  });
});
