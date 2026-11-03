# RayneOps Command integration

RayneOps Command is a planned private internal platform. It is not built in this repository. This document defines the data ownership and the integration contracts Command should consume, so the corporate site does not need to grow into an admin product.

## Principles

- The corporate site owns public-facing collection (forms, consent, verification) and the minimum admin needed to run early access.
- Command will own internal operations: campaigns, moderation, CRM, store operations, finance, and project tracking.
- Private subscriber and applicant records are never exposed through public endpoints.
- Every integration uses a server-side secret and a signed or authenticated request.

## Data ownership

| Domain | Owner today | Future owner | Notes |
|---|---|---|---|
| Contact inquiries | Corporate site (email via Brevo) | Command CRM | Not stored in a database yet. |
| Early-access applications, cohorts, invitations, trials | Corporate site (Supabase) | Command, once it exists | Entitlements remain with the RayneChat backend. |
| Newsletter subscribers | Corporate site (Supabase) | Command campaigns | Consent records must move with the data. |
| Privacy requests | Corporate site (Supabase) | Command compliance queue | |
| Developer Hub directory | Repository data (`src/lib/data/developer-hub.ts`) | Command publishing and moderation | Editorial changes go through review. |
| Product portfolio status | Repository data (`src/lib/data/products.ts`, `ventures.ts`) | Command milestones | Status is editorial and must be verified by the owning team. |
| Revenue, infrastructure cost, store operations | Not stored | Command | |

## Contracts available now

- **RayneChat activation** (`POST /api/integrations/raynechat/activation`): HMAC-signed. Specified in `EARLY_ACCESS.md`.
- **Scheduled dispatch** (`POST /api/cron/early-access`): bearer `CRON_SECRET`. Internal to the hosting scheduler only.

No other public integration endpoints exist. Subscriber, applicant, and admin data are not exposed to Command over HTTP yet.

## Planned contracts (not implemented)

1. **Read-only export for Command**: a signed, paginated endpoint that returns non-sensitive counts and aggregated stats (applications by status, subscribers by status). Individual records should be pulled through the database by a service role inside a private network, not through a public route.
2. **Consent-aware suppression list**: unsubscribes and deletion requests must propagate to Command campaigns before any send. The contract is a suppression feed keyed by email hash.
3. **Admin SSO**: replace the interim single-passphrase admin login with Command's identity provider, keeping the same server-side authorization checks.

## Security requirements for any future integration

- Secrets are server-only and rotated on a schedule.
- Requests are signed with timestamps and rejected outside a short skew window.
- Responses contain no secrets and no raw tokens. Tokens are stored only as hashes.
- Each mutation is written to `admin_audit_log` with the actor.
