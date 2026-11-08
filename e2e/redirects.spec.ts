import { expect, test } from "@playwright/test";

import { SITE_REDIRECTS } from "../src/lib/data/redirects";

function concretePath(source: string) {
  return source === "/:path*" ? "/some/unknown/old-page" : source;
}

test.describe("permanent redirects", () => {
  for (const redirect of SITE_REDIRECTS) {
    const host = redirect.has?.[0].value;
    test(`${host ?? "rayneops.dev"}${redirect.source}`, async ({ request }) => {
      const response = await request.get(concretePath(redirect.source), {
        maxRedirects: 0,
        headers: host ? { host } : {},
      });
      expect(response.status()).toBe(308);
      expect(response.headers()["location"]).toBe(redirect.destination);
    });
  }

  test("destinations resolve in one hop, with no chain", async ({ request }) => {
    const seen = new Set(SITE_REDIRECTS.map((redirect) => new URL(redirect.destination, "https://rayneops.dev").pathname));
    for (const path of seen) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(200);
    }
  });

  test("subdomain rules do not fire on the main host", async ({ request }) => {
    expect((await request.get("/services", { maxRedirects: 0 })).status()).toBe(404);
    expect((await request.get("/about", { maxRedirects: 0 })).status()).toBe(200);
  });
});

const RETIRED = [
  "/products",
  "/products/openorbit",
  "/products/venturepilot",
  "/products/orvia",
  "/products/operyn",
  "/products/raynechat",
  "/products/rayneops-store",
  "/products/aeryn-systems",
  "/products/forgemind",
  "/aeryn",
  "/aeryn/forgemind",
  "/insights",
  "/insights/what-makes-an-agent-actually-agentic",
  "/insights/approval-steps-belong-inside-the-workflow",
  "/insights/choosing-what-to-automate-first",
  "/developer-hub",
  "/early-access",
  "/early-access/apply",
  "/api/early-access/apply",
  "/api/integrations/raynechat/events",
  "/api/cron/early-access",
  "/api/newsletter/subscribe",
  "/api/newsletter/unsubscribe",
];

test.describe("retired routes", () => {
  for (const path of RETIRED) {
    test(`${path} is 410 with a generic body`, async ({ request }) => {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status()).toBe(410);
      expect(response.headers()["x-robots-tag"]).toBe("noindex");
      const body = await response.text();
      expect(body).toContain("no longer available");
      expect(body).not.toMatch(/openorbit|forgemind|aeryn|venturepilot|raynechat|operyn|orvia|insights|newsletter/i);
    });
  }
});

test("unknown URLs are a real 404", async ({ request }) => {
  expect((await request.get("/this-page-does-not-exist")).status()).toBe(404);
  expect((await request.get("/solutions/not-a-service", { maxRedirects: 0 })).status()).toBe(404);
});
