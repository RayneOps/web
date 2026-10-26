export type ProductStatus =
  | "in-development"
  | "private-alpha"
  | "beta"
  | "coming-soon"
  | "live";

export const STATUS_LABEL: Record<ProductStatus, string> = {
  "in-development": "In Development",
  "private-alpha": "Private Alpha",
  beta: "Beta",
  "coming-soon": "Coming Soon",
  live: "Live",
};

// Tailwind classes keyed by status, using semantic tokens so badges stay
// legible in both themes without one-off colors.
export const STATUS_CLASSES: Record<ProductStatus, string> = {
  "in-development": "bg-border/40 text-fg-muted border-border-strong",
  "private-alpha": "bg-accent-soft text-accent border-accent-soft-border",
  beta: "bg-accent-soft text-accent border-accent-soft-border",
  "coming-soon": "bg-border/40 text-fg-muted border-border-strong",
  live: "bg-success-soft text-success border-success/30",
};

export function capabilitiesHeading(status: ProductStatus) {
  return status === "live" || status === "beta"
    ? "Capabilities"
    : "Planned capabilities";
}

export const STATUS_CTA_LABEL: Record<ProductStatus, string> = {
  "in-development": "Get in touch about this product",
  "private-alpha": "Request early access",
  beta: "Join the beta",
  "coming-soon": "Get in touch about this product",
  live: "Talk to us about this product",
};
