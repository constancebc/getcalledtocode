# Get Called to Code

Static landing page and server-side signup API deployed on Vercel (framework Other, output dist).

## Firestore connection

Project: get-called-to-code. Firestore stores records in signups. The server authenticates using Firebase Admin; public browser database access is unnecessary. Keep the production-mode Firestore rules denying browser reads and writes (see firestore.rules). This rules file is a reference; it is not automatically deployed by Vercel.

In Firebase Project settings → Service accounts, generate a private key. In Vercel project settings → Environment Variables, add FIREBASE_SERVICE_ACCOUNT_JSON with the entire downloaded JSON as a sensitive server environment value for Production. Never commit the key file or paste it into chat. Redeploy after adding the value.

Signup saves full name, email, phone, and signup date before redirecting to the Base44 affiliate URL. /manager uses the requested password 28 (override with MANAGER_PASSWORD) to list signups and download Excel. Responses use no-store; browser code never receives Firebase credentials. Rate counters use signupRateLimits; configure Firestore TTL on expiresAt for automatic cleanup.

Firestore provisioning and a connected service account are required before real submissions can succeed.
