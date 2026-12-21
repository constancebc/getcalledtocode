# Get Called to Code

Single landing page for https://getcalledtocode.com. Uses the supplied Called to Code logo and founder image. Enrollment opens the existing $97 Stripe Payment Link. The next-step section links to https://base44.affcon.io/?subid=called-to-code with an affiliate disclosure.

Deploy the repository root to Vercel with framework Other and output directory `dist`. No build step is required. Add getcalledtocode.com and www.getcalledtocode.com in Vercel and apply its supplied DNS records.

For automatic forwarding after signup, configure the existing Stripe Payment Link's after-payment redirect to https://base44.affcon.io/?subid=called-to-code in Stripe. This cannot be configured in static HTML.

Only the landing page and branding assets are published. Course source and downloads are not served. The former classroom function and prompt builder are not deployed.

Preview: `python3 -m http.server 4173 --directory dist`.
