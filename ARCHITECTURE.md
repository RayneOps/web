# Architecture

## Stack

Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript strict mode. Tailwind CSS v4 with tokens in `src/app/globals.css`. Zod validation on every public input. Brevo for transactional email and newsletter contacts. Upstash Redis for shared rate limits, with an in-memory fallback. Vitest for unit tests; Playwright for E2E and audits. Hosted on Vercel.

There is no database, no admin dashboard, and no authenticated area.

## Routes

| Route | Purpose |
|---|---|
| `/` | Positioning, two commercial capabilities, how we work, OpenOrbit, Aeryn, insights, contact CTA |
| `/solutions` | AI Automation overview, six offerings, process, FAQ |
| `/solutions/customer-enquiry-automation` | Customer Enquiry & Communication Automation |
| `/solutions/ai-agents-task-automation` | AI Agents & Task Automation |
| `/solutions/business-integrations` | Business Systems Integration |
| `/solutions/document-knowledge-automation` | Document & Knowledge Automation |
| `/solutions/digital-workplace` | Digital Workplace Solutions |
| `/solutions/custom-ai-systems` | Custom AI Systems |
| `/gtm` | GTM Systems & Services (separate offering) |
| `/products` | Active product (OpenOrbit) and the Aeryn venture listing |
| `/products/openorbit` | OpenOrbit detail |
| `/aeryn` | Aeryn Systems, by RayneOps |
| `/aeryn/forgemind` | ForgeMind, Aeryn's software initiative |
| `/insights`, `/insights/[slug]` | Articles and RayneOps Weekly signup and unsubscribe |
| `/company` | Company page |
| `/contact` | Project enquiry (`#project-enquiry`) and general contact |
| `/privacy`, `/privacy/requests`, `/cookies`, `/terms` | Legal and privacy |

**API routes**

| Route | Purpose | Unconfigured |
|---|---|---|
| `POST /api/enquiries` | Project enquiry to the HQ inbox | 503 with direct-email fallback |
| `POST /api/contact` | General contact to the HQ inbox | 502 with direct-email fallback |
| `POST /api/privacy-requests` | Privacy request to the HQ inbox | 503 with direct-email fallback |
| `POST /api/newsletter/subscribe` | Brevo Contacts subscription with double opt-in | 503 |
| `POST /api/newsletter/unsubscribe` | Blacklists an address in Brevo | 503 |

Success is reported only after Brevo accepts the request.

## Redirects (permanent, 308)

| From | To | Basis |
|---|---|---|
| `/products/aeryn-systems` | `/aeryn` | Owner-approved |
| `/products/forgemind` | `/aeryn/forgemind` | Owner-approved |
| `/solutions/ai-agents-agentic-systems` | `/solutions/ai-agents-task-automation` | Owner-approved equivalent offering |
| `/solutions/ai-chatbots-customer-support` | `/solutions/customer-enquiry-automation` | Owner-approved equivalent offering |

Each redirect resolves in one hop.

## Retired routes (HTTP 410)

Defined in `src/lib/data/retired.ts` and enforced by `src/proxy.ts`. Responses carry `X-Robots-Tag: noindex`.

- Products: `/products/venturepilot`, `/products/orvia`, `/products/operyn`, `/products/raynechat`, `/products/rayneops-store`
- Developer Hub: `/developer-hub` and subpaths
- RayneChat early access: `/early-access` and subpaths
- RayneChat and dispatch APIs: `/api/early-access/*`, `/api/integrations/raynechat/*`, `/api/cron/early-access`
- Superseded services with no equivalent: `/solutions/workflow-automation`, `/solutions/data-research-intelligence`, `/solutions/custom-software-integration`

Retired routes are not redirected to unrelated pages. Paths that were never public, such as `/admin` and `/newsletter/*` token pages, return 404.

## Unknown slugs

`src/proxy.ts` rewrites unknown product, Aeryn, solution, and insight slugs to an unmatched path, so Next returns a real 404 before streaming. This avoids soft 404s under Cache Components.

## Layout

```
src/
  app/                 Routes and API handlers (see tables above)
  components/
    layout/            Navbar, mobile menu, footer, breadcrumbs, cookie banner (loaded after hydration)
    marketing/         Hero, product card, venture detail template, service card, article preview
    forms/             Contact, project enquiry, newsletter, newsletter unsubscribe, privacy request
    ui/                Button, status badge, section heading (level prop), CTA, FAQ
    seo/               JSON-LD renderer
  lib/
    config/            site.ts (URLs, absolute URL helper), server-env.ts (enquiry recipient)
    data/              products, ventures, services, insights, nav, status, retired, catalog
    email/             Brevo transactional transport, templates, contact notification
    newsletter/        brevo-contacts.ts: subscribe, double opt-in, suppression, unsubscribe
    privacy/           cookie consent helpers, privacy-request email
    validations/       Zod schemas (contact, enquiry, corporate)
    rate-limit.ts      Upstash or in-memory limiter, scoped per form
    http/              API helpers, bounded body reader, client POST helper
    analytics/         consent-gated event hook (no provider loaded)
    seo/               metadata builder, JSON-LD builders
audit/                 Visual and interaction audits (separate Playwright config)
e2e/                   End-to-end specs
docs/archive/          Superseded documents, kept for reference
```

## Key decisions

- **Unavailable is not success.** Each form returns 503 or 502 when its service is missing or refuses the request. A response says "sent" or "subscribed" only after Brevo accepts it.
- **Provider acceptance is not inbox delivery.** The UI and documentation say so.
- **Newsletter consent and suppression live in Brevo.** Consent evidence is written as contact attributes plus Brevo's double opt-in record. A previously unsubscribed address is never re-added by the site.
- **Enquiry submitters are never added to lists.**
- **Honeypots answer generically** and send nothing.
- **Client bundle hygiene.** Client components import only pure modules. No server secret reaches the browser.
- **Performance choices.** `partialPrefetching` is disabled, the header has no backdrop blur, and the cookie banner loads after hydration. These were measured with Lighthouse; see `PRELAUNCH_AUDIT.md`.

## Testing

- Unit (80 tests): schemas, Brevo Contacts behaviour with a mocked provider, Brevo transactional transport, enquiry route, retired-route matching, catalogue integrity, metadata and JSON-LD, rate limiter, utilities.
- E2E (83 tests): navigation, products and Aeryn, six service pages, GTM boundaries, retired 410s, redirects, enquiry and contact forms (provider mocked, unconfigured, invalid, honeypot), newsletter and privacy unavailable states, removed admin routes, SEO and crawl controls.
- Audit (47 tests): screenshots at 375, 768, and 1440 px; overflow; axe WCAG 2A/AA; keyboard focus; labelled controls; mobile menu.
