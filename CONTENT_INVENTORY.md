# Content inventory

All content is typed into the repository and changed through review.

| Content | Location |
|---|---|
| Business name, contact details, founder link | `src/lib/config/site.ts` |
| AI and automation offerings, FAQ | `src/lib/data/ai-automation.ts` |
| GTM offerings, managed GTM, examples, FAQ | `src/lib/data/gtm.ts` |
| Engagement process, responsibilities, safeguards | `src/lib/data/process.ts` |
| Service-interest taxonomy | `src/lib/data/service-interests.ts` |
| Navigation and footer | `src/lib/data/nav.ts` |
| Homepage and About copy | `src/app/page.tsx`, `src/app/about/page.tsx` |
| Legal text | `src/app/legal/page.tsx`, with limits in `src/lib/config/legal.ts` |
| Redirects and retired routes | `src/lib/data/redirects.ts`, `src/lib/data/retired.ts` |

## Rules

- Workflows and scenarios are illustrative and labelled as such. None describes a client or a result.
- No client names, logos, testimonials, ratings, customer counts or outcome promises.
- Do not describe RayneOps as incorporated or registered.
- No page, metadata or structured data may name a discontinued product or venture. `src/lib/data/content.test.ts` and `e2e/content.spec.ts` enforce this.
- `/legal` must match the running site. If a provider, form field, limit or browser storage behavior changes, update it in the same change.

## Pilot and case studies

NovrAcademy has agreed to take part in testing. Do not publish it as a customer, case study or testimonial, and do not display its logo.

A future case study needs written permission and actual testing evidence, and should cover: client context and any relationship to RayneOps, problem and baseline, scope, systems involved, testing method, observations, measured outcomes if available, approved client feedback, limitations and next steps. Add it only when that evidence exists.

## Facts not published

These are unknown or undecided, and are left out rather than guessed: a fixed retention period, governing law, a postal address, lawful bases for processing, and a service area.
