# Deployment

This project is a standard Next.js 16 application. It needs a Node.js runtime for the proxy, route handlers, and server actions. It was built and tested locally with `next build && next start`.

Nothing has been deployed. Do not deploy without explicit authorization.

## Build

```bash
npm ci
npm run build
npm run start
```

`npm run build` type-checks and generates 69 static and server-rendered routes. Product and solution OG images are generated at build time.

## Prerequisites before launch

Apply the database migration in your Supabase project (SQL editor or CLI):

```
supabase/migrations/0001_corporate_site.sql
```

Set the environment variables in `ENVIRONMENT.md`. At minimum for a production launch:

- `NEXT_PUBLIC_SITE_URL` (the real https origin)
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
- `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BUSINESS_INQUIRY_EMAIL`
- `ADMIN_PASSPHRASE` and `ADMIN_SESSION_SECRET`
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (strongly recommended)
- `CRON_SECRET`, and a scheduler that calls `POST /api/cron/early-access` with it every few minutes

Leave these unset until they are ready:

- `RAYNECHAT_INVITATIONS_ENABLED` (keep off until the RayneChat product is ready and a cohort is authorized)
- `RAYNECHAT_INTEGRATION_SECRET` (set only when the RayneChat backend is ready to call the activation endpoint)
- `VENTURE_URL_*` (set only for verified https sites)

## Verify after deploying

1. `GET /` returns 200 with a canonical link matching `NEXT_PUBLIC_SITE_URL`.
2. `GET /products/not-a-real-product` returns 404.
3. `GET /sitemap.xml` and `/robots.txt` are reachable and list the expected origin.
4. `POST /api/newsletter/subscribe` returns 201 with a pending message only after storage and email both succeed. Test with a real address you control.
5. `POST /api/early-access/applications` (only while applications are open) returns 201 with `saved: true`. Confirm the row appears in Supabase, then delete the test row.
6. Sign in at `/admin/login` with the passphrase and confirm the dashboard loads. Sign out.
7. Confirm the cookie banner appears and "Necessary only" persists.

## Known limitations at deployment

- The Brevo integration has **not** been exercised against a live account in this environment.
- Supabase storage has **not** been exercised against a live project in this environment. All tests use the in-memory double.
- Upstash has **not** been exercised against a live database.
- The admin login is a single-operator passphrase.
- The proxy 404 rewrite depends on the host honouring Next.js proxy rewrites. Verify on the real platform.
- Legal documents are marked draft and need counsel review before they are relied on.

## Rollback

The site is stateless apart from Supabase. To roll back a release, redeploy the previous build. Database migrations are additive; do not drop tables to roll back.
