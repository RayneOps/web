import { describe, expect, it } from "vitest";

import { AI_OFFERINGS } from "@/lib/data/ai-automation";
import { MANAGED_GTM } from "@/lib/data/gtm";
import { isRetiredPath, RETIRED_PREFIXES } from "@/lib/data/retired";
import { SITE_REDIRECTS } from "@/lib/data/redirects";
import { PUBLIC_ROUTES } from "@/lib/data/routes";

const PAGES = new Set<string>(PUBLIC_ROUTES.map((route) => route.path));
const AI_ANCHORS = new Set(AI_OFFERINGS.map((offering) => offering.id));
const LEGAL_ANCHORS = new Set(["privacy", "terms", "cookies", "data-requests"]);
const GTM_ANCHORS = new Set(["examples", MANAGED_GTM.id]);

function parse(destination: string) {
  const url = new URL(destination, "https://www.rayneops.dev");
  return { host: url.host, path: url.pathname, anchor: url.hash.slice(1) };
}

const FINAL_REDIRECTS = SITE_REDIRECTS.filter((redirect) => !redirect.destination.includes(":path"));
const CORPORATE = SITE_REDIRECTS.filter((redirect) => !redirect.has);
const hostRules = (host: string) => SITE_REDIRECTS.filter((redirect) => redirect.has?.[0].value === host);

describe("redirect map", () => {
  it("is entirely permanent and lands only on approved pages on the canonical domain", () => {
    for (const redirect of FINAL_REDIRECTS) {
      expect(redirect.permanent).toBe(true);
      const { host, path } = parse(redirect.destination);
      expect(host).toBe("www.rayneops.dev");
      expect(PAGES.has(path), `${redirect.source} -> ${path}`).toBe(true);
    }
  });

  it("uses only anchors that exist", () => {
    for (const redirect of FINAL_REDIRECTS) {
      const { path, anchor } = parse(redirect.destination);
      if (!anchor) continue;
      if (path === "/ai-automation") expect(AI_ANCHORS.has(anchor), anchor).toBe(true);
      else if (path === "/legal") expect(LEGAL_ANCHORS.has(anchor), anchor).toBe(true);
      else if (path === "/gtm-engineering") expect(GTM_ANCHORS.has(anchor), anchor).toBe(true);
      else throw new Error(`Unexpected anchor on ${path}`);
    }
  });

  it("has no chains: no destination is itself a redirect source", () => {
    const sources = new Set(CORPORATE.map((redirect) => redirect.source));
    for (const redirect of FINAL_REDIRECTS) expect(sources.has(parse(redirect.destination).path), redirect.source).toBe(false);
  });

  it("does not shadow an approved page on the main domain", () => {
    for (const redirect of CORPORATE) expect(PAGES.has(redirect.source), redirect.source).toBe(false);
  });

  it("sends the three legacy service URLs to the AI & Automation page", () => {
    for (const source of ["/solutions/workflow-automation", "/solutions/custom-software-integration", "/solutions/data-research-intelligence"]) {
      expect(CORPORATE.find((redirect) => redirect.source === source)?.destination).toBe("/ai-automation");
    }
  });

  it("sends old legal pages to their sections", () => {
    const find = (source: string) => CORPORATE.find((redirect) => redirect.source === source)?.destination;
    expect(find("/privacy")).toBe("/legal#privacy");
    expect(find("/terms")).toBe("/legal#terms");
    expect(find("/cookies")).toBe("/legal#cookies");
    expect(find("/privacy/requests")).toBe("/legal#data-requests");
  });

  it("puts each subdomain's catch-all last among its rules", () => {
    for (const host of ["rayneops.dev", "gtm.rayneops.dev", "solutions.rayneops.dev"]) {
      const rules = hostRules(host);
      expect(rules.at(-1)?.source).toBe("/:path*");
      expect(rules.filter((rule) => rule.source === "/:path*")).toHaveLength(1);
    }
  });

  it("evaluates host rules before path rules", () => {
    const firstCorporate = SITE_REDIRECTS.findIndex((redirect) => !redirect.has);
    const lastHost = SITE_REDIRECTS.reduce((last, redirect, index) => (redirect.has ? index : last), -1);
    expect(lastHost).toBeLessThan(firstCorporate);
  });

  it("never redirects a retired path", () => {
    for (const redirect of CORPORATE) expect(isRetiredPath(redirect.source), redirect.source).toBe(false);
  });
});

describe("retired routes", () => {
  it.each(["/products", "/products/openorbit", "/aeryn", "/aeryn/forgemind", "/insights", "/insights/choosing-what-to-automate-first", "/api/newsletter/subscribe"])(
    "%s is retired",
    (path) => expect(isRetiredPath(path)).toBe(true),
  );

  it.each(["/", "/ai-automation", "/productsfoo", "/insightsful", "/legal", "/api/enquiry"])("%s is not retired", (path) =>
    expect(isRetiredPath(path)).toBe(false),
  );

  it("does not retire any approved page", () => {
    for (const { path } of PUBLIC_ROUTES) expect(RETIRED_PREFIXES).not.toContain(path);
  });
});
