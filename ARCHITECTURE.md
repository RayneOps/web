# Architecture

## Stack

Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript strict mode, Tailwind CSS v4 with tokens in `src/app/globals.css`, Zod on every public input. Brevo for transactional email. Upstash Redis for rate limiting. Vitest and Playwright. Hosted on Vercel.

There is no database, no user accounts and no authenticated area. All seven pages are statically prerendered.

## Routes

| Route | Purpose |
|---|---|
| `/` | What RayneOps does, who it helps, example workflows, process, safeguards, FAQ |
| `/ai-automation` | Six agentic AI and automation offerings, each with a workflow diagram |
| `/gtm-engineering` | GTM offerings, managed GTM operations, illustrative examples |
| `/how-we-work` | The six-stage engagement process |
| `/about` | Company, approach, principles |
| `/contact` | Enquiry form, direct email and WhatsApp |
| `/legal` | `#privacy`, `#terms`, `#cookies`, `#data-requests` |
| `POST /api/enquiry` | The one enquiry endpoint |

`src/lib/data/routes.ts` is the list of public pages, read by the sitemap and the E2E suite.

## Enquiry system

`src/app/api/enquiry/route.ts` runs, in order: content type, cross-origin check, per-IP rate limit, bounded body (16 KB), JSON parse, then `processEnquiry` in `src/lib/enquiry/process.ts`: validation, honeypot and fill-time checks, email configuration, duplicate check, notification, acknowledgement.

- Success is reported only after Brevo accepts the notification. A failed acknowledgement never changes the result.
- `src/lib/rate-limit.ts` replaces every identifier with an HMAC-SHA256 before storage. Keys start with `rayneops:site:`.
- **Fail closed.** In production, if Upstash or `RATE_LIMIT_HMAC_SECRET` is missing, or Redis errors or times out, the endpoint answers 503 with the direct email address and sends nothing. The in-memory limiter can never run on Vercel Production.
- The acknowledgement contains no free text from the form, and is limited to one per recipient per 10 minutes.
- `src/lib/data/service-interests.ts` is the single service-interest taxonomy.

## Brevo

`src/lib/email/transactional.ts` calls `POST /v3/smtp/email` to send enquiry notifications and acknowledgements. It is the site's only Brevo integration, and it never touches contacts or lists.

## Redirects and retired routes

- `src/lib/data/redirects.ts` holds all permanent redirects and is imported by `next.config.ts`. `next.config.ts` redirects run before the proxy. Host rules for `gtm.rayneops.dev` and `solutions.rayneops.dev` take effect only once those domains are attached to this project.
- `src/lib/data/retired.ts` lists retired paths. `src/proxy.ts` answers them with HTTP 410 and a generic body that names no product.

## Indexing protection

`isIndexableDeployment` in `src/lib/config/site.ts` allows indexing only for a build whose canonical host is `www.rayneops.dev` and that is not a Vercel preview. An apex `NEXT_PUBLIC_SITE_URL` is normalized to `www`. Otherwise `robots.txt` disallows everything and pages are `noindex`. Non-production Vercel deployments also send `X-Robots-Tag: noindex, nofollow`.

## Security headers

Set in `next.config.ts` for every route: Content-Security-Policy, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options`, Referrer-Policy and Permissions-Policy.

## Cache Components

`cacheComponents` is on. Route handlers must not export `runtime` or `dynamic`. The contact form reads `?interest=` in the browser so the page stays static.
