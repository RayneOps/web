# Deployment

This is a standard Next.js App Router project with no custom server, so it
deploys to any Next.js-compatible host. It was built and tested with
Vercel in mind.

## Vercel (recommended)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel, with the project root set to
   `RayneOps-Web/` if it's not already the repository root.
3. Set the environment variables from `ENVIRONMENT.md` in the Vercel
   project settings (at minimum `NEXT_PUBLIC_SITE_URL`; add the three
   `BREVO_*` variables once you have a Brevo account configured).
4. Deploy. No special build command is needed — `next build` (the default)
   is correct.

## Any other Node host

```bash
npm install
npm run build
npm run start
```

`next start` serves the production build on port 3000 by default (`-p` to
change it). Set the same environment variables from `ENVIRONMENT.md`
before starting.

## Before going live

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real production domain — metadata,
      the sitemap, and `robots.txt` all depend on it.
- [ ] Configure and test the Brevo integration with a real submission (see
      "Email delivery status" in `ENVIRONMENT.md`) — it has not been
      exercised against a live account in this environment.
- [ ] Have the draft `/privacy` and `/terms` pages reviewed by counsel
      before relying on them.
- [ ] Confirm trademark availability for "RayneOps" and the product names
      (see `BRAND_GUIDELINES.md`).
- [ ] Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (see
      ENVIRONMENT.md) so the contact form's rate limiter and
      duplicate-submission check share state across instances and survive
      redeploys. Without them the form still works, but falls back to an
      in-memory store that resets on redeploy and doesn't share state
      across multiple instances — required if deploying behind a load
      balancer with more than one instance.
