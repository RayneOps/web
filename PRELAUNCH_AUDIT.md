# Pre-launch audit: RayneOps corporate website V2

Audit date: 2026-11-03. Scope: `RayneOps-Web` and the sibling `Landing-Pages/` placeholders. Sibling product repositories and `usman/` were not modified.

No commits, pushes, or deployments were made. Production configuration was not changed.

## Readiness

**Not ready to launch publicly.** Every automated check passes, and the code paths are complete. Launch depends on credentials that have not been provided, on live tests of external services, and on legal review.

## Verification results (final tree)

| Check | Command | Result |
|---|---|---|
| Typecheck | `npx tsc --noEmit` | Pass |
| Lint | `npx eslint` | Pass, 0 errors, 0 warnings |
| Unit tests | `npm test` | 93 of 93 pass (16 files) |
| Production build | `npm run build` | Pass, 69 static and server routes |
| End-to-end | `npm run test:e2e` | 40 pass. Includes 19 new corporate tests. Runs against a production build on port 3100 |
| Visual and accessibility audit | `npm run audit:visual` | 45 of 45 captures at 375, 768, and 1440 px. 0 horizontal-overflow findings. 0 WCAG 2A/AA axe violations at any viewport |
| Unknown-route status | `curl` against a production server | Unknown product, solution, and insight slugs return HTTP 404. Known slugs return 200 |
| Unconfigured services | `curl` against a production server | Application, newsletter, privacy, activation, and cron endpoints return 503. Admin login reports "not configured" |

Screenshots are in `prelaunch-audit/screenshots/` (45 files: 15 pages at 3 widths).

## What changed in this pass

### Design system
- Palette rebuilt around the approved colours: Obsidian, Glacier White, Electric Cobalt, Intelligence Teal, Slate. Light is the default theme. Dark sections use a `theme-obsidian` scope.
- Semantic tokens kept, so existing components work. Added radius, elevation, glass, and motion tokens.
- Brand specification written in `BRAND_GUIDELINES.md`.

### Portfolio
- Software: VenturePilot, OpenOrbit, ForgeMind, RayneChat, Orvia, Operyn.
- Engineering and commerce: Aeryn Systems (provisional, name set by `NEXT_PUBLIC_AERYN_NAME`), RayneOps Store (coming soon).
- Shared venture template: status, problem, vision, capabilities (labelled planned or available), intended users, related technologies, and a Visit Website control that stays disabled as "Coming Soon" until a verified https URL is configured.
- Technologies are listed only where the sibling READMEs name them. Planned ventures list none.

### RayneChat early access
- Landing page with the timeline in West Africa Time. The open or closed state is computed from the current date.
- Application form with a separate consent for the terms and an optional marketing consent. Stored in Supabase only when the write succeeds.
- Applicant manage page: withdraw, feedback, optional testimonial (publication permission separate), continuation survey.
- Admin: status transitions, cohort creation and authorization, invitation scheduling.
- Invitations: single-use, hashed, scheduled, sent only when `RAYNECHAT_INVITATIONS_ENABLED=true` and the cohort is authorized. Redemption is atomic.
- Trial activation: signed endpoint for the RayneChat backend. Records a 15-day expiry. Idempotent. The website never grants access.

### Newsletter and Developer Hub
- RayneOps Weekly with double opt-in (on by default), duplicate-safe responses, unsubscribe, and topic preferences. Tokens hashed.
- Developer Hub directory: seven open-source tools, each with a GitHub link checked on 2026-11-03, licence checked via the GitHub API, and a last-verified date. Open WebUI was excluded because its licence is not machine-readable.
- Roadmap items are marked not available.

### Privacy and consent
- Cookie banner with necessary-only and accept-analytics choices. Analytics hook dispatches events only after consent. No third-party analytics script is loaded.
- Privacy Policy, Cookie Policy, and Terms rewritten to describe implemented behaviour. All three are marked draft pending legal review. Retention periods are labelled as proposals.
- Privacy request form with request types.

### SEO
- Absolute canonical URL on every indexable page.
- Structured data limited to accurate types: Organization, WebSite, BreadcrumbList, Service, Article, WebPage. No product is marked as a SoftwareApplication.
- Sitemap and robots generated from content data. Admin, token, API, and form-only paths are excluded or disallowed.
- Search Console verification through an environment variable.

### Security
- Supabase tables have row-level security enabled and no public policies. Service-role key is server-only.
- Admin: constant-time passphrase check, signed httpOnly session (8 hours), session re-checked on every server action, rate-limited sign-in.
- Integration: HMAC-SHA256 over timestamp and body, ±300-second window.
- Cron: bearer secret, constant-time comparison.
- Rate limiting is scoped per form. Upstash is used when configured.

## Issues found during this pass and fixed

1. **Soft 404 on unknown detail slugs (from the previous audit).** Under Cache Components the shell streams with HTTP 200 before `notFound()` runs. Fixed with `src/proxy.ts`, which rewrites unknown slugs to an unmatched path. Verified: 404 for unknown slugs, 200 for known ones.
2. **Founder placeholder on `/company`.** Removed. There is no approved bio or portrait, and the brief asks for RayneOps to be presented as an independent company.
3. **Canonical URLs missing on every page.** Added through `buildPageMetadata`.
4. **Tablet horizontal overflow (5 px on every page).** The navigation grew to six links and no longer fit at the `md` breakpoint. Moved the desktop/mobile switch to `lg`. Re-audited: no overflow at any width.
5. **Build failure: `connection()` and `searchParams` outside `<Suspense>`.** Ten dynamic pages wrapped so their static shell can prerender.
6. **Lint: `setState` in an effect in the cookie banner.** Replaced with `useSyncExternalStore`.
7. **Contrast (carried over from the earlier audit).** Dark-theme subtle text lightened; axe now reports zero violations.
8. **Earlier fixes retained:** the contact-form silent failure on default optional selects, the email template blank-field display, and the Upstash-backed rate limiter with its fallback.

## Test coverage added in this pass

- Unit: state machines, single-use invitations, activation idempotency, 15-day expiry, newsletter double opt-in and duplicate handling, HMAC signing and skew, admin session tampering, RayneChat timeline boundaries (WAT), form schemas, metadata, JSON-LD escaping and breadcrumbs, catalog integrity, venture website URL validation, developer directory rules.
- End-to-end: cookie consent persistence, venture pages (Visit Website disabled, Provisional, Coming Soon, Early Access), RayneChat landing and unavailable states, invitation validation, newsletter unavailable and consent-required states, Developer Hub filter and safe external links, privacy request unavailable state, admin redirect and sign-in configuration message, canonical and breadcrumb schema, unknown-route 404s, sitemap and robots content.

## Not verified (external services)

- **Supabase:** not exercised against a live project. All tests use the in-memory double. The migration has not been applied to any database.
- **Brevo:** not exercised against a live account. No confirmation, receipt, decision, or invitation email has been sent.
- **Upstash:** not exercised against a live database. Mocked client tests only.
- **Scheduled dispatch:** the endpoint works in tests, but no scheduler is configured.
- **Proxy 404 rewrite:** verified on a local production server. The hosting platform must honour it. Verify after deployment.

## Known gaps and decisions for you

1. **No newsletter issues can be sent yet.** Subscriptions are stored and confirmed, but no sending pipeline exists. The Developer Hub says it will send only when there is something worth reading. Sending belongs to RayneOps Command.
2. **Admin is a single passphrase.** Adequate for one operator. Replace with Command SSO when it exists.
3. **Trial reminders are not built.** Expiry is recorded, but no reminder email is sent before a trial ends.
4. **Legal documents are drafts.** Privacy, Cookie Policy, and Terms need counsel. Retention periods are proposals.
5. **Product copy needs owner review.** Capability lists for Orvia and Operyn are planned areas with no sibling repository to check against. RayneChat's capabilities are described generally. Aeryn's name is a working name.
6. **Brand assets.** Logo variants are the existing SVGs. No new raster favicons or social images beyond the generated Open Graph images. Trademark availability for "RayneOps" and product names is not checked.
7. **Lighthouse and Core Web Vitals** were not measured.
8. **Developer Hub publication dates** are verification dates, not original publication dates.
9. **Files changed outside this session.** Several files were modified on disk during this session by a process other than these edits, including the admin actions, the newsletter manage route, the early-access service, the memory store, the migration, and the metadata helper. The final checks above ran against those current versions. Review them before committing.

## Environment notes

- A process unrelated to this project is listening on port 3000 (an app titled "NCC SOC"). It was left running. The E2E server uses port 3100 and never reuses an existing server.

## Remaining blockers before launch

1. Supabase project URL and service-role key, and the migration applied.
2. Brevo API key, verified sender, and a live test of each email path.
3. Upstash REST URL and token, and a live rate-limit test.
4. `NEXT_PUBLIC_SITE_URL` set to the production origin.
5. Counsel review of the Privacy Policy, Cookie Policy, and Terms.
6. Trademark check for "RayneOps" and product names.
7. Owner approval of product and venture copy, especially Aeryn's working name and the Orvia and Operyn capability lists.
8. Decision on `RAYNECHAT_INVITATIONS_ENABLED` and an authorized first cohort. Keep invitations off until the RayneChat product is ready.

## Information needed from you

- Supabase project URL and service-role key (server-only).
- Brevo API key, sender address, and an inbox for test sends.
- Upstash REST URL and token.
- Production domain.
- Admin passphrase (16+ characters) and session secret (32+ characters), generated and stored by you.
- Confirmation of the Aeryn working name and RayneOps Store launch copy.
- Authorization for any commit, push, or deployment.
