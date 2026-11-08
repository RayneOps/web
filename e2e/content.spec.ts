import { expect, test } from "@playwright/test";

import { PAGES } from "./routes";

const DISCONTINUED = /openorbit|forgemind|aeryn|venturepilot|raynechat|operyn|orvia|novracademy|venture studio|portfolio/i;
const BANNED =
  /subject to confirmation|coming soon|unlock your potential|revolutioni[sz]e your business|cutting-edge|seamless innovation|transform your digital journey|empowering businesses/i;

test.describe("rendered content", () => {
  for (const path of PAGES) {
    test(`${path} contains no discontinued content`, async ({ page }) => {
      await page.goto(path);
      const html = await page.content();
      expect(html).not.toMatch(DISCONTINUED);
      expect(html).not.toMatch(BANNED);
      expect(html).not.toMatch(/newsletter|insights|unsubscri|mailing list|subscriber/i);
      await expect(page.locator('a[href*="insights"], a[href*="/products"], a[href*="/aeryn"]')).toHaveCount(0);
      await expect(page.locator('input[name="newsletter"], form[action*="newsletter"]')).toHaveCount(0);
    });

    test(`${path} makes no unsupported claims`, async ({ page }) => {
      await page.goto(path);
      const text = (await page.locator("main").textContent()) ?? "";
      expect(text).not.toMatch(/testimonial from|trusted by|\d+\+ (clients|customers)|case study:|guaranteed (leads|revenue|results)/i);
      expect(text).not.toMatch(/incorporated in|CAC-registered|registered company/i);
    });
  }
});

test.describe("broken links", () => {
  test("every internal link and in-page anchor resolves", async ({ page, request }) => {
    const checked = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path);
      const hrefs = await page.locator("a[href]").evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));
      for (const href of hrefs) {
        if (!href || /^(https?:|mailto:|tel:)/.test(href)) continue;
        const url = new URL(href, `http://localhost${path}`);
        if (!checked.has(url.pathname)) {
          checked.add(url.pathname);
          const response = await request.get(url.pathname, { maxRedirects: 0 });
          expect(response.status(), `${href} on ${path}`).toBe(200);
        }
        if (url.hash) {
          const target = await request.get(url.pathname);
          expect(await target.text(), `${href} on ${path}`).toContain(`id="${url.hash.slice(1)}"`);
        }
      }
    }
    expect(checked.size).toBeGreaterThanOrEqual(PAGES.length);
  });

  test("every external link is on the approved list", async ({ page }) => {
    const external = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path);
      const hrefs = await page.locator('a[href^="http"]').evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));
      hrefs.forEach((href) => external.add(href));
    }
    expect([...external].sort()).toEqual(["https://usman.rayneops.dev", "https://wa.me/2348070804833"]);
  });
});

test.describe("page requirements", () => {
  test("navigation has the approved items", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const labels = await page.getByRole("navigation", { name: "Primary" }).getByRole("link").allTextContents();
    expect(labels).toEqual(["AI & Automation", "GTM Engineering", "How We Work", "About", "Contact"]);
  });

  test("the homepage carries the approved headline and each required section", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText("AI agents and automation for the work that slows your business down.");
    for (const id of ["services-heading", "problems-heading", "examples-heading", "process-heading", "audience-heading", "safeguards-heading", "faq-heading", "cta-heading"]) {
      await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
    }
  });

  test("the AI page explains each of the six offerings in full", async ({ page }) => {
    await page.goto("/ai-automation");
    for (const id of ["ai-agents", "customer-enquiry-automation", "business-process-automation", "application-integrations", "document-knowledge", "custom-internal-tools"]) {
      const section = page.locator(`section[id="${id}"]`);
      await expect(section.getByText("The business problem")).toBeVisible();
      await expect(section.getByText("What we build")).toBeVisible();
      await expect(section.getByText("What you receive")).toBeVisible();
      await expect(section.getByRole("list", { name: /steps/ })).toBeVisible();
      await expect(section.getByText("Where human oversight applies")).toBeVisible();
    }
  });

  test("managed GTM operations is described as a scoped service", async ({ page }) => {
    await page.goto("/gtm-engineering");
    const section = page.locator('section[id="managed-gtm-operations"]');
    await expect(section.getByText("What RayneOps operates")).toBeVisible();
    await expect(section.getByText("What stays with you")).toBeVisible();
    await expect(section.getByText("What you receive")).toBeVisible();
  });

  test("the founder link is subtle and there is no founder portrait", async ({ page }) => {
    await page.goto("/about");
    const link = page.getByRole("link", { name: "founder of RayneOps" });
    await expect(link).toHaveAttribute("href", "https://usman.rayneops.dev");
    await expect(page.locator("main img")).toHaveCount(0);
  });
});
