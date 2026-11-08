# Design system

The visual specification is `BRAND_GUIDELINES.md`. This file records how it is applied.

## Source of truth

- Tokens: `src/app/globals.css`. Components use semantic utilities such as `bg-surface`, `text-fg-muted` and `text-accent`.
- The page theme is light. Dark sections use the `theme-obsidian` class, which redeclares the dark tokens for one subtree.
- `human-*` tokens mark where a person stays in control, in diagrams and safeguards.
- `text-accent-text` is the accent for small text on tinted surfaces.

## Components

`Button`, `Section`, `SectionHeading`, `PageHero`, `CtaSection`, `FaqAccordion`, `IllustrativeBadge`, `Breadcrumbs`, `WorkflowDiagram`, `HeroDiagram`, `GtmSystemMap`.

Workflow diagrams are ordered lists, so they read correctly with assistive technology. They run vertically on small screens and horizontally from the `lg` breakpoint, and are always labelled illustrative.

## Motion

`.reveal` uses scroll-driven animation with no JavaScript. `.draw-path` draws hero connectors once. Both are disabled under `prefers-reduced-motion`.

## Accessibility

`e2e/a11y-responsive.spec.ts` runs axe WCAG A/AA checks and a horizontal-overflow check on every page at 375, 768 and 1440 px, and covers keyboard focus and the mobile menu.
