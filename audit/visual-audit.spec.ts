import fs from "node:fs";
import path from "node:path";

import AxeBuilder from "@axe-core/playwright";
import { test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

const PAGES = [
  { name: "home", path: "/" },
  { name: "products", path: "/products" },
  { name: "product-detail", path: "/products/venturepilot" },
  { name: "product-detail-coming-soon", path: "/products/orvia" },
  { name: "solutions", path: "/solutions" },
  { name: "solution-detail", path: "/solutions/ai-agents-agentic-systems" },
  { name: "company", path: "/company" },
  { name: "contact", path: "/contact" },
  { name: "early-access", path: "/early-access" },
  { name: "early-access-apply", path: "/early-access/apply" },
  { name: "developer-hub", path: "/developer-hub" },
  { name: "aeryn-systems", path: "/products/aeryn-systems" },
  { name: "rayneops-store", path: "/products/rayneops-store" },
  { name: "cookies", path: "/cookies" },
  { name: "privacy-requests", path: "/privacy/requests" },
];

const OUT_DIR = path.resolve(__dirname, "../prelaunch-audit/screenshots");

test.describe("visual audit", () => {
  for (const viewport of VIEWPORTS) {
    for (const pageDef of PAGES) {
      test(`${pageDef.name} @ ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(pageDef.path, { waitUntil: "networkidle" });

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));

        fs.mkdirSync(OUT_DIR, { recursive: true });
        await page.screenshot({
          path: path.join(OUT_DIR, `${pageDef.name}-${viewport.name}.png`),
          fullPage: true,
        });

        if (overflow.scrollWidth > overflow.clientWidth + 1) {
          console.warn(
            `[overflow] ${pageDef.name} @ ${viewport.name}: scrollWidth=${overflow.scrollWidth} clientWidth=${overflow.clientWidth}`,
          );
        }

        {
          const results = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa"])
            .analyze();

          if (results.violations.length > 0) {
            console.warn(
              `[a11y] ${pageDef.name}:`,
              JSON.stringify(
                results.violations.map((v) => ({
                  id: v.id,
                  impact: v.impact,
                  nodes: v.nodes.length,
                  help: v.help,
                })),
              ),
            );
          }
        }
      });
    }
  }
});
