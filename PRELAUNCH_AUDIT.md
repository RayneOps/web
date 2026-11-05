# Pre-launch audit (closeout)

Scope: the uncommitted working tree of `RayneOps-Web`. No commits, pushes, deployments, DNS changes, live emails, or production data changes were made.

## Readiness

**Not ready for public launch.** Automated checks pass. Launch needs the Vercel environment configured, Brevo set up and tested live, legal review, a decision on migrating the legacy subscriber data, and an authorized commit and deploy.

## Results (this pass)

| Check | Result |
|---|---|
| Typecheck | Pass |
| Lint | Pass, 0 errors, 0 warnings |
| Unit tests | 80 of 80 pass (15 files) |
| Production build | Pass, 45 routes |
| E2E (production build) | 83 of 83 pass |
| Visual, accessibility and interaction audit | 47 of 47 pass; no overflow; no axe WCAG 2A/AA violations at 375, 768, or 1440 px |
| Running-server routes | Active routes 200. Retired paths 410, including the removed RayneChat API paths. `/admin`, `/admin/login`, and `/api/newsletter/confirm` return 404. Redirects 308 in one hop |
| Internal-link crawl | 27 pages; no broken links; no links to retired routes |
| SEO and metadata (22 sitemap URLs) | Status 200; one `<h1>`; titles and descriptions present; Open Graph image present; valid JSON-LD. Two homepage entries are flagged by my checker only: it compares the root with a trailing slash, while the site emits the root without one, as the sitemap does |
| npm audit, production dependencies | 0 vulnerabilities. Development-dependency advisories remain. `npm audit fix --force` was **not** run because it includes breaking changes |

## Lighthouse (lab, mobile throttling, local production server)

| Page | Runs | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|
| Homepage | 6 | 76, 78, 84, 87, 87, 89. **Median 85.5** | 100 | 96 | 100 |
| Solutions | 2 | 91, 93 | 100 | 96 | 100 |

Before this pass the homepage scored 67 to 75 across runs. Lab variance is large: the homepage ranged from 76 to 89 on identical code. These are lab results only. No field Core Web Vitals data exists.

Performance changes, each checked by measurement:

1. `partialPrefetching` disabled in `next.config.ts`. This was the largest improvement: blocking time fell from about 1.3 s to about 0.6 s. Navigation still works; it prefetches less ahead of time.
2. The sticky header no longer uses backdrop blur. Its background colour is unchanged.
3. The cookie banner loads after hydration, so its code is off the critical path.

The homepage median is above the target of 85, but not by much, and single runs can fall below it. Further gains would need changes to React or the Next.js runtime, which were out of scope.

## Changes in this pass

- **Supabase removed** from the corporate site, and its client package uninstalled. The migration file stays in `supabase/` as the schema reference for the preserved data.
- **Newsletter moved to Brevo Contacts**: consent attributes, double opt-in, duplicate handling, and suppression. Unsubscribe is a form on `/insights` that blacklists the address in Brevo. Campaign sending is not enabled.
- **Admin dashboard removed**, with its authentication, session code, and API. `/admin` returns 404.
- **Privacy requests** are sent by email to the HQ inbox. Nothing is stored.
- **Enquiries and privacy requests** go to `ENQUIRY_RECIPIENT`, defaulting to rayneops.hq@gmail.com. No enquiry submitter is added to any list.
- **Motion dependency removed**. Nothing imported it.
- **Dead configuration removed**, including the RayneChat timeline and the cron and integration secrets.
- **Obsolete documents** (EARLY_ACCESS, COMMAND_INTEGRATION, DEVELOPER_HUB) moved to `docs/archive/`, not deleted.
- **Legal pages**: only the service-providers paragraph of the privacy policy changed, to describe Brevo and the preserved legacy records. The rest is unchanged.
- **Tests**: the Brevo Contacts module has 12 tests with a mocked provider, and the Brevo transport has 10.

## Security notes

- A Brevo API key was written into `.env.example` during this session. It has been removed from the file, but **it must be treated as exposed. Revoke it in Brevo and issue a new key in Vercel.** It was not used, copied, or logged.
- No secret is read by client code. Only `NEXT_PUBLIC_SITE_URL` and the Aeryn name are public variables.
- The Brevo API key is sent only in the request header and never appears in a response.

## Remaining blockers

1. **Revoke the exposed Brevo key** and set the new key in Vercel.
2. Set `NEXT_PUBLIC_SITE_URL=https://rayneops.dev` for Production, and confirm there is no `[site-url]` warning in the build log.
3. Brevo account setup: the RayneOps Weekly list, the attributes `SOURCE`, `CONSENT_AT`, and `CONSENT_VERSION`, the double opt-in template, and a verified sender. Then one live enquiry, and one live subscription with unsubscribe.
4. **Migrate the legacy suppression data before promoting the newsletter.** Addresses that unsubscribed under the old system are not yet in Brevo's suppression list and could be re-added.
5. Legal review of the privacy, cookie, and terms pages.
6. Trademark check for "RayneOps" and "Aeryn Systems".
7. Homepage performance median is 85.5 in lab tests, with wide variance. Decide whether that is acceptable.
8. Search Console verification has not been performed.
9. Development-dependency advisories remain (see npm audit above).

## Decisions requiring owner approval

- Committing the working tree.
- Deploying to Vercel, and confirming the hosting platform runs Next.js proxy rules.
- Each live test: one enquiry to rayneops.hq@gmail.com, one newsletter confirmation, one unsubscribe.
- Migrating the legacy subscriber and suppression data into Brevo.
- Accepting the homepage Lighthouse median of 85.5 as sufficient.
- Whether to run the breaking npm audit fixes.
