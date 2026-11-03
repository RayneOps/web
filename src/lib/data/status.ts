export type ProductStatus =
  | "planned"
  | "provisional"
  | "in-development"
  | "private-alpha"
  | "early-access"
  | "beta"
  | "coming-soon"
  | "live";

export const STATUS_LABEL: Record<ProductStatus, string> = {
  planned: "Planned",
  provisional: "Provisional",
  "in-development": "In Development",
  "private-alpha": "Private Alpha",
  "early-access": "Early Access",
  beta: "Beta",
  "coming-soon": "Coming Soon",
  live: "Live",
};

// Semantic tokens only, so badges stay legible in every theme. See BRAND_GUIDELINES.md.
export const STATUS_CLASSES: Record<ProductStatus, string> = {
  planned: "bg-border/40 text-fg-muted border-border-strong",
  provisional: "bg-warning-soft text-warning border-warning/30",
  "in-development": "bg-border/40 text-fg-muted border-border-strong",
  "private-alpha": "bg-accent-soft text-accent border-accent-soft-border",
  "early-access": "bg-accent-soft text-accent border-accent-soft-border",
  beta: "bg-accent-soft text-accent border-accent-soft-border",
  "coming-soon": "bg-border/40 text-fg-muted border-border-strong",
  live: "bg-success-soft text-success border-success/30",
};

const SHIPPING_STATUSES: ReadonlySet<ProductStatus> = new Set([
  "early-access",
  "beta",
  "live",
]);

export function capabilitiesHeading(status: ProductStatus) {
  return SHIPPING_STATUSES.has(status) ? "Capabilities" : "Planned capabilities";
}

export const STATUS_CTA_LABEL: Record<ProductStatus, string> = {
  planned: "Get in touch about this product",
  provisional: "Get in touch about this product",
  "in-development": "Get in touch about this product",
  "private-alpha": "Request early access",
  "early-access": "Apply for early access",
  beta: "Join the beta",
  "coming-soon": "Get in touch about this product",
  live: "Talk to us about this product",
};
