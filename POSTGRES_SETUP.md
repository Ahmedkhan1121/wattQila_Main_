# PostgreSQL setup

The application uses PostgreSQL whenever `DATABASE_URL` is set. JSON files remain available for local development only; production requests fail clearly when no database URL is configured.

## Create a local database in pgAdmin

1. Open pgAdmin and connect to your local PostgreSQL server with the password you set when PostgreSQL was installed.
2. Create a database named `wattqila` (or choose another name).
3. In the project root, create/update `.env.local` with a connection string. Keep the password here; do not commit or paste it into chat:

   ```env
   DATABASE_URL="postgresql://postgres:YOUR_LOCAL_PASSWORD@localhost:5432/wattqila"
   ```

   If you use another PostgreSQL role, port, or database name, update those parts of the URL. URL-encode special characters in the password.

4. Apply the schema:

   ```sh
   npm run db:migrate
   ```

5. To copy existing local JSON records into PostgreSQL, first back up the `data/` folder, then run:

   ```sh
   npm run db:import-json
   ```

   The importer is repeatable (upsert by record ID) and leaves the source JSON files untouched. It imports users/password hashes, product records, orders, inquiries when present, and audit events. Review the imported local sample and QA records before using them as live customer data.

   For a fresh database where you do not want to import local demo users, set `SEED_ADMIN_EMAIL` and a unique `SEED_ADMIN_PASSWORD` (at least 16 characters) in `.env.local`, then run `npm run db:seed-admin`. The script stores only the scrypt password hash and does not print the password.

6. Restart the Next.js app. When `DATABASE_URL` is set, products, users, orders, inquiries, and audit events are read and written in PostgreSQL.

## Deployment

Set `DATABASE_URL` as a server-side environment secret in the deployment platform. Never prefix it with `NEXT_PUBLIC_`. For production, use a dedicated database role with only the privileges the app needs; do not connect as PostgreSQL's `postgres` superuser. Require TLS for hosted database connections. Run migrations from a trusted deployment environment before deploying the app. Do not use the local JSON importer on production unless those exact source records have been reviewed and are intentionally being migrated.

Before release, run `npm run check:production` with the deployment environment variables loaded. It checks that the database is not local, a strong Auth.js secret exists, and the pending-order email provider/sender is configured without printing secret values.

See [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) for the remaining hosting, credential-rotation, email, and account-authentication tasks.

## Notes

- The database migration creates indexed relational columns for lookup/status/reporting and stores complete product, order, user, and inquiry payloads as JSONB where flexible snapshots are useful.
- Order items and delivery details are snapshots, so later product/profile edits do not rewrite historical orders.
- Password hashes are stored separately from user profile JSON.
- A password reset token table is included for the future email reset flow; no reset email is sent until that feature/provider is enabled.
- The current sign-in flow is credentials + JWT. Adding a persistent Auth.js adapter for Google OAuth is a separate auth change; the schema can be extended for provider accounts when that is implemented.
