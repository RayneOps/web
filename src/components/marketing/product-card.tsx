import Link from "next/link";
import { ArrowRight, Compass, Hammer, Rocket, Sparkles } from "lucide-react";

import type { Product } from "@/lib/data/products";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

const ICONS = {
  venturepilot: Rocket,
  openorbit: Compass,
  forgemind: Hammer,
  orvia: Sparkles,
};

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const Icon = ICONS[product.icon];

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        "group flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/40",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <StatusBadge status={product.status} />
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-fg">
        {product.name}
      </h3>
      <p className="mt-1 text-sm font-medium text-accent">{product.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">
        {product.shortDescription}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
        Learn more
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
