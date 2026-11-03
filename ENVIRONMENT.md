# Environment variables

Copy `.env.example` to `.env.local` for development. In production, set these in the hosting provider. Never commit real values. Server-only secrets must not use the `NEXT_PUBLIC_` prefix.

Accessors that validate values live in `src/lib/config/server-env.ts`, `src/lib/db/supabase-store.ts`, `src/lib/security/admin.ts`, and `src/lib/email/transactional.ts`.

## Site

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Absolute origin for canonical URLs, sitemap, Open Graph, and email links. Falls back to `http://localhost:3000`. |
| `GOOGLE_SITE_VERIFICATION` | Optional | Google Search Console HTML-tag verification token. |
| `NEXT_PUBLIC_AERYN_NAME` | Optional | Display name for Aeryn Systems. Defaults to "Aeryn Systems" (a working name). The URL slug does not change. |
| `NEXT_PUBLIC_ANALYTICS_ID` | Optional | Reserved for a future analytics provider. No provider script is loaded today. |

## Venture websites

Each `VENTURE_URL_*` must be an `https://` URL. Anything else keeps "Visit Website" disabled as Coming Soon.

`VENTURE_URL_VENTUREPILOT`, `VENTURE_URL_OPENORBIT`, `VENTURE_URL_FORGEMIND`, `VENTURE_URL_ORVIA`, `VENTURE_URL_OPERYN`, `VENTURE_URL_RAYNECHAT`, `VENTURE_URL_AERYN`, `VENTURE_URL_STORE`.

## Storage (Supabase)

| Variable | Required | Purpose |
|---|---|---|
| `SUPABASE_URL` | For applications, newsletter, privacy requests, admin | Project URL. Must be `https://` (localhost is allowed for development). |
| `SUPABASE_SERVICE_ROLE_KEY` | Same | Server-only key. Bypasses row-level security. Never expose it to the browser. |

Apply `supabase/migrations/0001_corporate_site.sql` before first use. Without these values, every data-backed form returns a 503 "temporarily unavailable" response. Nothing is reported as saved.

## Email (Brevo)

| Variable | Required | Purpose |
|---|---|---|
| `BREVO_API_KEY` | For any email | Brevo API key. |
| `BREVO_SENDER_EMAIL` | For any email | Sender address verified in Brevo. |
| `BREVO_SENDER_NAME` | Optional | Sender display name. Defaults to "RayneOps". |
| `BUSINESS_INQUIRY_EMAIL` | For the contact form | Inbox that receives contact-form notifications. |

## Newsletter

| Variable | Default | Purpose |
|---|---|---|
| `NEWSLETTER_DOUBLE_OPT_IN` | on | Set to `false` only with counsel's agreement. Subscriptions then become active without a confirmation click. |

## RayneChat early access

| Variable | Required | Purpose |
|---|---|---|
| `RAYNECHAT_INVITATIONS_ENABLED` | Off unless `true` | Master switch for sending invitations. Invitations also require an administrator to authorize the cohort. |
| `RAYNECHAT_INTEGRATION_SECRET` | For activation callbacks | At least 32 characters. Shared with the RayneChat backend for HMAC signing. |
| `CRON_SECRET` | For scheduled dispatch | At least 16 characters. Sent as `Authorization: Bearer <secret>` to `POST /api/cron/early-access`. |

## Administration

| Variable | Required | Purpose |
|---|---|---|
| `ADMIN_PASSPHRASE` | For admin sign-in | At least 16 characters. Single operator passphrase. |
| `ADMIN_SESSION_SECRET` | For admin sign-in | At least 32 characters. Signs the 8-hour session cookie. |

## Rate limiting

| Variable | Required | Purpose |
|---|---|---|
| `UPSTASH_REDIS_REST_URL` | Recommended in production | Shared rate-limit and duplicate-submission store. |
| `UPSTASH_REDIS_REST_TOKEN` | Recommended in production | Token for the same database. |

Without these, rate limits are kept in memory, reset on restart, and are not shared across instances.
