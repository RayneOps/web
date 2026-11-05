import { expect, test } from "@playwright/test";

test.describe("Products", () => {
  test("lists OpenOrbit as the only active independent software product", async ({ page }) => {
    await page.goto("/products");
    const main = page.locator("#main-content");

    await expect(main.getByRole("link", { name: /OpenOrbit/ })).toBeVisible();
    await expect(main.getByRole("link", { name: /VenturePilot|RayneChat|Orvia|Operyn|RayneOps Store/ })).toHaveCount(0);
  });

  test("OpenOrbit page shows its real status and never claims general availability", async ({ page }) => {
    await page.goto("/products/openorbit");
    const main = page.locator("#main-content");

    await expect(main.getByRole("heading", { name: "OpenOrbit", level: 1 })).toBeVisible();
    await expect(main.getByText("In Development", { exact: true }).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Planned capabilities" })).toBeVisible();
    await expect(main.getByText(/not generally available/i).first()).toBeVisible();
  });

  test("OpenOrbit's Visit Website action stays disabled without a verified URL", async ({ page }) => {
    await page.goto("/products/openorbit");
    await expect(page.getByRole("button", { name: /Visit Website \(Coming Soon\)/ })).toBeDisabled();
    await expect(page.getByRole("link", { name: /Visit Website/ })).toHaveCount(0);
  });

  test("OpenOrbit covers the approved opportunity types", async ({ page }) => {
    await page.goto("/products/openorbit");
    const main = page.locator("#main-content");
    await expect(main.getByText(/scholarships, grants, fellowships, competitions, internships, and events/).first()).toBeVisible();
  });

  test("unknown product slugs return HTTP 404", async ({ request }) => {
    expect((await request.get("/products/not-a-real-product")).status()).toBe(404);
  });
});

test.describe("Aeryn Systems and ForgeMind", () => {
  test("Aeryn page is branded as a RayneOps venture with honest status", async ({ page }) => {
    await page.goto("/aeryn");
    const main = page.locator("#main-content");

    await expect(main.getByRole("heading", { name: "Aeryn Systems", level: 1 })).toBeVisible();
    await expect(main.getByText("by RayneOps").first()).toBeVisible();
    await expect(main.getByText(/No physical prototype, flight test, or aerial vehicle/)).toBeVisible();
  });

  test("Aeryn separates current experiments from long-term objectives", async ({ page }) => {
    await page.goto("/aeryn");
    await expect(page.locator("#main-content").getByText("Current experiments", { exact: true })).toBeVisible();
    await expect(page.locator("#main-content").getByText("Long-term objectives", { exact: true })).toBeVisible();
  });

  test("ForgeMind lives under Aeryn at /aeryn/forgemind", async ({ page }) => {
    await page.goto("/aeryn/forgemind");
    const main = page.locator("#main-content");
    await expect(main.getByRole("heading", { name: "ForgeMind", level: 1 })).toBeVisible();
    await expect(main.getByText("Private Alpha", { exact: true }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Aeryn Systems" }).first()).toHaveAttribute("href", "/aeryn");
  });

  test("ForgeMind is not presented as a general-purpose engineering assistant", async ({ page }) => {
    await page.goto("/aeryn/forgemind");
    await expect(page.locator("#main-content").getByText(/not a general-purpose engineering assistant/).first()).toBeVisible();
  });

  test("ForgeMind's planned work is not described as working", async ({ page }) => {
    await page.goto("/aeryn/forgemind");
    await expect(page.locator("#main-content").getByText(/Simulation workflows for aerial robotics \(planned/).first()).toBeVisible();
  });
});
