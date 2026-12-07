# Production release checklist

## Implemented in the application

- PostgreSQL migrations, repositories, import script, transaction-safe order confirmation/cancellation, and shared database-backed rate limits.
- Parameterized SQL for all request-derived values; no user input is concatenated into SQL. Dynamic order filters only interpolate internally generated column names/placeholders.
- Server-side role revalidation against PostgreSQL before protected server actions/routes.
- Request-size limits, field bounds, order shipping validation, and rate limits on login, registration, checkout, contact, calculator, and receipt upload.
- Security response headers, reduced framework fingerprinting, HTML injection sink removal, and tests for SQL-shaped product/order identifiers.
- Production environment check: `npm run check:production`.

## Required before public launch

1. Register/choose the production domain and point it to the Vercel project. Confirm HTTPS works.
2. Provision hosted PostgreSQL. Create a dedicated least-privilege application role; configure TLS. Put the hosted connection URL in Vercel's server-side Production environment only. The current local `localhost` URL is only for this machine.
3. Generate a fresh Auth.js `AUTH_SECRET`. The previous screenshot exposed application credentials; rotate the Auth.js secret and replace the known demo admin password. Changing the Auth.js secret invalidates existing sessions.
4. Create the first production admin with `SEED_ADMIN_EMAIL` and a unique 16+ character `SEED_ADMIN_PASSWORD`, then run `npm run db:seed-admin` against the production database. Remove the bootstrap password from deployment settings after seeding.
5. Configure Resend: verify a sending domain, then set `ORDER_EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, `ORDER_EMAIL_FROM`, and `ORDER_NOTIFICATION_EMAIL`. Pending-order notifications currently do not send without these values.
6. Configure `NEXT_PUBLIC_SITE_URL` to the production HTTPS origin. Password reset is implemented with hashed, single-use 30-minute tokens; test email delivery and a full reset in staging before advertising account recovery.
7. Google OAuth is not enabled in the current Auth.js provider list. Add Google OAuth credentials and exact production callback URL only if Google sign-in is part of launch scope.
8. Set up centralized error monitoring and a CI pipeline that runs typecheck, unit tests, E2E, production build, dependency audit, and `npm run check:production` against staging settings.
9. Verify backups/restore, admin access, registration, checkout, confirmation/WhatsApp, order status changes, and pending-order email against a staging environment before accepting real orders.

Never commit `.env`, `.env.local`, API keys, DB URLs, or bootstrap passwords. Never use the local JSON importer on production without an explicit reviewed migration source.
