import { expect, test } from "@playwright/test";

test.describe("Contact form", () => {
  test("shows validation errors for an empty submission", async ({ page }) => {
    await page.goto("/contact");

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Enter your full name.")).toBeVisible();
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(page.getByText("Select an inquiry type.")).toBeVisible();
    await expect(
      page.getByText("Tell us a bit more about the project (at least 20 characters)."),
    ).toBeVisible();
    await expect(
      page.getByText("You must agree before submitting this form."),
    ).toBeVisible();
  });

  test("flags an invalid email address", async ({ page }) => {
    await page.goto("/contact");

    await page.getByLabel("Name").fill("Jordan Smith");
    await page.getByLabel("Email").fill("not-an-email");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  });

  test("flags a project description under 20 characters", async ({ page }) => {
    await page.goto("/contact");

    await page.getByLabel("Project description").fill("too short");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(
      page.getByText("Tell us a bit more about the project (at least 20 characters)."),
    ).toBeVisible();
  });

  test("submits successfully with valid data (API mocked)", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({ json: { ok: true } });
    });

    await page.goto("/contact");

    await page.getByLabel("Name").fill("Jordan Smith");
    await page.getByLabel("Email").fill("jordan@example.com");
    await page
      .getByLabel("Inquiry type")
      .selectOption("General Business Inquiry");
    await page
      .getByLabel("Project description")
      .fill("We would like to automate our customer onboarding workflow.");
    await page.getByLabel(/I agree that RayneOps/).check();

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByRole("status")).toContainText(
      "Thanks — your message is on its way.",
    );
  });

  test("shows a server error message when the API call fails (API mocked)", async ({
    page,
  }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 429,
        json: { ok: false, error: "Too many requests. Please try again later." },
      });
    });

    await page.goto("/contact");

    await page.getByLabel("Name").fill("Jordan Smith");
    await page.getByLabel("Email").fill("jordan@example.com");
    await page
      .getByLabel("Inquiry type")
      .selectOption("General Business Inquiry");
    await page
      .getByLabel("Project description")
      .fill("We would like to automate our customer onboarding workflow.");
    await page.getByLabel(/I agree that RayneOps/).check();

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText(
      "Too many requests. Please try again later.",
    );
  });
});
