# RayneOps Brand Guidelines (v0.1 — initial draft)

These are initial brand assets produced alongside the corporate website. They
are a working starting point, not an approved, professionally produced
identity system. Treat everything in this document as a draft pending design
review.

## Logo

The mark is a geometric "R" built from a stem, a straight-edged bowl, and a
diagonal leg, with a teal node at the junction representing connected
intelligence. It is built from flat fills (no strokes), so it stays legible
down to favicon size.

Files in this directory:

| File | Use |
|---|---|
| `icon-color.svg` | Icon only, light ink + teal node — dark surfaces |
| `icon-color-on-light.svg` | Icon only, navy ink + teal node — light surfaces |
| `icon-mono-light.svg` | Icon only, single light color — for contexts needing one ink color on a dark surface |
| `icon-mono-dark.svg` | Icon only, single dark color — for contexts needing one ink color on a light surface |
| `favicon.svg` | Self-contained badge (navy background baked in) — use anywhere the surface color isn't guaranteed, e.g. browser tabs, app icons |
| `logo-horizontal-dark.svg` | Icon + wordmark, for dark surfaces |
| `logo-horizontal-light.svg` | Icon + wordmark, for light surfaces |
| `social-avatar.svg` | Square badge for profile photos (LinkedIn, X, etc.) |

The horizontal lockups use live SVG `<text>` set in Space Grotesk. Before
exporting for a context that can't load that font (print, some design
tools), convert the text to outlines first.

### Minimum clear space & size

Keep clear space around the mark equal to at least the width of the stem.
Don't scale the icon-only mark below 20px on screen — at smaller sizes use
`favicon.svg`, which is already tuned for very small rendering.

### Don't

- Don't recolor the mark outside the documented variants.
- Don't place the light-ink mark on a light or mid-tone background, or the
  dark-ink mark on a dark background — use the matching variant instead.
- Don't stretch the mark non-uniformly.
- Don't add effects (drop shadows, gradients, outlines) to the mark.

## Color

| Token | Hex | Use |
|---|---|---|
| Midnight Navy | `#0B1220` | Primary dark background |
| Intelligence Teal | `#39D5C0` | Accent on dark surfaces |
| Intelligence Teal (text-safe) | `#0E8F80` | Accent on light surfaces, where `#39D5C0` fails contrast for text |
| Cloud White | `#F5F7FB` | Primary light surface / dark-mode text |
| Steel Blue | `#425466` | Secondary text on light surfaces |

Full semantic token mapping (surfaces, borders, states) lives in
`src/app/globals.css`.

## Typography

- **Space Grotesk** — display/heading face.
- **Inter** — interface and body text.

Both are open-source, commercially usable, and loaded via `next/font/google`.

## Status

These assets are original vector work produced for this project and have
not been reviewed by a professional brand designer or legal/trademark
counsel. Confirm trademark availability for "RayneOps" and the product
names before any commercial launch that depends on them.
