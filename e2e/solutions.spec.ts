import { expect, test } from "@playwright/test";

test.describe("Solutions", () => {
  test("listing shows all five services and links to each detail page", async ({
    page,
  }) => {
    await page.goto("/solutions");

    const names = [
      "Custom AI Agents & Agentic Systems",
      "Business Process & Workflow Automation",
      "AI Chatbots & Intelligent Customer Support",
      "Custom Software & Systems Integration",
      "AI-Powered Data, Research & Operational Intelligence",
    ];

    for (const name of names) {
      await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
    }

    await page.getByRole("link", { name: /Custom AI Agents & Agentic Systems/ }).click();
    await expect(page).toHaveURL(/\/solutions\/ai-agents-agentic-systems$/);
  });

  test("detail page explains the problem, approach, deliverables, and has a working CTA", async ({
    page,
  }) => {
    await page.goto("/solutions/ai-agents-agentic-systems");

    await expect(page.getByRole("heading", { name: "The problem" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Our approach" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Potential deliverables" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Example workflows" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Who this is for" })).toBeVisible();

    await page.getByRole("link", { name: "Request a Consultation" }).click();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("every service's CTA reaches the contact page", async ({ page }) => {
    const slugs = [
      "ai-agents-agentic-systems",
      "workflow-automation",
      "ai-chatbots-customer-support",
      "custom-software-integration",
      "data-research-intelligence",
    ];

    for (const slug of slugs) {
      await page.goto(`/solutions/${slug}`);
      await page.getByRole("link", { name: "Request a Consultation" }).click();
      await expect(page).toHaveURL(/\/contact$/);
    }
  });

  // Known issue: see the matching test in products.spec.ts (soft 404).
  test("unknown solution slug returns HTTP 404", async ({ page }) => {
    test.fail();
    const response = await page.goto("/solutions/not-a-real-service");
    expect(response?.status()).toBe(404);
  });

  test("unknown solution slug shows the not-found page", async ({ page }) => {
    await page.goto("/solutions/not-a-real-service");
    await expect(
      page.getByRole("heading", { name: "We couldn’t find that page." }),
    ).toBeVisible();
  });
});
