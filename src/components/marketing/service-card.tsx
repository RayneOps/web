import Link from "next/link";
import { ArrowRight, Bot, LineChart, MessageSquare, Plug, Workflow } from "lucide-react";

import type { Service } from "@/lib/data/services";
import { cn } from "@/lib/utils";

const ICONS = {
  agents: Bot,
  automation: Workflow,
  chatbots: MessageSquare,
  integration: Plug,
  intelligence: LineChart,
};

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  const Icon = ICONS[service.icon];

  return (
    <Link
      href={`/solutions/${service.slug}`}
      className={cn(
        "group flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/40",
        className,
      )}
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-lg font-semibold text-fg">
        {service.name}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">
        {service.shortDescription}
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
