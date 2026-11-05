import { describe, expect, it } from "vitest";

import { allVentures } from "./catalog";
import { products } from "./products";
import { ventures } from "./ventures";
import { RETIRED_ROUTES, retiredRouteFor } from "./retired";

describe("venture catalog integrity", () => {
  it("has unique slugs and website environment keys", () => {
    expect(new Set(allVentures.map((v) => v.slug)).size).toBe(allVentures.length);
    expect(new Set(allVentures.map((v) => v.websiteEnvKey)).size).toBe(allVentures.length);
  });

  it("explains the status of every venture", () => {
    for (const venture of allVentures) {
      expect(venture.statusNote.length).toBeGreaterThan(20);
    }
  });

  it("never marks an unreleased venture as live", () => {
    const unreleased = allVentures.filter((v) => ["planned", "provisional", "coming-soon", "in-development"].includes(v.status));
    for (const venture of unreleased) expect(venture.status).not.toBe("live");
  });

  it("includes the current ventures and no discontinued ones", () => {
    const slugs = allVentures.map((v) => v.slug);
    expect(slugs).toEqual(expect.arrayContaining(["openorbit", "aeryn-systems", "forgemind"]));
    for (const retired of ["venturepilot", "orvia", "operyn", "raynechat", "rayneops-store"]) {
      expect(slugs).not.toContain(retired);
    }
  });

  it("keeps ForgeMind under Aeryn rather than as a standalone product", () => {
    expect(products.map((p) => p.slug)).not.toContain("forgemind");
    expect(ventures.map((v) => v.slug)).toContain("forgemind");
  });
});

describe("retired routes", () => {
  it("matches retired product and programme paths, including subpaths where declared", () => {
    expect(retiredRouteFor("/products/venturepilot")?.initiative).toBe("VenturePilot AI");
    expect(retiredRouteFor("/early-access/apply")).toBeDefined();
    expect(retiredRouteFor("/developer-hub")).toBeDefined();
    expect(retiredRouteFor("/api/cron/early-access")).toBeDefined();
  });

  it("does not match active routes", () => {
    expect(retiredRouteFor("/products/openorbit")).toBeUndefined();
    expect(retiredRouteFor("/aeryn")).toBeUndefined();
    expect(retiredRouteFor("/gtm")).toBeUndefined();
    expect(retiredRouteFor("/early-access-policy")).toBeUndefined();
  });

  it("has no duplicate entries", () => {
    const paths = RETIRED_ROUTES.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
  });
});
