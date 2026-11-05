import { expect, test, type Page } from "@playwright/test";

// The contact page hosts two forms: the general contact form and the project enquiry.
// Scope every interaction to the general form so labels are not ambiguous.
function generalForm(page: Page) {
  return page.locator("form").filter({ has: page.locator("#name") });
}

async function fillValidGeneralForm(page: Page) {
  const form = generalForm(page);
  await form.getByLabel("Name", { exact: true }).fill("Jordan Smith");
  await form.getByLabel("Email", { exact: true }).fill("jordan@example.com");
  await form.getByLabel("Inquiry type").selectOption("General Business Inquiry");
  await form
    .getByLabel("Project description", { exact: true })
    .fill("We would like to automate our customer onboarding workflow.");
  await form.getByLabel(/I agree that RayneOps/).check();
  return form;
}

test.describe("General contact form", () => {
  test("shows validation errors for an empty submission", async ({ page }) => {
    await page.goto("/contact");
    await generalForm(page).getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Enter your full name.")).toBeVisible();
    await expect(page.getByText("Enter a valid email address.").first()).toBeVisible();
    await expect(page.getByText("Select an inquiry type.")).toBeVisible();
    await expect(page.getByText("Tell us a bit more about the project (at least 20 characters).")).toBeVisible();
    await expect(page.getByText("You must agree before submitting this form.")).toBeVisible();
  });

  test("flags an invalid email address", async ({ page }) => {
    await page.goto("/contact");
    const form = generalForm(page);
    await form.getByLabel("Name", { exact: true }).fill("Jordan Smith");
    await form.getByLabel("Email", { exact: true }).fill("not-an-email");
    await form.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Enter a valid email address.").first()).toBeVisible();
  });

  test("flags a project description under 20 characters", async ({ page }) => {
    await page.goto("/contact");
    const form = generalForm(page);
    await form.getByLabel("Project description", { exact: true }).fill("too short");
    await form.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Tell us a bit more about the project (at least 20 characters).")).toBeVisible();
  });

  test("submits successfully when the API accepts the message (API mocked)", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({ json: { ok: true } });
    });
    await page.goto("/contact");
    await fillValidGeneralForm(page);
    await generalForm(page).getByRole("button", { name: "Send message" }).click();

    await expect(page.getByRole("status")).toContainText("Thanks — your message is on its way.");
  });

  test("shows the server's error message when the API rejects the message (API mocked)", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({ status: 429, json: { ok: false, error: "Too many requests. Please try again later." } });
    });
    await page.goto("/contact");
    await fillValidGeneralForm(page);
    await generalForm(page).getByRole("button", { name: "Send message" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText("Too many requests. Please try again later.");
  });
});
