# Deployment and domain migration

Keep `gtm.rayneops.dev` and `solutions.rayneops.dev` running until each step below is verified.

## 1. Before deploying

1. In the `www.rayneops.dev` Vercel project, set the production variables in `ENVIRONMENT.md`. Add `RATE_LIMIT_HMAC_SECRET` before the deployment, or every enquiry returns 503.
2. Confirm the Brevo sender is verified, and check SPF, DKIM and DMARC.
3. Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run test:e2e`.

## 2. Preview

Deploy a preview and confirm that it sends `X-Robots-Tag: noindex, nofollow` and that `robots.txt` disallows everything.

## 3. Production on rayneops.dev

1. Deploy to production.
2. Submit one real enquiry with an address you control. Confirm the notification reaches the inbox and the acknowledgement arrives.
3. Confirm retired paths such as `/products` return 410, and `/solutions` and `/privacy` redirect.
4. Check the sitemap and canonical URLs, then submit the sitemap in Search Console and Bing Webmaster Tools.
5. Validate the live pages with Google's Rich Results Test and the Schema.org validator.

## 4. Move the subdomains

Do this soon after step 3: until it is done, the footers of the old GTM and Solutions sites link to pages that now redirect or return 410.

1. At a quiet time, remove `gtm.rayneops.dev` from its Vercel project and add it to the `www.rayneops.dev` project. Follow the DNS record Vercel shows, if it asks for one.
2. Check every old GTM URL returns 308 to the expected page.
3. Repeat for `solutions.rayneops.dev`.
4. If those subdomains are verified in Search Console, use the Change of Address tool. Bing has an equivalent site-move tool.

Rollback: move the domain back to its original project, which is still deployed.

## 5. Retire the old deployments

1. Monitor for 30 to 90 days.
2. Pause the standalone GTM and Solutions Vercel projects. Do not delete them during this period.
3. Archive their GitHub repositories as read-only. This preserves their history.
4. Keep the DNS records and redirects for at least 12 months.
5. Remove the unused variables listed in `ENVIRONMENT.md`.

## Upstash and Brevo

No Upstash data needs to be migrated. Rate-limit records are short-lived, and this site uses its own key prefix. No change to Brevo contacts or lists is needed.
