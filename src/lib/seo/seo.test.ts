import { describe, expect, it } from "vitest";

import { buildPageMetadata } from "./metadata";
import { breadcrumbSchema, organizationSchema } from "./schema";

describe("page metadata", () => {
  it("builds an absolute canonical URL from the configured site origin", () => {
    const meta = buildPageMetadata({ title: "Products", description: "d", path: "/products" });
    expect(meta.alternates?.canonical).toBe("http://localhost:3000/products");
    expect(meta.robots).toEqual({ index: true, follow: true });
  });

  it("marks private pages noindex", () => {
    const meta = buildPageMetadata({ title: "Admin", description: "d", path: "/admin", noindex: true });
    expect(meta.robots).toEqual({ index: false, follow: false });
  });
});

describe("structured data", () => {
  it("emits organization data without offers or ratings", () => {
    const schema = organizationSchema();
    expect(schema["@type"]).toBe("Organization");
    expect(JSON.stringify(schema)).not.toMatch(/aggregateRating|offers/);
  });

  it("builds breadcrumbs with positions and item URLs only for linked items", () => {
    const schema = breadcrumbSchema([
      { label: "Home", href: "/" },
      { label: "Products", href: "/products" },
      { label: "VenturePilot" },
    ]);
    const items = schema.itemListElement as { position: number; item?: string }[];
    expect(items.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(items[1].item).toBe("http://localhost:3000/products");
    expect(items[2].item).toBeUndefined();
  });
});
