import { expect, test } from "@playwright/test";

test.describe("Cookie consent", () => {
  test("banner offers a necessary-only choice and remembers it", async ({ page, context }) => {
    await context.clearCookies();
    await page.goto("/");

    const banner = page.getByRole("region", { name: "Your privacy choices" });
    await expect(banner).toBeVisible();
    await banner.getByRole("button", { name: "Necessary only" }).click();
    await expect(banner).toBeHidden();

    await page.reload();
    await expect(page.getByRole("region", { name: "Your privacy choices" })).toBeHidden();
  });

  test("Cookie Policy page is reachable from the banner", async ({ page, context }) => {
    await context.clearCookies();
    await page.goto("/");
    await page.getByRole("region", { name: "Your privacy choices" }).getByRole("link", { name: "Cookie Policy" }).click();
    await expect(page).toHaveURL(/\/cookies$/);
    await expect(page.getByRole("heading", { name: "Cookie Policy", level: 1 })).toBeVisible();
  });
});

test.describe("Ventures", () => {
  test("Visit Website is disabled as Coming Soon when no verified URL is configured", async ({ page }) => {
    await page.goto("/products/openorbit");
    await expect(page.getByRole("button", { name: /Visit Website \(Coming Soon\)/ })).toBeDisabled();
    await expect(page.getByRole("link", { name: /Visit Website/ })).toHaveCount(0);
  });

  test("provisional Aeryn Systems page is labelled provisional", async ({ page }) => {
    await page.goto("/products/aeryn-systems");
    await expect(page.locator("#main-content").getByText("Provisional", { exact: true }).first()).toBeVisible();
    await expect(page.getByText(/working name/i).first()).toBeVisible();
  });

  test("RayneOps Store is Coming Soon with no invented products", async ({ page }) => {
    await page.goto("/products/rayneops-store");
    await expect(page.locator("#main-content").getByText("Coming Soon", { exact: true }).first()).toBeVisible();
    await expect(page.getByText(/No products, prices, or fulfillment partners/)).toBeVisible();
  });

  test("RayneChat links to early access with an honest status", async ({ page }) => {
    await page.goto("/products/raynechat");
    await expect(page.locator("#main-content").getByText("Early Access", { exact: true }).first()).toBeVisible();
    await page.getByRole("link", { name: "Apply for early access" }).click();
    await expect(page).toHaveURL(/\/early-access$/);
  });
});

test.describe("RayneChat early access", () => {
  test("landing page explains the timeline and that approval is not automatic", async ({ page }) => {
    await page.goto("/early-access");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Help shape RayneChat");
    await expect(page.getByText("Cohort 1 begins (target)")).toBeVisible();
    await expect(page.getByText("Paid access (target)")).toBeVisible();
    await expect(page.getByText(/Approval is not automatic/).first()).toBeVisible();
  });

  test("application page shows an unavailable state, never a success message, when storage is not configured", async ({ page }) => {
    await page.goto("/early-access/apply");
    await expect(page.locator('p[role="alert"]')).toContainText("temporarily unavailable");
    await expect(page.getByRole("status")).toHaveCount(0);
  });

  test("invitation links that are not valid say so", async ({ page }) => {
    await page.goto("/early-access/invite/not-a-real-token-value-0000000000");
    await expect(page.locator('p[role="alert"]')).toBeVisible();
  });
});

test.describe("Newsletter", () => {
  test("subscribing without storage shows unavailable, not success", async ({ page }) => {
    await page.goto("/developer-hub#newsletter");
    const form = page.getByRole("form", { name: "Subscribe to RayneOps Weekly" });
    await form.getByLabel("Email address").fill("reader@example.com");
    await form.getByLabel(/I agree to receive RayneOps Weekly/).check();
    await form.getByRole("button", { name: "Subscribe" }).click();

    await expect(page.locator('p[role="alert"]').filter({ hasText: "temporarily unavailable" })).toBeVisible();
    await expect(page.getByText(/Check your inbox/)).toHaveCount(0);
  });

  test("subscribing requires the newsletter consent box", async ({ page }) => {
    await page.goto("/developer-hub#newsletter");
    const form = page.getByRole("form", { name: "Subscribe to RayneOps Weekly" });
    await form.getByLabel("Email address").fill("reader@example.com");
    await form.getByRole("button", { name: "Subscribe" }).click();
    await expect(page.locator('p[role="alert"]').filter({ hasText: "consent box" })).toBeVisible();
  });
});

test.describe("Developer Hub", () => {
  test("category filter narrows the directory", async ({ page }) => {
    await page.goto("/developer-hub?category=Speech%20%26%20audio");
    await expect(page.getByRole("heading", { name: "Whisper" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ollama" })).toHaveCount(0);
  });

  test("source links open in a new tab with safe rel and show a verification date", async ({ page }) => {
    await page.goto("/developer-hub");
    const link = page.getByRole("link", { name: /View source \(github\.com\)/ }).first();
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
    await expect(page.getByText("Last verified").first()).toBeVisible();
  });
});

test.describe("Privacy", () => {
  test("privacy request form reports unavailable when storage is not configured", async ({ page }) => {
    await page.goto("/privacy/requests");
    await page.getByLabel("Email address").fill("reader@example.com");
    await page.getByLabel("Request type").selectOption("access");
    await page.getByRole("button", { name: "Submit request" }).click();
    await expect(page.locator('p[role="alert"]')).toContainText("temporarily unavailable");
  });
});

test.describe("Admin", () => {
  test("unauthenticated visitors are sent to the sign-in page", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("sign-in reports that administration is not configured when secrets are absent", async ({ page }) => {
    await page.goto("/admin/login");
    await expect(page.locator('p[role="alert"]')).toContainText("not configured");
  });
});

test.describe("SEO", () => {
  test("product pages declare an absolute canonical URL and breadcrumb structured data", async ({ page }) => {
    await page.goto("/products/venturepilot");
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toMatch(/^https?:\/\/.+\/products\/venturepilot$/);

    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"BreadcrumbList"'))).toBe(true);
  });

  test("unknown product and solution routes return HTTP 404", async ({ request }) => {
    expect((await request.get("/products/not-a-real-product")).status()).toBe(404);
    expect((await request.get("/solutions/not-a-real-service")).status()).toBe(404);
  });

  test("sitemap lists ventures and early access; robots blocks admin and API paths", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/early-access");
    expect(sitemap).toContain("/products/aeryn-systems");
    expect(sitemap).not.toContain("/admin");

    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /admin");
    expect(robots).toContain("Disallow: /api/");
  });
});
