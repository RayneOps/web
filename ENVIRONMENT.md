# Environment variables

Every variable the code reads, grouped by purpose. The code is the authority: `src/lib/config/site.ts`, `src/lib/config/server-env.ts`, `src/lib/email/transactional.ts`, `src/lib/email/brevo.ts`, `src/lib/newsletter/brevo-contacts.ts`, `src/lib/rate-limit.ts`, `src/lib/data/*.ts`, `src/lib/seo/metadata.ts`, `src/app/layout.tsx`.

## Rules

- Production values are set in the **Vercel project settings** (Settings → Environment Variables), once per environment: Production, Preview, and Development. Never commit real values.
- `.env.example` lists names only, with blank values. For local development, copy it to `.env.local`, which is git-ignored.
- Only `NEXT_PUBLIC_*` variables reach browser bundles. None of them is a secret.
- Every secret below is server-only. Route handlers read them at request time.
- A missing service never reports success. Forms return 503 with a direct-email fallback instead.
- Claude and the repository never need production secret values. Set them in Vercel directly.

## Site identity and metadata

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes, production** | `http://localhost:3000` | Origin for canonical URLs, sitemap, robots, Open Graph, and links in newsletter email. **Set to `https://rayneops.dev` in Vercel Production.** |
| `GOOGLE_SITE_VERIFICATION` | Optional | none | Search Console HTML-tag token, emitted in the head |
| `NEXT_PUBLIC_AERYN_NAME` | Optional | `Aeryn Systems` | Display name for the Aeryn venture. The URL slug does not change |

### `NEXT_PUBLIC_SITE_URL` safeguards

- A production build with a localhost origin logs a `[site-url]` warning. It does not fail the build. Read the build log before every production release.
- A development run with `https://rayneops.dev` logs a `[site-url]` warning. Keep `.env.local` on `http://localhost:3000`.
- An invalid value falls back to `http://localhost:3000` and logs a warning.
- Preview deployments on Vercel should also set the value to their own preview origin, or accept localhost metadata for previews only.

## Venture websites

| Variable | Venture | Notes |
|---|---|---|
| `VENTURE_URL_OPENORBIT` | OpenOrbit | Set only to a verified `https://` URL. Unset keeps "Visit Website" disabled |
| `VENTURE_URL_FORGEMIND` | ForgeMind | As above |
| `VENTURE_URL_AERYN` | Aeryn Systems | As above |

Any non-`https` value is ignored.

## Business enquiries (Brevo transactional)

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `BREVO_API_KEY` | Yes | none | Brevo API key. Server-only. Sent only in the `api-key` header |
| `BREVO_SENDER_EMAIL` | Yes | none | Sender address verified in Brevo |
| `BREVO_SENDER_NAME` | Optional | `RayneOps` | Sender display name |
| `ENQUIRY_RECIPIENT` | Optional | `rayneops.hq@gmail.com` | Inbox for project enquiries, general contact, and privacy requests |

Enquiry notifications are addressed to the recipient and carry the enquirer's address as reply-to. Enquiry submitters are never added to Brevo contacts or marketing lists.

Privacy requests use the same recipient and transport. Nothing is stored in a database.

Without `BREVO_API_KEY` and `BREVO_SENDER_EMAIL`, enquiry and privacy forms report "temporarily unavailable" with the direct address rayneops.hq@gmail.com. Success is shown only after Brevo accepts the message. Brevo acceptance is not proof of inbox delivery.

## Newsletter (Brevo Contacts)

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `BREVO_NEWSLETTER_LIST_ID` | Yes | none | Numeric id of the Brevo list that holds RayneOps Insights subscribers |
| `NEWSLETTER_DOUBLE_OPT_IN` | Optional | on (any value except `false`) | Confirmation email before a subscription is active. Set `false` only with counsel's agreement |
| `BREVO_DOUBLE_OPTIN_TEMPLATE_ID` | Yes while double opt-in is on | none | Numeric id of the Brevo double opt-in template. Must contain Brevo's double opt-in confirmation link |
| `BREVO_DOUBLE_OPTIN_REDIRECT_URL` | Optional | `https://rayneops.dev/insights` | Where Brevo sends subscribers after they confirm |

Without the list id, or without the template id while double opt-in is on, subscription returns 503. The site never falls back to a silent add.

### Brevo account setup (manual, before live use)

Verified against Brevo's contact API reference (create contact, get contact, update contact, create double opt-in contact):

1. The list for RayneOps Insights exists, and its numeric id is `BREVO_NEWSLETTER_LIST_ID` (3).
2. Three contact attributes exist with these exact names. The API reference says attributes sent with a contact **must already exist** in the account:
   - `SOURCE`: text. The site sends `"website"`.
   - `CONSENT_AT`: text. The site sends an ISO 8601 timestamp string. Brevo's reference does not state whether a Date-type attribute accepts it, so create it as text.
   - `CONSENT_VERSION`: text. The site sends `"2026-11-05"`.
   The site sends only string values. Brevo's reference says values that do not match an attribute's type are ignored on create and update, but it does not state this for the double opt-in endpoint.
3. The double opt-in template exists, is of the double opt-in type, and its id is `BREVO_DOUBLE_OPTIN_TEMPLATE_ID`. **Not verified from the reference:** whether the template must be of a particular type, and which placeholder the confirmation link must use. Check this in the template editor in Brevo.
4. The sender in `BREVO_SENDER_EMAIL` is verified in Brevo.

### Unsubscribe behaviour

- Each newsletter email must carry Brevo's unsubscribe link. Campaign sending is not yet enabled.
- The site's unsubscribe form (on `/insights`) marks the address as blacklisted in Brevo. Unknown addresses receive the same reply.
- A previously unsubscribed address is never re-added by the subscribe form. Brevo's suppression list is what enforces this.

## Storage

Supabase has been removed from the corporate website. Legacy subscription and early-access records remain in a separate database. The site does not read them. They are preserved pending a verified migration. No variable is needed.

## Recipient variable

Enquiries, general contact, and privacy requests are sent to `ENQUIRY_RECIPIENT`. If it is unset, the default is `rayneops.hq@gmail.com`.

`CONTACT_RECIPIENT_EMAIL` is **not used** by the code. It has no effect and can be deleted from Vercel. `BUSINESS_INQUIRY_EMAIL` is no longer read either.

## Diagnosing a failed subscription

When Brevo rejects a subscription, the server logs one line with the failing step, the HTTP status, and Brevo's error code. It never logs the address, the API key, or Brevo's message text:

`[newsletter] Brevo <lookup | double-opt-in | add-contact> failed: status <n>, code <code>, reason provider-error`

Read the Vercel function logs for `/api/newsletter/subscribe`. Missing configuration is logged as `[newsletter] Not configured. Missing or invalid: <names>`.

## Rate limiting (Upstash, recommended in production)

| Variable | Required | Purpose |
|---|---|---|
| `UPSTASH_REDIS_REST_URL` | Strongly recommended | Shared rate-limit and duplicate-submission store |
| `UPSTASH_REDIS_REST_TOKEN` | Same | Token for that database |

Without them, limits are in memory. They reset on restart and are not shared between instances.

## Removed variables

These were used by discontinued features and are no longer read. Remove them from Vercel once confirmed unused:

- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (database removed from the site)
- `ADMIN_PASSPHRASE`, `ADMIN_SESSION_SECRET` (admin dashboard removed)
- `RAYNECHAT_INVITATIONS_ENABLED`, `RAYNECHAT_INTEGRATION_SECRET`, `CRON_SECRET` (RayneChat programme discontinued)
- `NEXT_PUBLIC_ANALYTICS_ID` (no analytics provider is loaded)

## Automatic variables

| Variable | Set by | Effect |
|---|---|---|
| `NODE_ENV` | Next.js, Vercel, Playwright | Enables production-only `[site-url]` checks |
| `CI` | CI systems | Playwright: forbids `.only`, enables retries |

## Vercel checklist

1. Production: `NEXT_PUBLIC_SITE_URL=https://rayneops.dev`
2. Production: `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `ENQUIRY_RECIPIENT` (confirm it is `rayneops.hq@gmail.com`)
3. Production: `BREVO_NEWSLETTER_LIST_ID`, `BREVO_DOUBLE_OPTIN_TEMPLATE_ID`
4. Production: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
5. Optional: `GOOGLE_SITE_VERIFICATION`, `VENTURE_URL_*` (only verified https URLs)
6. Confirm the build log contains no `[site-url]` warning
7. Remove the removed variables listed above
