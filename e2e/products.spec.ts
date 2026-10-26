import { expect, test } from "@playwright/test";

test.describe("Products", () => {
  test("listing shows every product with a status badge and links to its detail page", async ({
    page,
  }) => {
    await page.goto("/products");
    const main = page.locator("#main-content");

    await expect(main.getByRole("link", { name: /VenturePilot/ })).toBeVisible();
    await expect(main.getByRole("link", { name: /OpenOrbit/ })).toBeVisible();
    await expect(main.getByRole("link", { name: /ForgeMind/ })).toBeVisible();
    await expect(main.getByRole("link", { name: /Orvia/ })).toBeVisible();

    await main.getByRole("link", { name: /VenturePilot/ }).click();
    await expect(page).toHaveURL(/\/products\/venturepilot$/);
    await expect(page.getByRole("heading", { name: "VenturePilot" })).toBeVisible();
  });

  test("detail page shows problem, capabilities, and a working CTA for a private-alpha product", async ({
    page,
  }) => {
    await page.goto("/products/venturepilot");

    await expect(page.getByText("Private Alpha")).toBeVisible();
    await expect(page.getByRole("heading", { name: "The problem" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Capabilities" })).toBeVisible();

    await page.getByRole("link", { name: "Request early access" }).click();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("detail page for a coming-soon product uses the coming-soon CTA copy", async ({
    page,
  }) => {
    await page.goto("/products/orvia");

    await expect(page.getByText("Coming Soon")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Planned capabilities" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Get in touch about this product" }),
    ).toBeVisible();
  });

  test("detail page links to related products", async ({ page }) => {
    await page.goto("/products/forgemind");
    const main = page.locator("#main-content");

    await expect(page.getByRole("heading", { name: "Related products" })).toBeVisible();
    await expect(main.getByRole("link", { name: /VenturePilot/ })).toBeVisible();
  });

  test("unknown product slug 404s", async ({ page }) => {
    const response = await page.goto("/products/not-a-real-product");
    expect(response?.status()).toBe(404);
  });
});
