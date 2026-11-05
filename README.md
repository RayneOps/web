# RayneOps corporate website (V3)

The public website for RayneOps, an AI systems, automation, and go-to-market engineering company. It presents the four business areas, the approved service offerings, OpenOrbit, Aeryn Systems, insights, and contact routes.

Status: built and verified locally against a production build. **Not deployed.** External services (Brevo, Upstash) are wired through environment variables and are unavailable until configured. Nothing here claims a live integration that has not been tested.

## Business areas

1. **GTM Systems & Services**: managed, AI-assisted go-to-market work (`/gtm`). The GTM platform is under development and is not available for signup.
2. **AI Automation Services**: six offerings (`/solutions`, `/solutions/[slug]`).
3. **Software Products**: OpenOrbit, the only active independent product (`/products/openorbit`), in development.
4. **Aeryn Systems, by RayneOps**: an emerging autonomous aerial engineering venture (`/aeryn`). ForgeMind is its first software initiative (`/aeryn/forgemind`), in private alpha.

Discontinued initiatives (VenturePilot, RayneChat, Orvia, Operyn, RayneOps Store, RayneOps Developer Hub, RayneOps Command) are not offered. Their routes return HTTP 410. See `ARCHITECTURE.md`.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional; see ENVIRONMENT.md
npm run dev                  # http://localhost:3000
```

Without environment variables the site runs. Forms that need storage or email report "temporarily unavailable" by design, and nothing is reported as sent.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks, generates 51 static and server routes) |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest, 100 tests) |
| `npm run test:e2e` | Builds, then runs Playwright E2E on port 3200 (84 tests) |
| `npm run audit:visual` | Screenshots of 14 key pages at 375, 768, and 1440 px, an overflow check, an axe WCAG 2A/AA scan at every size, and keyboard, focus, and mobile-menu checks (47 tests) |

## Documentation

| File | Contents |
|---|---|
| `ARCHITECTURE.md` | Stack, layout, routing and retirement, form architecture |
| `DESIGN_SYSTEM.md` | Tokens, surfaces, components, accessibility |
| `SEO_STRATEGY.md` | Metadata, canonicals, structured data, sitemap, redirects |
| `CONTENT_INVENTORY.md` | Where each piece of content lives and whether it is verified |
| `ENVIRONMENT.md` | Every environment variable |
| `DEPLOYMENT.md` | Requirements, hosting and DNS decisions, post-deploy checks |
| `PRELAUNCH_AUDIT.md` | Verification results, findings, blockers, owner decisions |
| `BRAND_GUIDELINES.md` | Colour, type, logo usage |
| `docs/archive/` | Superseded documents for the discontinued RayneChat, Command, and Developer Hub work. Kept for reference only |

## Security notes

- Secrets are server-only. Only `NEXT_PUBLIC_` variables reach the browser, and none is a secret.
- The corporate site holds no database. Newsletter subscribers are managed in Brevo.
- Tokens are random and stored as hashes.
- The admin dashboard has been removed; the site has no database.
- Do not commit `.env*` files.
