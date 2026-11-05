# Deployment

This is a Next.js 16 application for **Vercel**. It needs a Node.js runtime for the proxy (retired-route 410s and unknown-slug 404s), route handlers, and server-rendered metadata.

Nothing has been deployed. Do not deploy, change DNS, or change production data without explicit authorization.

## Architecture at deploy time

- One origin: `https://rayneops.dev`. Hub and store subdomains are discontinued and must not be created.
- Project enquiries, general contact, and privacy requests: Brevo transactional email to `ENQUIRY_RECIPIENT` (default `rayneops.hq@gmail.com`). Enquiry submitters are not added to any list.
- Newsletter: Brevo Contacts with double opt-in, duplicate handling, and suppression. Campaign sending is not enabled.
- Rate limiting: Upstash Redis (recommended), otherwise in memory.
- No database and no admin dashboard. The RayneChat, Command, and Developer Hub features are discontinued.

## Vercel setup

1. Import the repository in Vercel. Use the repository root and the default build command (`next build`).
2. Add environment variables under **Settings → Environment Variables**, separately for Production and Preview. Values come from the owner's accounts. Claude does not need access to them.
3. For Production set `NEXT_PUBLIC_SITE_URL=https://rayneops.dev`. Preview deployments may use their own origin.
4. Deploy from the dashboard or CLI, only after authorization.

The full variable list is in `ENVIRONMENT.md`.

## Brevo setup (manual, before live use)

- Create the RayneOps Weekly list and set `BREVO_NEWSLETTER_LIST_ID`.
- Create contact attributes `SOURCE`, `CONSENT_AT`, and `CONSENT_VERSION`.
- Create the double opt-in template and set `BREVO_DOUBLE_OPTIN_TEMPLATE_ID`.
- Verify the sender used by `BREVO_SENDER_EMAIL`.

## Before launch

1. Set `NEXT_PUBLIC_SITE_URL=https://rayneops.dev` for Production, then confirm the build log has no `[site-url]` warning.
2. Set `BREVO_API_KEY` and `BREVO_SENDER_EMAIL`. **Revoke the Brevo API key that was written into `.env.example` earlier and issue a new one.** The old value must be treated as exposed.
3. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
4. Remove variables for discontinued features (listed in `ENVIRONMENT.md`).
5. Complete legal review of `/privacy`, `/cookies`, and `/terms`.
6. Confirm the hosting platform runs Next.js proxy rules.

## Verify after deploy

1. `GET /` returns 200 with canonical `https://rayneops.dev`.
2. `GET /sitemap.xml` lists only `https://rayneops.dev/...` URLs.
3. `GET /products/venturepilot` returns 410. `GET /products/aeryn-systems` returns 308 to `/aeryn`.
4. `GET /products/not-a-real-product` and `GET /admin` return 404.
5. One enquiry to rayneops.hq@gmail.com arrives, then the test message is deleted. (Requires authorization.)
6. Subscribe one address you control, confirm the double opt-in email, then unsubscribe. (Requires authorization.)

## Known limitations

- Brevo has not been exercised against a live account. The contact attributes and double opt-in template must exist before the first live subscription.
- Subscribers and suppressions collected before this change are still in the earlier database and are **not** in Brevo. Migrate the suppression list before promoting the newsletter form, so an unsubscribed address cannot be re-added.
- No hosted form provider is integrated.
- The admin dashboard has been removed. Subscriber records are managed in Brevo.
- Lighthouse results are lab data only. No field Core Web Vitals exist yet.
- Search Console verification has not been performed.

## Rollback

Redeploy the previous Vercel deployment from the dashboard. The site holds no database state of its own.

## Launch checklist

**Automated checks** (see `PRELAUNCH_AUDIT.md` for results): typecheck, lint, unit tests, production build, E2E, accessibility and interaction audit, route status, SEO, and Lighthouse lab runs.

**External configuration (owner)**: Vercel variables above; Brevo list, attributes, template, and sender; Upstash; Vercel project connected to the repository.

**Legal review (owner and counsel)**: Privacy Policy, Cookie Policy, Terms of Service; retention periods; whether double opt-in must stay on.

**Live integration testing (requires authorization)**: one enquiry to rayneops.hq@gmail.com, one newsletter confirmation to an owner-controlled address, one unsubscribe, one rate-limit trip.

**Deployment (requires authorization)**: commit the working tree, deploy the build, and make no DNS change until the hosting plan is approved.

**Post-deployment monitoring**: confirm canonicals and sitemap on `rayneops.dev`; confirm the 410 and 308 responses; verify the domain in Search Console and submit the sitemap; review field Core Web Vitals once traffic exists; watch the logs for `[site-url]` and `[rate-limit]` warnings.
