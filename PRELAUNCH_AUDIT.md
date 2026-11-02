# RayneOps Web — Pre-Launch Audit

Audit date: 2026-11-02. Scope: `RayneOps-Web` only. No commits, pushes, or deployments were made, and no production configuration was changed.

## Deployment readiness

**Not ready to launch.** The code-level checks pass, but the blockers below need owner input or decisions before a public release.

## Verification results

| Check | Command | Result |
|---|---|---|
| Typecheck | `npx tsc --noEmit` | Pass |
| Lint | `npm run lint` | Pass (0 errors, 0 warnings) |
| Unit tests | `npm test` | 34 / 34 pass (8 files) |
| E2E tests | `npm run test:e2e` | 21 pass; 2 soft-404 checks are marked `test.fail()` and report as expected failures |
| Production build | `npm run build` | Pass; all 40 static pages and 9 product/solution OG images generated |
| Visual / responsive audit | `npm run audit:visual` | 24 / 24 captures (8 pages x 3 viewports); 0 horizontal-overflow warnings; 0 axe WCAG 2A/AA violations at desktop |

The Brevo email integration and the Upstash rate limiter have **not** been tested against live services. See Blockers.

## Fixes applied

1. **Contact form silently failed on default optional selects (bug).** The "Service interest" and "Budget range" selects default to `""`, but the Zod schema only accepted an enum value or `undefined`. A visitor who left either at its default got a validation failure with no visible message. Fixed in `src/lib/validations/contact.ts` using the same `.or(z.literal(""))` pattern `organization` already uses. Covered by a new unit test and by the "submits successfully" E2E test.
2. **Email template showed blank for empty optional fields.** `src/lib/email/brevo.ts` now uses `||` so an empty value renders as "—".
3. **Contrast failure on the contact page (accessibility).** The dark-theme `--color-fg-subtle` token (`#70809a`) measured 4.43:1 on the form surface, below the 4.5:1 WCAG AA minimum for the optional-field labels. Lightened to `#7a8aa3` in `src/app/globals.css`. Axe now reports 0 violations on `/contact` at desktop.
4. **Rate limiter is now persistent.** `src/lib/rate-limit.ts` uses Upstash Redis (sliding window for rate limiting, `SET NX PX` for duplicate-submission detection) when `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` are set. Without them it falls back to the original in-memory logic and logs a warning. The public function signatures are unchanged. Documented in `ENVIRONMENT.md`, `DEPLOYMENT.md`, and `.env.example`.
5. **Product and solution OG images.** Added `opengraph-image.tsx` under `src/app/products/[slug]/` and `src/app/solutions/[slug]/`, sharing a template in `src/lib/og-image.tsx`. Shared links now show the specific product or solution rather than the generic site image.
6. **Dependency install fix.** `@types/node` is pinned to `^24`. The previous `^20` conflicted with Vitest 5's peer requirements and blocked `npm install` without `--legacy-peer-deps`. Node runtime in this environment is 24.14.1.
7. **Test infrastructure.** Playwright config points at a dedicated port (3100) and does not reuse existing servers (see Environment findings). The visual audit moved to `audit/` with its own config so the default E2E run stays fast. Vitest excludes `e2e/` and `audit/`.
8. **Test coverage added.** Unit tests for the rate limiter (both code paths, with a mocked Upstash client), a cross-check that every service name appears in the contact form's service-interest list, and schema tests for empty optional values. E2E specs for navigation, mobile menu (open, Escape, link click, scroll lock), products, solutions, and contact-form validation and submission.

## Visual and accessibility findings

Screenshots: `prelaunch-audit/screenshots/` (`{page}-{mobile|tablet|desktop}.png`, 24 files).

- **Overflow:** none detected at 375, 768, or 1440 px across all eight audited pages.
- **Accessibility (desktop, axe WCAG 2A/AA):** one issue found (contrast, fixed above). Tablet and mobile were not axe-scanned and should be before launch.
- **Visual review:** I inspected the mobile home and contact screenshots directly and found no layout defects. The other captures were generated and checked for overflow, but I did not review each one by eye.
- **Mobile menu and skip link:** covered by E2E tests (pass).

## Solutions customer journey

- All five services render a problem statement, approach, deliverables, example workflows, integration possibilities, and "who this is for", each with a "Request a Consultation" CTA to `/contact`. E2E confirms every CTA reaches `/contact`.
- The service-name cross-check test confirms each service name matches a contact-form option, so the form can represent every service.
- Not done: deep-linking the CTA with a preselected service (`/contact?service=…`). I left this out to avoid scope creep past "verify".

## Product description accuracy

Sources reviewed: `VenturePilot/README.md`, `OpenOrbit/README.md`, `ForgeMind/README.md`, `ForgeMind/IMPLEMENTATION_STATUS.md`.

- Existing statuses are conservative and I kept them: VenturePilot and ForgeMind are `private-alpha`, OpenOrbit is `in-development`, Orvia is `coming-soon`. Detail-page headings say "Planned capabilities" for every non-live status.
- ForgeMind's README marks Control Systems and Firmware as **Working**, Electronics as **Partial**, Mechanical CAD as **Experimental**, and the rest as **Planned**. The site's ForgeMind capability list is consistent with that, but it does not distinguish working from planned. Recommended: label each capability with its README status before launch.
- VenturePilot's README describes 12 specialist agents, meetings with voice (LiveKit), and durable background execution. The site's capability list is a subset and makes no unsupported claims, but it does not state which features are implemented versus planned.
- **Orvia** has no sibling repository. Its capability list ("Daily briefings", "Calendar coordination", etc.) cannot be verified against any source. Keep as `coming-soon` and confirm the list with the product owner.
- **Operyn** and **Orvia** sibling directories are empty; Operyn is not referenced on the site.
- No product copy was edited in this pass. Recommended follow-up: a line-by-line review against the READMEs by the product owner.

## Metadata, sitemap, robots

- `robots.txt` allows all paths except `/api/` and references the sitemap.
- `sitemap.xml` lists static pages, all products, all solutions, and all insight articles. `lastModified` is hard-coded to 2026-10-25 and should be made dynamic or removed.
- Per-route titles and descriptions are set. The root layout defines a title template and default Open Graph/Twitter metadata.
- **Canonical URLs are not set on any page** (see Blockers).

## Environment findings

- **Port 3000 is occupied by an unrelated app** ("NCC SOC", PID 17592, not started by this audit). The first E2E run reused that server and every RayneOps selector failed. The config now uses port 3100 and never reuses an existing server. The unrelated process was left running.

## Blockers (must resolve before launch)

1. **Soft 404 on unknown product/solution slugs.** `/products/<unknown>` and `/solutions/<unknown>` render the not-found content but return HTTP 200. This is an SEO problem (search engines may index error pages). Cache Components is enabled in `next.config.ts`, and per the Next.js 16 docs `dynamicParams` is removed in that mode, so the usual fix is unavailable. Needs a different approach (for example, a proxy/middleware check or disabling Cache Components for these routes). The two checks are marked `test.fail()` so the suite will flag it once fixed.
2. **Founder section is a placeholder.** `/company` shows "Founder name — placeholder" and a placeholder bio. Needs approved copy and a portrait, or the section should be removed.
3. **Canonical URLs are not set.** Add per-route `alternates.canonical` values built from `NEXT_PUBLIC_SITE_URL`.
4. **Brevo email delivery is unverified.** Code paths are correct and fail closed (missing configuration returns 502, never a silent success), but no live test was run. Needs real credentials and one test submission.
5. **Upstash is unverified against a live database.** Tested with a mocked client only. Needs `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` and a test of the rate-limit and duplicate paths.
6. **`/privacy` and `/terms` are drafts** marked "pending legal review". Needs counsel review.
7. **Trademark check** for "RayneOps" and product names (see `BRAND_GUIDELINES.md`).
8. **Tablet and mobile accessibility scan** (axe) not yet run.

## Recommended before or shortly after launch

- Label ForgeMind and VenturePilot capabilities with their implementation status.
- Make the sitemap `lastModified` dynamic or remove it.
- Consider deep-linking solution CTAs to a preselected service.

## Screenshot index

Captured at `prelaunch-audit/screenshots/`:

- `home-{mobile,tablet,desktop}.png`
- `products-{mobile,tablet,desktop}.png`
- `product-detail-{mobile,tablet,desktop}.png`
- `product-detail-coming-soon-{mobile,tablet,desktop}.png`
- `solutions-{mobile,tablet,desktop}.png`
- `solution-detail-{mobile,tablet,desktop}.png`
- `company-{mobile,tablet,desktop}.png`
- `contact-{mobile,tablet,desktop}.png`

## Information needed from you

- Upstash Redis REST URL and token (for a live rate-limit test), or a decision to launch on the in-memory fallback.
- Brevo API key, verified sender address, and inbox for one live test submission.
- Approved founder bio and portrait, or confirmation to remove the section.
- Production domain for `NEXT_PUBLIC_SITE_URL`.
- Legal review of `/privacy` and `/terms`.
- Confirmation of the Orvia capability list and product-owner review of product copy.
