import Link from "next/link";

import type { Article } from "@/lib/data/insights";

export function ArticlePreview({ article }: { article: Article }) {
  const date = new Date(article.date);

  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/40"
    >
      <div className="flex items-center gap-3 text-xs text-fg-muted">
        <span className="rounded-full border border-border px-2.5 py-1 font-medium text-accent">
          {article.category}
        </span>
        <time dateTime={article.date}>
          {date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-fg group-hover:text-accent">
        {article.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted">
        {article.excerpt}
      </p>
    </Link>
  );
}
