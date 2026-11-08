# SEO and AEO strategy

The goal is qualified enquiries from people looking for this work. The domain is new, so the targets are specific, commercial phrases rather than broad head terms.

## Page targets

| Page | Search intent |
|---|---|
| `/` | Brand; AI agents, business automation and GTM engineering as a combined service |
| `/ai-automation` | AI agents for business operations; AI automation for businesses; business workflow automation; customer enquiry automation |
| `/gtm-engineering` | GTM engineering services; sales pipeline automation; CRM implementation and automation; lead qualification systems |
| `/how-we-work` | How AI and automation projects are delivered |

Each offering has a stable anchor, and a page should only be split out if Search Console shows distinct demand for it.

## Implemented

- Unique titles and descriptions, one canonical domain, Open Graph and Twitter metadata
- One `h1` per page, with no skipped heading levels
- `Organization`, `WebSite`, `BreadcrumbList` and `Service` JSON-LD. One `@id` for the organization, safely serialized
- Plain definitions near the top of service pages, and visible question-and-answer sections
- Sitemap of the seven pages, robots rules, and indexing protection on non-production builds
- Internal links between service sections, process and contact

## Deliberately not implemented

- `FAQPage` markup: Google limits that rich result to authoritative government and health sites
- `LocalBusiness` or an address, because they imply a physical location
- `areaServed`, ratings, reviews, offers or prices
- Articles written only for search, doorway pages and location pages

## After launch

- Verify in Search Console and Bing Webmaster Tools and submit the sitemap
- Watch redirect coverage for the old subdomains
- Add `sameAs` only for real company profiles
- Add a case study only when verified evidence exists
