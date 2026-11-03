# SEO strategy and implementation

This document records what the site does for search, what it deliberately does not do, and what must be verified after launch. No ranking or indexing outcome is guaranteed.

## Implemented

- **Canonical URLs**: every indexable page sets an absolute canonical from `NEXT_PUBLIC_SITE_URL` through `buildPageMetadata` (`src/lib/seo/metadata.ts`).
- **Titles and descriptions**: unique per route. The root layout provides a title template (`%s | RayneOps`).
- **Open Graph and Twitter**: per-route metadata. Product and solution pages use generated 1200×630 images (`opengraph-image.tsx`).
- **Robots**: noindex for admin, invitation, manage, and newsletter-token pages. `robots.txt` disallows `/api/`, `/admin`, and token paths.
- **Sitemap**: generated from the same data the pages render from. `lastModified` comes from content records, not a fixed timestamp. Token pages and forms are excluded.
- **Structured data**, limited to accurate types:
  - `Organization` and `WebSite` (site-wide).
  - `BreadcrumbList` (every breadcrumb trail).
  - `Service` for each solution.
  - `Article` for each insight.
  - `WebPage` for venture pages.
  - Products are **not** marked up as `SoftwareApplication` and no offers, ratings, or prices are declared, because none of the products is generally available.
  - JSON-LD is serialized with `<` escaped.
- **HTTP 404 for unknown slugs**: `src/proxy.ts` rewrites requests for unknown product, solution, and insight slugs to an unmatched path, so Next returns a real 404 before streaming. Verified against a production build. Known routes return 200.
- **Search Console readiness**: set `GOOGLE_SITE_VERIFICATION` to the HTML-tag token and it appears in the head.
- **Privacy-conscious analytics hooks**: events are only dispatched after the visitor accepts analytics (`src/lib/analytics/track.ts`). They carry only a fixed event name and a slug.

## Deliberately not done

- No keyword stuffing, doorway pages, or templated city/service pages.
- No reviews, testimonials, customer counts, or ratings in structured data.
- No promises about ranking or indexing.

## Duplicate content across future venture sites

Each future standalone site in `Landing-Pages/` must have its own descriptive copy. Do not reuse the corporate product text verbatim on a venture domain: use `rel="canonical"` on the venture site to point to its own domain once it exists, and avoid cross-domain duplicates.

## Redirects

There are no redirects in the configuration today. When a venture gets its own domain, add permanent (308) redirects from the corporate page to the venture site, and keep the corporate page for context.

## Post-launch checks (not yet done)

1. Submit `sitemap.xml` in Search Console and confirm coverage.
2. Confirm the canonical host (with or without `www`) matches `NEXT_PUBLIC_SITE_URL`.
3. Run the Rich Results Test on the home, a product page, a solution page, and an insight.
4. Check Core Web Vitals in field data once traffic exists. Lab checks were not run in this pass.
5. Review the 404 response on a real deployment, since the proxy rewrite depends on the platform honouring rewrites.

## Known gaps

- The tablet and mobile Lighthouse scores have not been measured.
- Images in `brand-assets/` are SVG. Raster favicons and social images beyond the generated Open Graph images were not produced in this pass.
