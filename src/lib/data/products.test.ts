import { describe, expect, it } from "vitest";

import { getProduct, getRelatedProducts, products } from "./products";

describe("product data", () => {
  it("finds a product by slug", () => {
    expect(getProduct("venturepilot")?.name).toBe("VenturePilot");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProduct("not-a-real-product")).toBeUndefined();
  });

  it("excludes the current product from related products", () => {
    const related = getRelatedProducts("venturepilot");
    expect(related.some((product) => product.slug === "venturepilot")).toBe(
      false,
    );
    expect(related).toHaveLength(products.length - 1);
  });

  it("every product has a non-empty capabilities and intendedUsers list", () => {
    for (const product of products) {
      expect(product.capabilities.length).toBeGreaterThan(0);
      expect(product.intendedUsers.length).toBeGreaterThan(0);
    }
  });
});
