import { expect, test } from "@playwright/test";

// Keyboard, focus, and mobile-menu checks that axe does not cover.

test.describe("keyboard and focus", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("focus ring is visible on the first primary navigation link", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab"); // skip link
    await page.keyboard.press("Tab"); // logo
    await page.keyboard.press("Tab"); // first primary link
    const focused = page.locator(":focus");
    await expect(focused).toHaveText(/Solutions/);
    const outline = await focused.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
  });

  test("every form control on the contact page has an associated label", async ({ page }) => {
    await page.goto("/contact");
    const unlabelled = await page.locator("input:not([type=hidden]):not([tabindex='-1']), select, textarea").evaluateAll((els) =>
      els
        .filter((el) => {
          const id = el.getAttribute("id");
          const hasLabel = id ? !!document.querySelector(`label[for="${id}"]`) : false;
          return !hasLabel && !el.getAttribute("aria-label") && !el.closest("label");
        })
        .map((el) => el.outerHTML.slice(0, 120)),
    );
    expect(unlabelled).toEqual([]);
  });

  test("the enquiry form reports errors through an alert region", async ({ page }) => {
    await page.goto("/contact#project-enquiry");
    const form = page.getByRole("form", { name: "Project enquiry" });
    await form.getByLabel("Full name").fill("Ada Obi");
    await form.getByLabel("Work email", { exact: true }).fill("ada@example.com");
    await form.getByLabel("Project category").selectOption("GTM: Managed AI GTM");
    await form.getByLabel("Project description", { exact: true }).fill("too short");
    await form.getByLabel(/I agree that RayneOps may reply/).check();
    await form.getByRole("button", { name: "Discuss a Project" }).click();
    await expect(page.locator('p[role="alert"]')).toBeVisible();
  });
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("menu opens as a labelled dialog with a close control", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close menu" })).toBeVisible();
    await page.screenshot({ path: "prelaunch-audit/screenshots/mobile-menu-open.png" });
  });

  test("the trigger button announces its expanded state", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Open menu" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await trigger.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toBeVisible();
  });
});
