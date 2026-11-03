# Architecture

## Stack

- Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript strict mode.
- Tailwind CSS v4, design tokens in `src/app/globals.css`.
- Zod for validation on every public input. react-hook-form on client forms.
- Supabase (Postgres, service-role access only) for applications, subscribers, and privacy requests.
- Brevo for transactional email.
- Upstash Redis for shared rate limits, with an in-memory fallback.
- Vitest (unit) and Playwright (end-to-end, accessibility, and visual audit).

## Layout

```
src/
  app/                    Routes. Public pages, API route handlers, /admin.
    api/                  early-access, newsletter, privacy-requests, integrations, cron, contact
    early-access/         Landing, apply, invite/[token], manage
    newsletter/           confirm, unsubscribe, preferences
    products/[slug]/      Software products and engineering/commerce ventures
    developer-hub/        Tools directory and RayneOps Weekly signup
    admin/                Passphrase-protected administration (noindex)
    proxy.ts              (src/proxy.ts) 404 rewrite for unknown detail slugs
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
  components/
    layout/               Navbar, mobile nav, footer, breadcrumbs (emits BreadcrumbList), cookie banner
    marketing/            Venture detail template, product card, service card, hero
    forms/                Client forms: contact, early access, newsletter, privacy, manage, invite
    admin/                Login form
    seo/                  JSON-LD renderer
    ui/                   Button, status badge, section heading, CTA, FAQ
  lib/
    config/               site.ts (URLs, RayneChat timeline), server-env.ts (secrets, flags)
    data/                 products, ventures, services, insights, developer-hub, status, nav, catalog
    db/                   store.ts (interface), supabase-store.ts, memory-store.ts (tests only), index.ts
    early-access/         timeline and service (state machine, invitations, activation)
    newsletter/           subscribe, confirm, unsubscribe, preferences
    privacy/              cookie consent helpers, privacy-request service
    security/             tokens, HMAC integration signatures, admin session
    email/                Brevo transport, templates
    seo/                  metadata builder, JSON-LD builders
    validations/          Zod schemas (contact, corporate)
    analytics/            consent-gated event hook
    http/                 API helpers, bounded body reader, client POST helper
    rate-limit.ts         Upstash or in-memory limiter, scoped per form
supabase/migrations/      Schema, RLS, redeem_invitation function
audit/                    Visual and accessibility audit (separate Playwright config)
e2e/                      End-to-end specs
```

## Key design decisions

**Persistence is behind an interface.** Services take a `RowStore`. Production uses Supabase; the in-memory store exists only so unit tests can exercise the same invariants (unique constraints, single-use redemption). Routes return 503 when storage is not configured.

**Unavailable is not success.** Every data-backed form returns 503 when the backing service is missing, and the UI shows a warning, not a confirmation. A response says "saved" only after a row was inserted.

**Tokens are never stored in plain text.** Manage tokens, invitation tokens, and newsletter confirm and manage tokens are random, shown once in an email, and stored as SHA-256 hashes.

**Single-use invitations are atomic.** `redeem_invitation` is a single `UPDATE … WHERE status = 'sent' AND expires_at > now() RETURNING *`, so concurrent clicks cannot both succeed.

**The website does not grant RayneChat access.** The activation endpoint records a timestamp that the RayneChat backend reports. Entitlements belong to that backend.

**Honeypots answer with generic success** and store nothing, so bots get no signal.

**Cache Components.** Pages that depend on request time (`connection()`), cookies, or search parameters place that work inside a `<Suspense>` boundary so the static shell still prerenders. Detail pages for unknown slugs are rejected by the proxy (see `SEO_STRATEGY.md`).

**Admin is interim.** A single operator passphrase is checked with a constant-time comparison, and a signed httpOnly cookie lasts 8 hours. Server actions re-check the session on every mutation, not only in the page. The plan is to move to RayneOps Command identity.

**Content is code.** Products, services, insights, and the developer directory are typed data in `src/lib/data/`. Changes are reviewed as code.

## Request flow: application

1. Client validates with Zod, then POSTs to `/api/early-access/applications`.
2. Route checks storage → rate limit → body size → schema → honeypot → application window.
3. `submitApplication` inserts with `consent_terms_at` and a hashed manage token.
4. On success the route sends the receipt email. The response reports whether the email was sent.

## Testing

- Unit (`npm test`): state machines, invitation single-use, activation idempotency, newsletter double opt-in, HMAC and admin session, timeline, schemas, metadata and JSON-LD, catalog integrity.
- End-to-end (`npm run test:e2e`): navigation, mobile menu, product and solution flows, contact form, cookie banner, early-access and newsletter unavailable states, Developer Hub filters, admin gate, SEO headers, unknown-route 404s.
- Audit (`npm run audit:visual`): screenshots of 15 pages at 375, 768, and 1440 px; horizontal-overflow check; axe WCAG 2A/AA scan at every viewport.
