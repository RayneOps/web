# Architecture

## Stack

- **Next.js 16** (App Router, Turbopack, React 19, TypeScript strict mode)
- **Tailwind CSS v4** (CSS-first config via `@theme` in `src/app/globals.css`)
- **next-themes** for light/dark theme switching (class-based, respects system preference by default, dark-first)
- **react-hook-form + zod** for the contact form
- **lucide-react** for interface icons
- **motion** installed for future restrained animation use (not required by any current page)
- **Vitest + React Testing Library** for unit/component tests

There is no separate backend. The one piece of server logic — the contact
form's email notification — is a single Next.js Route Handler
(`src/app/api/contact/route.ts`), which is enough for this site's needs and
avoids standing up infrastructure nothing else here requires.

## Directory structure

```
src/
  app/                    Routes (App Router). One folder per route segment.
    products/[slug]/      Dynamic product pages (VenturePilot, OpenOrbit, ForgeMind, Orvia)
    solutions/[slug]/      Dynamic service pages (the 5 RayneOps Solutions offerings)
    insights/[slug]/       Dynamic article pages
    api/contact/route.ts   Contact form submission handler
    sitemap.ts, robots.ts  Generated from the same data used to render the site
    icon.svg, apple-icon.tsx, opengraph-image.tsx   Next.js metadata-file conventions for favicons/social images
  components/
    layout/                Navbar, mobile nav, footer, breadcrumbs, theme provider/switcher
    ui/                    Generic, content-agnostic primitives (Button, Card, StatusBadge, FaqAccordion, CtaSection, SectionHeading)
    marketing/             Content-aware building blocks (Logo, ProductCard, ServiceCard, ArticlePreview, Hero, the hero graphic)
    forms/                 ContactForm (the only form on the site)
  lib/
    data/                  Single source of truth for products, services, nav, insights, and status labels — see "Content model" below
    validations/           Zod schemas
    email/                 Brevo integration
    rate-limit.ts, utils.ts
brand-assets/              Source SVGs for the logo system — see BRAND_GUIDELINES.md
```

## Content model

Products, services, and insight articles are plain TypeScript data arrays
in `src/lib/data/`, not a CMS or MDX pipeline. This was a deliberate choice
for a site this size: the content is structured and small enough that a
typed array is easier to keep consistent (e.g. every product must declare
a `status`) than a separate content system would be to set up and
maintain. Each page route reads from these arrays and from `getProduct` /
`getService` / `getArticle` lookup helpers; dynamic routes use
`generateStaticParams` so every product/service/article page is static at
build time.

If the content volume grows significantly (many more articles, frequent
non-developer edits), migrating `insights` specifically to MDX files is the
natural next step — the article page component already renders from a
`body: string[]` shape that maps cleanly onto MDX content.

### Product status

Every product declares a `status` (`in-development | private-alpha | beta
| coming-soon | live`) in `src/lib/data/products.ts`. This drives the
status badge shown everywhere the product appears, the "Planned
capabilities" vs. "Capabilities" heading on its detail page, and the CTA
label. Statuses were set conservatively from each product's own repository
(where `VenturePilot` and `ForgeMind` self-describe as private alpha in
their READMEs); update this field as real status changes, rather than the
page templates.

## Design tokens

All color is defined once as CSS custom properties in
`src/app/globals.css` — a light palette on `:root` and a dark palette under
`.dark` (toggled by `next-themes`) — then re-exposed to Tailwind via
`@theme inline` so components use ordinary utility classes (`bg-surface`,
`text-fg-muted`, `border-border`) instead of hardcoded colors. This is the
only place theme colors should be defined; adding a hardcoded hex value
anywhere else will break theme-switching for that element.

## SEO

Metadata is set per-route via the App Router's `metadata` / `generateMetadata`
exports, with a shared title template and default Open Graph/Twitter data
in the root layout. `sitemap.ts` and `robots.ts` are generated from the
same product/service/article data the pages render from, so they can't
drift out of sync with what's actually on the site.
