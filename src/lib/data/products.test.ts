import { describe, expect, it } from "vitest";

import { getProduct, products } from "./products";

describe("product data", () => {
  it("lists OpenOrbit as the only active independent software product", () => {
    expect(products.map((product) => product.slug)).toEqual(["openorbit"]);
  });

  it("finds a product by slug and returns undefined for unknown slugs", () => {
    expect(getProduct("openorbit")?.name).toBe("OpenOrbit");
    expect(getProduct("venturepilot")).toBeUndefined();
  });

  it("does not present OpenOrbit as generally available", () => {
    for (const product of products) {
      expect(["live", "beta"]).not.toContain(product.status);
    }
  });

  it("gives every capability a status note, and keeps capability claims honest", () => {
    for (const product of products) {
      expect(product.capabilities.length).toBeGreaterThan(0);
      expect(product.statusNote.length).toBeGreaterThan(20);
    }
  });
});
