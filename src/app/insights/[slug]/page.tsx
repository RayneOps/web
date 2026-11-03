import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { articles, getArticle } from "@/lib/data/insights";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleSchema } from "@/lib/seo/schema";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const date = new Date(article.date);

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: article.title,
          description: article.excerpt,
          path: `/insights/${article.slug}`,
          datePublished: article.date,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.title },
        ]}
      />
      <article className="container-page max-w-2xl py-16 sm:py-20">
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
        <h1 className="balance-text mt-5 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {article.title}
        </h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-fg-muted">
          {article.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </>
  );
}
