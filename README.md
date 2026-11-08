# RayneOps website

The public website of RayneOps at `https://www.rayneops.dev`: Agentic AI, Automation & GTM Engineering.

Seven pages: `/`, `/ai-automation`, `/gtm-engineering`, `/how-we-work`, `/about`, `/contact`, `/legal`.

## Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run test:e2e   # builds, then runs Playwright with blank Brevo and Upstash credentials
```

Automated tests cannot send email or reach Redis: unit tests block `fetch`, and the E2E server runs with empty credentials.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md): routes, enquiry system, redirects, retired routes
- [ENVIRONMENT.md](ENVIRONMENT.md): environment variables
- [DEPLOYMENT.md](DEPLOYMENT.md): deployment and subdomain migration
- [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md): where content lives and what must stay true
- [SEO_STRATEGY.md](SEO_STRATEGY.md): search and answer-engine approach
- [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md), [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): visual system

`PRELAUNCH_AUDIT.md`, `prelaunch-audit/` and `docs/archive/` are historical records of the previous site.
