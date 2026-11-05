# RayneChat early access

This document describes the early-access workflow as implemented in this repository, and the integration contract the RayneChat backend must satisfy. It does not claim that access control is enforced by this website.

## Timeline (West Africa Time, UTC+1)

| Milestone | Date | Status |
|---|---|---|
| Applications open | November 2, 2026 | Scheduled |
| First-cohort application cutoff | November 13, 2026 | Scheduled |
| First invitations | Late November 2026 | Target, about 20 initial testers |
| 30-day trials begin | December 2026 | Target. Each trial starts when access is activated |
| Paid access | January 1, 2027 | Target, not a guarantee |

Dates are defined in `src/lib/config/site.ts`. The application window is computed from the current time in `src/lib/early-access/timeline.ts`.

## Workflow

1. **Apply.** `POST /api/early-access/applications` validates the form, requires acceptance of the early-access terms, and stores the application as `submitted`. Marketing consent is separate and optional. The response says "saved" only after the row is written. Duplicate addresses get a neutral reply that does not reveal whether the address applied.
2. **Manage.** The confirmation email links to `/early-access/manage?token=…`. The token is random, shown only in that email, and stored as a SHA-256 hash. From this page an applicant can withdraw, and once in a trial, send feedback, submit a testimonial, and answer the continuation survey.
3. **Review.** Administrators move applications through `under_review`, `approved`, `waitlisted`, or `declined`. Allowed transitions are defined in `APPLICATION_TRANSITIONS` (`src/lib/early-access/service.ts`). Decision emails are sent on each change.
4. **Cohort.** Administrators create cohorts and assign approved applicants. A cohort must be **authorized** before any invitation for it can be sent.
5. **Invite.** An administrator schedules an invitation for an approved, assigned applicant. The scheduled row has no token. At dispatch time, `POST /api/cron/early-access` (protected by `CRON_SECRET`) generates a single-use token, emails it, and stores only its hash. Dispatch sends nothing unless `RAYNECHAT_INVITATIONS_ENABLED=true` and the cohort is authorized.
6. **Accept.** `/early-access/invite/[token]` shows the invitation only after a read-only check. The applicant must press "Accept". That consumes the token atomically, so email scanners that only load the link cannot use it up. Invitations expire after 7 days.
7. **Activate.** The RayneChat backend, after it has activated the account in its own system, calls the activation endpoint below. The website records the activation and computes `expires_at = activated_at + 30 days`.
8. **Expire.** The same scheduled job marks trials that have passed `expires_at` as expired.

## Integration contract: activation

`POST /api/integrations/raynechat/activation`

Headers:
- `X-RayneOps-Timestamp`: Unix seconds.
- `X-RayneOps-Signature`: hex HMAC-SHA256 of `"<timestamp>.<raw body>"` with `RAYNECHAT_INTEGRATION_SECRET`.

Body: `{ "applicationId": "<uuid>", "activatedAt": "<ISO 8601 with offset>" }`

Responses:
- `200` `{ ok, created, expiresAt }`. Repeating the same call is idempotent.
- `401` signature missing, wrong, or timestamp outside ±300 seconds.
- `404` unknown application. `409` application was not invited. `422` invalid or future timestamp.
- `503` secret or storage not configured.

The website never grants access. The RayneChat backend must make its own entitlement decision. Until that backend exists, this contract is documentation only and no access control is operational.

## What is not implemented

- RayneChat backend entitlement enforcement (no backend repository exists in this workspace).
- Trial-expiry reminder emails.
- Automatic cohort scheduling. Cohort dates are recorded for humans; nothing starts a cohort on its own.
- Paid access or billing.

## Data

Tables: `cohorts`, `early_access_applications`, `early_access_invitations`, `trial_activations`, `trial_feedback`, `testimonials`, `continuation_interest`, `admin_audit_log`. All have row-level security enabled with no public policies. Retention and deletion are described in the Privacy Policy and handled through `/privacy/requests`.

Testimonials are stored as `pending` with `publication_permission` recorded separately. Nothing is published automatically.
