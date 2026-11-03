# RayneOps corporate website

The public website for RayneOps: company overview, the software and engineering portfolio, RayneOps Solutions, RayneChat early access, the Developer Hub, and RayneOps Weekly.

Status: built and tested locally. Not deployed. External services (Supabase, Brevo, Upstash) are wired through environment variables and are unavailable until configured. Nothing in this repository claims a live integration that has not been tested.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you need; see ENVIRONMENT.md
npm run dev                  # http://localhost:3000
```

Without any environment variables the site runs, but forms that need storage or email report "temporarily unavailable" by design.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright; starts a production build on port 3100) |
| `npm run audit:visual` | Screenshots and accessibility scan of key pages at three viewports |

## Documentation

| File | Contents |
|---|---|
| `ARCHITECTURE.md` | Stack, layout, key decisions |
| `BRAND_GUIDELINES.md` | The `rayneops-brand` specification: colour, type, tokens, motion, logo |
| `SEO_STRATEGY.md` | What is implemented for search and what is not |
| `EARLY_ACCESS.md` | RayneChat timeline, workflow, and the activation integration contract |
| `DEVELOPER_HUB.md` | Directory curation rules, RayneOps Weekly, roadmap |
| `COMMAND_INTEGRATION.md` | Data ownership and future contracts for RayneOps Command |
| `ENVIRONMENT.md` | Every environment variable and its purpose |
| `DEPLOYMENT.md` | Build, prerequisites, post-deploy checks, known limitations |
| `PRELAUNCH_AUDIT.md` | Audit findings, fixes, test results, and remaining blockers |

Sibling placeholders for future standalone venture websites live in `../Landing-Pages/`. They are documentation only.

## Ventures on the site

Software: VenturePilot (private alpha), OpenOrbit (in development), ForgeMind (private alpha), RayneChat (early access), Orvia (planned), Operyn (planned).

Engineering and commerce: Aeryn Systems (provisional working name, configurable), RayneOps Store (coming soon).

Each venture page states its status and what is planned versus available. "Visit Website" stays disabled until a verified https URL is configured.

## Security notes

- Secrets are server-only. Only `NEXT_PUBLIC_` variables reach the browser, and none is a secret.
- Database access uses the service-role key on the server. Row-level security is enabled on every table with no public policies.
- Tokens are random and stored as hashes.
- Admin routes check the session on every request and on every mutation.
- Do not commit `.env*` files.
