import { expect, test } from "@playwright/test";

// Retired initiatives must answer 410 Gone. Each entry is a path the owner has discontinued with no replacement.
const RETIRED_PATHS = [
  "/products/venturepilot",
  "/products/orvia",
  "/products/operyn",
  "/products/raynechat",
  "/products/rayneops-store",
  "/developer-hub",
  "/developer-hub?category=AI%20models",
  "/early-access",
  "/early-access/apply",
  "/api/early-access/applications",
  "/api/integrations/raynechat/activation",
  "/api/cron/early-access",
];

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

  test("Cookie Policy is reachable from the banner", async ({ page, context }) => {
    await context.clearCookies();
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("region", { name: "Your privacy choices" }).getByRole("link", { name: "Cookie Policy" }).click();
    await expect(page).toHaveURL(/\/cookies$/, { timeout: 15_000 });
    await expect(page.getByRole("heading", { name: "Cookie Policy", level: 1 })).toBeVisible();
  });
});

test.describe("Homepage V3 narrative", () => {
  test("hero states the approved positioning and CTAs", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Engineering intelligent systems. Building what comes next.");
    const main = page.locator("#main-content");
    await expect(main.getByRole("link", { name: "Discuss a Project" }).first()).toHaveAttribute("href", "/contact#project-enquiry");
    await expect(main.getByRole("link", { name: "Explore Our Work" }).first()).toBeVisible();
  });

  test("presents the two commercial capabilities separately", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "GTM Systems & Services", level: 3 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "AI Automation Services", level: 3 })).toBeVisible();
  });

  test("features OpenOrbit and the Aeryn flagship, and mentions no discontinued initiative", async ({ page }) => {
    await page.goto("/");
    const main = page.locator("#main-content");
    await expect(main.getByText("OpenOrbit: opportunity intelligence")).toBeVisible();
    await expect(main.getByText("Aeryn Systems", { exact: true }).first()).toBeVisible();
    await expect(main.getByText("by RayneOps").first()).toBeVisible();

    const text = (await main.textContent()) ?? "";
    for (const retired of ["VenturePilot", "RayneChat", "Orvia", "Operyn", "Developer Hub", "RayneOps Store", "Early access"]) {
      expect(text).not.toContain(retired);
    }
  });

  test("makes no claim of selected client work", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /selected work|case stud|our clients/i })).toHaveCount(0);
  });
});

test.describe("Retired routes", () => {
  for (const path of RETIRED_PATHS) {
    test(`${path} returns 410 Gone, not indexable`, async ({ request }) => {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status()).toBe(410);
      expect(response.headers()["x-robots-tag"]).toContain("noindex");
    });
  }

  test("retired pages do not appear in the sitemap", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const path of ["/products/venturepilot", "/products/raynechat", "/products/rayneops-store", "/developer-hub", "/early-access"]) {
      expect(sitemap).not.toContain(path);
    }
  });

  test("retired pages do not appear in navigation", async ({ page }) => {
    await page.goto("/");
    const links = await page.locator("a[href]").evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href") ?? ""));
    for (const path of ["/products/venturepilot", "/products/raynechat", "/products/orvia", "/products/operyn", "/products/rayneops-store", "/developer-hub", "/early-access"]) {
      expect(links.some((href) => href === path || href.startsWith(`${path}#`))).toBe(false);
    }
  });
});

test.describe("Permanent redirects", () => {
  test("/products/aeryn-systems redirects permanently to /aeryn in one hop", async ({ request }) => {
    const response = await request.get("/products/aeryn-systems", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toMatch(/\/aeryn$/);
    expect((await request.get("/aeryn", { maxRedirects: 0 })).status()).toBe(200);
  });

  test("/products/forgemind redirects permanently to /aeryn/forgemind in one hop", async ({ request }) => {
    const response = await request.get("/products/forgemind", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toMatch(/\/aeryn\/forgemind$/);
    expect((await request.get("/aeryn/forgemind", { maxRedirects: 0 })).status()).toBe(200);
  });

  test("redirected URLs land on the page in a browser", async ({ page }) => {
    await page.goto("/products/forgemind");
    await expect(page).toHaveURL(/\/aeryn\/forgemind$/);
    await expect(page.getByRole("heading", { name: "ForgeMind", level: 1 })).toBeVisible();
  });
});

test.describe("Newsletter (RayneOps Weekly on Insights)", () => {
  test("subscribing without storage shows unavailable, never success", async ({ page }) => {
    await page.goto("/insights#newsletter");
    const form = page.getByRole("form", { name: "Subscribe to RayneOps Weekly" });
    await form.getByLabel("Email address").fill("reader@example.com");
    await form.getByLabel(/I agree to receive RayneOps Weekly/).check();
    await form.getByRole("button", { name: "Subscribe" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText("temporarily unavailable");
    await expect(page.getByText(/Check your inbox/)).toHaveCount(0);
  });

  test("subscribing requires the newsletter consent box", async ({ page }) => {
    await page.goto("/insights#newsletter");
    const form = page.getByRole("form", { name: "Subscribe to RayneOps Weekly" });
    await form.getByLabel("Email address").fill("reader@example.com");
    await form.getByRole("button", { name: "Subscribe" }).click();
    await expect(page.locator('p[role="alert"]')).toContainText("Please tick the consent box");
  });
});

test.describe("Project enquiries", () => {
  const enquiryForm = (page: import("@playwright/test").Page) => page.getByRole("form", { name: "Project enquiry" });

  async function fillEnquiry(page: import("@playwright/test").Page) {
    const form = enquiryForm(page);
    await form.getByLabel("Full name").fill("Ada Obi");
    await form.getByLabel("Work email", { exact: true }).fill("ada@example.com");
    await form.getByLabel("Project category").selectOption("AI Automation: Customer enquiries");
    await form.getByLabel("Project description", { exact: true }).fill("We need an assistant that triages inbound property enquiries.");
    await form.getByLabel(/I agree that RayneOps may reply/).check();
    return form;
  }

  test("offers separate GTM and AI Automation categories", async ({ page }) => {
    await page.goto("/contact#project-enquiry");
    const options = await enquiryForm(page).getByLabel("Project category").locator("option").allTextContents();
    expect(options.some((o) => o.startsWith("GTM:"))).toBe(true);
    expect(options.some((o) => o.startsWith("AI Automation:"))).toBe(true);
  });

  test("valid submission shows success only after the provider accepts it (provider mocked)", async ({ page }) => {
    await page.route("**/api/enquiries", async (route) => {
      await route.fulfill({ status: 201, json: { ok: true, sent: true, message: "Your enquiry has been sent. We will reply to your work email." } });
    });
    await page.goto("/contact#project-enquiry");
    const form = await fillEnquiry(page);
    await form.getByRole("button", { name: "Discuss a Project" }).click();

    await expect(page.getByRole("status")).toContainText("Your enquiry has been sent");
  });

  test("provider failure shows an honest error with the direct-email fallback", async ({ page }) => {
    await page.route("**/api/enquiries", async (route) => {
      await route.fulfill({
        status: 502,
        json: { ok: false, code: "delivery_failed", message: "Enquiries are temporarily unavailable. Please email rayneops.hq@gmail.com directly." },
      });
    });
    await page.goto("/contact#project-enquiry");
    const form = await fillEnquiry(page);
    await form.getByRole("button", { name: "Discuss a Project" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText("rayneops.hq@gmail.com");
    await expect(page.getByText("Your enquiry has been sent")).toHaveCount(0);
  });

  test("unconfigured email reports unavailable, not success (no provider call)", async ({ page }) => {
    await page.goto("/contact#project-enquiry");
    const form = await fillEnquiry(page);
    await form.getByRole("button", { name: "Discuss a Project" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText("rayneops.hq@gmail.com");
    await expect(page.getByText("Your enquiry has been sent")).toHaveCount(0);
  });

  test("invalid input is rejected with a field error", async ({ page }) => {
    await page.goto("/contact#project-enquiry");
    const form = enquiryForm(page);
    await form.getByLabel("Full name").fill("Ada Obi");
    await form.getByLabel("Work email", { exact: true }).fill("ada@example.com");
    await form.getByLabel("Project category").selectOption("GTM: Managed AI GTM");
    await form.getByLabel("Project description", { exact: true }).fill("too short");
    await form.getByLabel(/I agree that RayneOps may reply/).check();
    await form.getByRole("button", { name: "Discuss a Project" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText("at least 20 characters");
  });

  test("spam protection: a filled honeypot is answered without sending (API)", async ({ request }) => {
    const response = await request.post("/api/enquiries", {
      data: {
        fullName: "Bot Account",
        workEmail: "bot@example.com",
        projectCategory: "GTM: GTM Technology",
        projectDescription: "Automated filler text that should never be delivered.",
        consent: true,
        website: "http://spam.example",
      },
    });
    expect(response.status()).toBe(202);
    expect((await response.json()).sent).toBe(false);
  });

  test("the enquiry endpoint rejects malformed JSON", async ({ request }) => {
    const response = await request.post("/api/enquiries", { headers: { "Content-Type": "application/json" }, data: "{not json" });
    expect(response.status()).toBe(400);
  });
});

test.describe("Privacy requests", () => {
  test("reports unavailable when storage is not configured", async ({ page }) => {
    await page.goto("/privacy/requests");
    await page.getByLabel("Email address").fill("reader@example.com");
    await page.getByLabel("Request type").selectOption("access");
    await page.getByRole("button", { name: "Submit request" }).click();
    await expect(page.locator('p[role="alert"]')).toContainText("temporarily unavailable");
  });
});

test.describe("Removed administration", () => {
  test("the custom admin dashboard and sign-in are no longer served", async ({ request }) => {
    expect((await request.get("/admin", { maxRedirects: 0 })).status()).toBe(404);
    expect((await request.get("/admin/login", { maxRedirects: 0 })).status()).toBe(404);
  });
});

test.describe("SEO and crawl controls", () => {
  test("product pages declare an absolute canonical URL and breadcrumb structured data", async ({ page }) => {
    await page.goto("/products/openorbit");
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toMatch(/^https?:\/\/.+\/products\/openorbit$/);

    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"BreadcrumbList"'))).toBe(true);
  });

  test("no page marks an unreleased product as SoftwareApplication", async ({ page }) => {
    for (const path of ["/products/openorbit", "/aeryn/forgemind", "/aeryn"]) {
      await page.goto(path);
      const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(jsonLd.join(" ")).not.toContain('"SoftwareApplication"');
    }
  });

  test("the sitemap lists current canonical URLs only", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    for (const path of ["/", "/solutions", "/gtm", "/products", "/products/openorbit", "/aeryn", "/aeryn/forgemind", "/insights", "/contact"]) {
      expect(paths).toContain(path);
    }
    expect(paths).not.toContain("/products/aeryn-systems");
    expect(paths).not.toContain("/products/forgemind");
    expect(paths.some((p) => p.startsWith("/api/") || p.startsWith("/admin"))).toBe(false);
  });

  test("robots blocks API paths and points to the sitemap", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).not.toContain("Disallow: /admin");
    expect(robots).toContain("Disallow: /api/");
    expect(robots).toContain("Sitemap:");
  });

  test("unknown routes return HTTP 404", async ({ request }) => {
    expect((await request.get("/not-a-real-route-anywhere")).status()).toBe(404);
  });
});
