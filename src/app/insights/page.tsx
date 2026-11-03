import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/seo/metadata";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ArticlePreview } from "@/components/marketing/article-preview";
import { SectionHeading } from "@/components/ui/section-heading";
import { articles } from "@/lib/data/insights";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Writing from RayneOps on AI engineering, agentic systems, workflow automation, and product development.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
      <div className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Insights"
          title="Writing on AI engineering, agentic systems, and automation"
          description="Practical thinking from the work of building RayneOps's products and services."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticlePreview key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </>
  );
}
