# Environment variables

Never commit real values. Production values belong in Vercel, marked Sensitive where noted.

| Variable | Required in production | Sensitive | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes: `https://www.rayneops.dev` | No | Canonical URLs, sitemap, robots. An apex value is treated as `www`; any other host is not indexable |
| `BREVO_API_KEY` | Yes | Yes | Transactional email |
| `BREVO_SENDER_EMAIL` | Yes | No | Verified Brevo sender |
| `BREVO_SENDER_NAME` | No (default `RayneOps`) | No | Sender display name |
| `ENQUIRY_RECIPIENT` | No (default `rayneops.hq@gmail.com`) | No | Inbox that receives enquiries |
| `UPSTASH_REDIS_REST_URL` | Yes | No | Rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Yes | Yes | Rate limiting |
| `RATE_LIMIT_HMAC_SECRET` | Yes, at least 32 characters | Yes | Keys the hashes stored in Upstash |
| `GOOGLE_SITE_VERIFICATION` | No | No | Search Console meta-tag verification |
| `RATE_LIMIT_MEMORY_FALLBACK` | Never set in Vercel | No | `allow` permits the in-memory limiter for local `next start` and E2E. Ignored on Vercel Production |

If `BREVO_*`, `UPSTASH_*` or `RATE_LIMIT_HMAC_SECRET` is missing in production, the enquiry form answers 503 with the direct email address and sends nothing. This is deliberate.

Generate the HMAC secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Changing the secret only resets short-lived rate-limit records.

## Variables no longer used

These can be removed from Vercel after the new site is live: `NEXT_PUBLIC_AERYN_NAME`, `VENTURE_URL_OPENORBIT`, `VENTURE_URL_FORGEMIND`, `VENTURE_URL_AERYN`.

Do not remove `BREVO_API_KEY`.

## External configuration

- **Brevo:** a verified sender, ideally with SPF, DKIM and DMARC for its domain. Existing contacts and lists are left as they are.
- **Upstash:** one Redis database. This site writes only keys starting with `rayneops:site:`.
