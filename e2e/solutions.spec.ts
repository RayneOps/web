import { expect, test } from "@playwright/test";

const SIX_OFFERINGS = [
  { slug: "customer-enquiry-automation", name: "Customer Enquiry & Communication Automation" },
  { slug: "ai-agents-task-automation", name: "AI Agents & Task Automation" },
  { slug: "business-integrations", name: "Business Systems Integration" },
  { slug: "document-knowledge-automation", name: "Document & Knowledge Automation" },
  { slug: "digital-workplace", name: "Digital Workplace Solutions" },
  { slug: "custom-ai-systems", name: "Custom AI Systems" },
];

test.describe("AI Automation services", () => {
  test("lists exactly the six approved offerings", async ({ page }) => {
    await page.goto("/solutions");
    const main = page.locator("#main-content");
    for (const offering of SIX_OFFERINGS) {
      await expect(main.getByRole("heading", { name: offering.name, exact: true })).toBeVisible();
    }
    await expect(main.getByRole("heading", { name: /Workflow Automation|Chatbots|Data, Research/ })).toHaveCount(0);
  });

  test("the Solutions page presents AI Automation and points GTM to its own page", async ({ page }) => {
    await page.goto("/solutions");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("AI automation");
    await expect(page.locator("#main-content").getByRole("link", { name: "GTM Systems" })).toHaveAttribute("href", "/gtm");
  });

  for (const offering of SIX_OFFERINGS) {
    test(`${offering.name} page has a project CTA that reaches the enquiry form`, async ({ page }) => {
      await page.goto(`/solutions/${offering.slug}`);
      await expect(page.getByRole("heading", { name: offering.name, level: 1 })).toBeVisible();
      await expect(page.getByRole("heading", { name: "The problem" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Our approach" })).toBeVisible();

      await page.waitForLoadState("networkidle");
      // Dismiss the fixed cookie banner first, as a visitor would, so it cannot cover the CTA.
      const banner = page.getByRole("region", { name: "Your privacy choices" });
      if (await banner.waitFor({ state: "visible", timeout: 3_000 }).then(() => true, () => false)) {
        await banner.getByRole("button", { name: "Necessary only" }).click();
      }
      await page.getByRole("link", { name: "Discuss a Project" }).first().click();
      await expect(page).toHaveURL(/\/contact#project-enquiry$/, { timeout: 15_000 });
      await expect(page.locator("#project-enquiry")).toBeVisible();
    });
  }

  test("example workflows are labelled illustrative, not delivered results", async ({ page }) => {
    await page.goto("/solutions/customer-enquiry-automation");
    await expect(page.locator("#main-content").getByText(/Illustrative:/).first()).toBeVisible();
  });

  test("unknown service slugs return HTTP 404", async ({ request }) => {
    expect((await request.get("/solutions/not-a-real-service")).status()).toBe(404);
  });
});

test.describe("GTM is a separate offering", () => {
  test("GTM page is its own route, not nested under Solutions", async ({ page }) => {
    await page.goto("/gtm");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Go-to-market");
    await expect(page).toHaveURL(/\/gtm$/);
  });

  test("GTM page does not offer self-service signup or a live platform", async ({ page }) => {
    await page.goto("/gtm");
    const main = page.locator("#main-content");
    await expect(main.getByText(/no public signup, no subscription, and no demo account/)).toBeVisible();
    await expect(main.getByRole("button", { name: /sign up|subscribe|buy|start free/i })).toHaveCount(0);
    await expect(main.getByRole("link", { name: /sign up|start free|pricing/i })).toHaveCount(0);
  });

  test("GTM page does not promise sales or meetings", async ({ page }) => {
    await page.goto("/gtm");
    // The sentence sits in a closed FAQ accordion, so check the content rather than visibility.
    await expect(page.locator("#main-content")).toContainText(/will not promise outcomes/i);
  });
});

test.describe("Retired service URLs", () => {
  test("superseded services with an equivalent offering redirect permanently", async ({ request }) => {
    const response = await request.get("/solutions/ai-agents-agentic-systems", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toMatch(/\/solutions\/ai-agents-task-automation$/);
  });

  test("the redirect target resolves with HTTP 200 (no chain)", async ({ request }) => {
    const response = await request.get("/solutions/ai-chatbots-customer-support", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toMatch(/\/solutions\/customer-enquiry-automation$/);
    expect((await request.get("/solutions/customer-enquiry-automation", { maxRedirects: 0 })).status()).toBe(200);
  });

  test("superseded services with no equivalent return HTTP 410 Gone", async ({ request }) => {
    expect((await request.get("/solutions/workflow-automation", { maxRedirects: 0 })).status()).toBe(410);
    expect((await request.get("/solutions/data-research-intelligence", { maxRedirects: 0 })).status()).toBe(410);
  });
});
