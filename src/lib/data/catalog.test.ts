import { describe, expect, it } from "vitest";

import { developerTools } from "./developer-hub";
import { products } from "./products";
import { ventures } from "./ventures";

const ALL = [...products, ...ventures];

describe("venture catalog integrity", () => {
  it("has unique slugs and website environment keys", () => {
    expect(new Set(ALL.map((v) => v.slug)).size).toBe(ALL.length);
    expect(new Set(ALL.map((v) => v.websiteEnvKey)).size).toBe(ALL.length);
  });

  it("explains the status of every venture", () => {
    for (const venture of ALL) {
      expect(venture.statusNote.length).toBeGreaterThan(20);
    }
  });

  it("never marks an unreleased venture as live", () => {
    const unreleased = ALL.filter((v) => ["planned", "provisional", "coming-soon", "in-development"].includes(v.status));
    for (const venture of unreleased) expect(venture.status).not.toBe("live");
  });

  it("lists no technologies for planned ventures that have no sources", () => {
    for (const venture of ALL.filter((v) => v.status === "planned")) {
      expect(venture.technologies).toEqual([]);
    }
  });

  it("includes the approved ventures", () => {
    const slugs = ALL.map((v) => v.slug);
    expect(slugs).toEqual(expect.arrayContaining(["venturepilot", "openorbit", "forgemind", "orvia", "operyn", "raynechat", "aeryn-systems", "rayneops-store"]));
  });
});

describe("developer tool directory", () => {
  it("contains only https GitHub source links with a verification date and a known license", () => {
    for (const tool of developerTools) {
      expect(tool.sourceUrl.startsWith("https://github.com/")).toBe(true);
      expect(tool.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(tool.license).not.toBe("NOASSERTION");
    }
  });
});
