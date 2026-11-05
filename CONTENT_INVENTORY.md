# Content inventory

"Code" means typed content in the repository, changed through review.

| Content | Location | Editor | Source or verification |
|---|---|---|---|
| Active product (OpenOrbit) | `src/lib/data/products.ts` | Code | Capability statuses checked against the OpenOrbit repository: code present, not verified for release |
| Aeryn Systems and ForgeMind | `src/lib/data/ventures.ts` | Code | ForgeMind statuses from its README and IMPLEMENTATION_STATUS.md |
| Aeryn name | `NEXT_PUBLIC_AERYN_NAME` (default "Aeryn Systems") | Environment | Owner-approved "Aeryn Systems — by RayneOps" |
| AI Automation offerings (six) | `src/lib/data/services.ts` | Code | Owner-approved names; examples labelled illustrative |
| GTM content | `src/app/gtm/page.tsx` | Code | Managed service; platform described as under development, no signup |
| Enquiry categories | `src/lib/validations/enquiry.ts` | Code | Separate GTM and AI Automation categories |
| Contact service options | `src/lib/validations/contact.ts` | Code | Must match the service catalogue (unit-tested) |
| Navigation and footer | `src/lib/data/nav.ts` | Code | Approved V3 items only |
| Retired routes | `src/lib/data/retired.ts` | Code | Owner decisions |
| Insights articles | `src/lib/data/insights.ts` | Code | Authored in-repo, dated |
| Newsletter subscribers | Brevo Contacts | Brevo | Double opt-in; suppression list enforced by Brevo |
| Enquiries and privacy requests | Email to the HQ inbox; not stored | Recipient inbox | Brevo acceptance only, not inbox delivery |
| Earlier subscriber and early-access records | Separate legacy database | Owner | Preserved, not read by the site, pending verified migration |
| Legal pages | `src/app/privacy`, `cookies`, `terms` | Code | Owner-reviewed; the privacy policy's provider paragraph was updated for the Brevo change |

## Not modelled

- Services as an editable catalogue.
- Insights categories, featured status, and author fields.
- Newsletter issues and campaign scheduling (no sending is enabled).
- Aeryn research updates as a dated log.
- Client case studies. None exist, and none is shown.
