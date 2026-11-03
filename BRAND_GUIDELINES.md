# RayneOps brand specification (`rayneops-brand`)

This is the reference for RayneOps' visual system and the one future RayneOps products should reuse. The implementation is in `src/app/globals.css` (tokens), `src/components/` (components), and `brand-assets/` (logo files). If this document and the code disagree, the code wins and this document must be updated.

Do not copy Apple's proprietary assets, icons, or interface designs. The macOS-inspired qualities here (layered windows, restrained motion, soft shadows) are general design principles.

## Positioning

RayneOps is an independent technology company with a portfolio of intelligent products. It is not a founder's personal site. The company is presented by its products and services, not by any individual.

## Colour

| Brand name | Hex | Role |
|---|---|---|
| Obsidian | `#0B1020` | Dark surfaces and text on light |
| Glacier White | `#F6F8FC` | Default page background |
| Electric Cobalt | `#2563EB` | Primary action and links on light surfaces |
| Intelligence Teal | `#23C8B5` | Decorative accent and status on dark surfaces |
| Slate | `#8794AB` | Muted text on dark surfaces |

Semantic tokens (use these in components, not the raw hex values):

| Token | Light | Dark (`.dark`, `.theme-obsidian`) |
|---|---|---|
| `bg` | `#F6F8FC` | `#0B1020` |
| `surface` | `#FFFFFF` | `#111830` |
| `fg` | `#0B1020` | `#F6F8FC` |
| `fg-muted` | `#4A5670` | `#8794AB` |
| `fg-subtle` | `#5E6B85` | `#7A89A3` |
| `accent` | `#2563EB` | `#6C9BFF` |
| `border` | rgba(11,16,32,0.08) | rgba(246,248,252,0.09) |

Cobalt is used as text colour only on light surfaces. On dark surfaces the lighter `#6C9BFF` is used, because `#2563EB` is too dark there to read as text. Teal is not used as small text on light surfaces.

Accessibility: the WCAG 2A/AA axe scan reports zero violations on every audited page at desktop, tablet, and mobile widths, using the tokens above. One dark-theme subtle-text colour was lightened during the audit to meet the 4.5:1 minimum.

## Light-first and premium dark sections

The default theme is light. Dark sections use the `theme-obsidian` class, which redeclares the dark token set for that subtree only. Use it for hero bands and feature sections, not for whole pages.

## Typography

- **Space Grotesk** for display and headings (`font-display`).
- **Inter** for interface and body text (`font-sans`).

Both load through `next/font/google` with `display: swap`. Use `balance-text` on headings to avoid orphans.

## Radius, elevation, and spacing

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 0.5rem | Inputs, small chips |
| `radius-md` | 0.75rem | Buttons, list items |
| `radius-lg` | 1rem | Cards |
| `radius-xl` | 1.375rem | Feature panels |
| `radius-2xl` | 1.75rem | App windows |
| `shadow-sm` | `0 1px 2px` at 6% | Resting cards |
| `shadow-md` | `0 8px 24px -8px` at 12% | Hover and banners |
| `shadow-window` | large soft shadow plus 1px ring | Layered app windows (`.app-window`) |

Spacing uses the Tailwind scale. Section padding is `py-16 sm:py-20` (standard) or `py-20 sm:py-24` (feature). Content width is `container-page` (80rem max, responsive gutter).

## Layered surfaces

- `.app-window`: a rounded surface with a soft shadow and a hairline border, used for forms and product panels. Decorative window chrome (three dots) is `aria-hidden`.
- `.glass`: translucent background with `backdrop-filter` blur. Use sparingly, for overlays only.

## Buttons

Primary (`variant="primary"`): cobalt background, white text. Secondary: bordered, transparent background. Sizes `sm`, `md`, `lg`. All buttons have a visible focus ring (2px, `focus-ring` token).

A disabled "Visit Website (Coming Soon)" control uses reduced opacity and `cursor-not-allowed`. It is a `<button disabled>`, not a link.

## Motion

- Transitions use `--ease-soft` (`cubic-bezier(0.2, 0.7, 0.2, 1)`) at 150 to 240 ms.
- `prefers-reduced-motion: reduce` collapses all animation and transition durations to near zero (global rule in `globals.css`).
- The hero graphic pulses slowly and stops under reduced motion.

## Status badges

Every venture shows its real status (`src/lib/data/status.ts`): Planned, Provisional, In Development, Private Alpha, Early Access, Beta, Coming Soon, or Live. Status is never decorated to look more mature than it is. "Live" is reserved for products that are generally available.

## Logo

The mark is the geometric R: a stem, a straight-edged bowl, a diagonal leg, and a teal node. It is built from flat fills (no strokes). Use the SVG files in `brand-assets/`:

- `icon-color.svg`: dark surfaces.
- `icon-color-on-light.svg`: light surfaces.
- `icon-mono-light.svg` and `icon-mono-dark.svg`: single-colour contexts.
- `favicon.svg`: a self-contained badge for browser tabs and app icons. `src/app/icon.svg` mirrors it.
- `logo-horizontal-dark.svg` and `logo-horizontal-light.svg`: icon plus wordmark. The wordmark is live text in Space Grotesk. Outline it before printing.
- `social-avatar.svg`: square profile badge.

Clear space equals the stem width. Do not scale the icon-only mark below 20px; use `favicon.svg` at small sizes. Do not recolour outside the documented variants, stretch, or add effects.

Generated 1200×630 Open Graph images are produced by `src/app/opengraph-image.tsx` and per-venture routes.

## Voice

Plain, precise, and honest about status. Say "planned" when something is planned. Avoid superlatives and unverified claims. Never invent customers, testimonials, release dates, or features.

## Status and trademark

These assets were produced in-house and have not been reviewed by a brand designer. Confirm trademark availability for "RayneOps" and each product name before commercial launch. See `PRELAUNCH_AUDIT.md`.
