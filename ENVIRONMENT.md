# Environment variables

Copy `.env.example` to `.env.local` for local development. In production,
set these in your hosting provider's environment variable settings.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Base URL used for absolute URLs in page metadata, `sitemap.xml`, and `robots.txt`. Defaults to `http://localhost:3000` if unset. |
| `BREVO_API_KEY` | For email delivery | API key for your [Brevo](https://www.brevo.com/) account, used to send the contact-form notification email. |
| `BREVO_SENDER_EMAIL` | For email delivery | A sender address verified in your Brevo account. |
| `BUSINESS_INQUIRY_EMAIL` | For email delivery | The inbox that should receive new business inquiries from `/contact`. |
| `UPSTASH_REDIS_REST_URL` | Recommended for production | REST URL for an [Upstash Redis](https://upstash.com/) database, used to back the contact form's rate limiter and duplicate-submission check. |
| `UPSTASH_REDIS_REST_TOKEN` | Recommended for production | REST token for the same Upstash Redis database. |

## Email delivery status

The Brevo integration (`src/lib/email/brevo.ts`) is fully implemented —
request shape, error handling, and the API route around it — but it has
**not been exercised against a live Brevo account** in this environment.
Treat it as implemented but unverified until you've sent a real test
submission with real credentials configured.

If `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, or `BUSINESS_INQUIRY_EMAIL` are
missing, the contact API still validates and rate-limits submissions
correctly, but intentionally returns a `502` instead of attempting to send
mail or silently succeeding — so a misconfigured deployment fails loudly
in your own testing rather than quietly dropping inquiries.

## Rate limiting

The contact API's rate limiter and duplicate-submission check
(`src/lib/rate-limit.ts`) are backed by [Upstash Redis](https://upstash.com/)
when `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set. Both
checks then share state across every server instance and survive
restarts/redeploys — the recommended configuration for production.

If those two variables are **not** set, the module falls back to its
original in-memory implementation (a `Map` keyed by client IP), which:

- Resets whenever the server process restarts or redeploys.
- Does **not** share state across multiple server instances.

That fallback is fine for local development and a single-instance
deployment, but any deployment behind a load balancer with multiple
instances should configure Upstash. This fallback path has been unit
tested (`src/lib/rate-limit.test.ts`); the Upstash-backed path is unit
tested against a mocked client only — it has **not** been exercised
against a live Upstash database in this environment.
