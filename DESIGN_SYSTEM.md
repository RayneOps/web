# Design system (V3)

The visual specification is `BRAND_GUIDELINES.md`. This file records how the system is applied across the public pages and what was verified.

## Source of truth

- Tokens: `src/app/globals.css`. Colour, radius, elevation, and motion are CSS custom properties. Components use semantic utilities (`bg-surface`, `text-fg-muted`, `border-border`).
- Dark sections: the `theme-obsidian` class redeclares the dark tokens for one subtree.
- Layered surfaces: `.app-window` for panels; `.glass` for overlays only.
- Motion: `--ease-soft` at 150 to 240 ms. A global `prefers-reduced-motion` rule overrides it.

## Surfaces

| Surface | Treatment | Status |
|---|---|---|
| Corporate pages | Light-first, obsidian feature bands, one `<h1>` per page | Implemented and audited |
| Aeryn Systems (`/aeryn`) | Obsidian hero with a faint grid, research cards labelled with real status, long-term objectives in dashed cards, no product renders | Implemented and audited |
| ForgeMind (`/aeryn/forgemind`) | Shared venture template with status note | Implemented and audited |
| GTM (`/gtm`) | Structured offering page; platform described as under development, no signup | Implemented and audited |

Hub and store surfaces from earlier passes have been retired and are not part of the system.

## Components

Button (primary, secondary; sm, md, lg), StatusBadge (all statuses), SectionHeading (`level` prop for the page title), CtaSection, FaqAccordion, Breadcrumbs (with `BreadcrumbList` JSON-LD), CookieBanner, product and service cards, venture detail template, enquiry and contact forms.

## Accessibility (verified)

- `npm run audit:visual` runs axe WCAG 2A/AA on 14 pages at 375, 768, and 1440 px. The last run reported zero violations and zero overflow.
- Keyboard focus rings are visible on primary navigation links. The skip link is first in the DOM.
- Every form control on the contact page has a label. Enquiry errors are announced in an alert region.
- The mobile menu is a labelled dialog with a labelled close control. Its trigger announces `aria-expanded`.
- Status is conveyed by text, not colour alone.

## Known gaps

- No visual baseline comparison beyond the screenshot captures.
- Lighthouse performance has not been measured.
