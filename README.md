# Get Called to Code

Single landing page for https://getcalledtocode.com. Uses the supplied Called to Code logo and founder image. Enrollment opens the existing $97 Stripe Payment Link. The next-step section links to https://base44.affcon.io/?subid=called-to-code with an affiliate disclosure.

Deploy the repository root to Vercel with framework Other and output directory `dist`. No build step is required. Add getcalledtocode.com and www.getcalledtocode.com in Vercel and apply its supplied DNS records.

For automatic forwarding after signup, configure the existing Stripe Payment Link's after-payment redirect to https://base44.affcon.io/?subid=called-to-code in Stripe. This cannot be configured in static HTML.

Only the landing page and branding assets are published. Course source and downloads are not served. The former classroom function and prompt builder are not deployed.

Preview: `python3 -m http.server 4173 --directory dist`.

## Signup manager
The public page now captures first name, email, phone, and consent, saves them, then redirects to Base44. `/manager` provides a password login and a real Excel (.xlsx) download. Password defaults to the requested `28`; set MANAGER_PASSWORD to override it. Credentials are held only in browser memory and sent via Authorization headers, never URLs.

Connect an Upstash Redis database from Vercel Storage/Marketplace to this project and enable its production environment variables: UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (KV_REST_API_URL / KV_REST_API_TOKEN are also accepted). Redeploy after connection. Without storage configured, signup returns an explicit error and does not pretend to save or redirect. No database credentials belong in browser code. Personal data stays in Redis and authenticated responses use Cache-Control: no-store.
