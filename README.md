# RayneOps — Corporate Website

The official website for RayneOps: company and product marketing pages,
the RayneOps Solutions services division, an insights hub, and a
functional business-inquiry contact form.

## Stack

Next.js 16 (App Router) · TypeScript (strict) · Tailwind CSS v4 ·
react-hook-form + zod · next-themes · Vitest. See `ARCHITECTURE.md` for
how the pieces fit together.

## Getting started

```bash
npm install
cp .env.example .env.local   # see ENVIRONMENT.md for what each value does
npm run dev
```

The site runs at `http://localhost:3000`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run test` | Run the Vitest suite |
| `npx tsc --noEmit` | Type-check without emitting output |

## Documentation

- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — stack, directory layout, content model, design tokens
- [`BRAND_GUIDELINES.md`](./BRAND_GUIDELINES.md) — logo usage, color, typography
- [`ENVIRONMENT.md`](./ENVIRONMENT.md) — environment variables, email delivery status, rate limiting
- [`DEPLOYMENT.md`](./DEPLOYMENT.md) — deploying to Vercel or another Node host

## Editing content

Product, service, and insights content lives in `src/lib/data/` as typed
arrays, not scattered through page components. To change a product's
description, status, or capabilities, edit `src/lib/data/products.ts`; the
`/products` listing and that product's detail page both read from the same
entry automatically. The same pattern applies to `services.ts` (RayneOps
Solutions) and `insights.ts` (the articles hub).

## Known limitations

- The Brevo email integration is implemented but has not been tested
  against a live Brevo account — see "Email delivery status" in
  `ENVIRONMENT.md`.
- The contact form's rate limiting and duplicate-submission checks are
  in-memory and per-instance; see `ENVIRONMENT.md` for the implication if
  you deploy multiple instances.
- `/privacy` and `/terms` are explicitly marked as drafts pending legal
  review, not finished policies.
- The brand assets in `brand-assets/` are original work produced for this
  project, not a professionally reviewed identity system — see
  `BRAND_GUIDELINES.md`.
- Per-product and per-article Open Graph images are not generated
  dynamically; only a single site-wide Open Graph image exists
  (`src/app/opengraph-image.tsx`).
- End-to-end browser testing (Playwright) was not set up; verification for
  this build relied on `tsc`, `eslint`, `next build`, a production-server
  smoke test of every route, and the Vitest unit/component suite.
