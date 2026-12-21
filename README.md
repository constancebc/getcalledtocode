# Get Called to Code

Free course signup landing page for https://getcalledtocode.com. Deploy with Vercel, framework Other, root directory ./, output directory dist.

## Signup manager
The public page now captures first name, email, phone, and consent, saves them, then redirects to Base44. `/manager` provides a password login and a real Excel (.xlsx) download. Password defaults to the requested `28`; set MANAGER_PASSWORD to override it. Credentials are held only in browser memory and sent via Authorization headers, never URLs.

Connect an Upstash Redis database from Vercel Storage/Marketplace to this project and enable its production environment variables: UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (KV_REST_API_URL / KV_REST_API_TOKEN are also accepted). Redeploy after connection. Without storage configured, signup returns an explicit error and does not pretend to save or redirect. No database credentials belong in browser code. Personal data stays in Redis and authenticated responses use Cache-Control: no-store.
