import { products, type Product } from "./products";
import { ventures } from "./ventures";

export const allVentures: Product[] = [...products, ...ventures];

export function getAnyVenture(slug: string): Product | undefined {
  return allVentures.find((venture) => venture.slug === slug);
}
