# WATTQILA Next.js application audit

**Audit date:** 6 December 2026  
**Stack verified from the project:** Next.js 16.4.6 App Router, TypeScript strict mode, React 19, Tailwind CSS 4, Auth.js / NextAuth 5 Credentials provider.  
**Data scope:** Database work was excluded as requested. The app currently uses repository functions over local JSON files, plus browser `localStorage` for the cart.  
**Evidence:** Static source review, `npm run typecheck`, unit tests, Playwright API/UI checks, axe scans, and dependency audit. See the execution results near the end of this report.

## 1. Executive summary

| Area | Score | Assessment |
|---|---:|---|
| UI and responsive design | 8/10 | 44px controls, mobile navigation, responsive matrix now passes at all requested sizes, and three key pages pass axe. This is not a manual visual sign-off of every route. |
| Backend and API | 7/10 | Route handlers validate core order fields, derive prices from the catalog and gate admin APIs. Production seed data and customer cancellation rules are fixed; shared rate limiting remains a deployment task. |
| Code quality | 7/10 | Strict TypeScript, useful repository boundaries, tests and a successful production build. ESLint/CI and broader feature coverage are still missing. |
| Performance | 6/10 | Both fonts are now locally bundled. Product imagery still uses raw `<img>` elements and no lab or field Web Vitals were measured. |
| Testing | 6/10 | Vitest and Playwright/axe suites were added and passed against the production server. Coverage is not yet broad for every page or admin action. |
| Security | 6/10 | Predictable production demo identities, sync password hashing, unbounded registration credentials, and customer cancellation of completed orders are fixed. Process-local throttling still needs a shared provider for multi-instance deployment. |

The basic order model matches the intended business flow: a checkout creates `Pending Verification`; the WhatsApp confirmation action moves it to `Confirmed`; staff can later set the order to `Done`. The API confirms before returning the WhatsApp URL, so a successful click changes the saved status even if the customer does not send the prefilled chat. Pending-order email delivery is implemented behind Resend configuration and remains inactive until the provider variables are supplied.

## 2. Findings

| Issue | Location | Severity | Why it matters | Fix |
|---|---|---|---|---|
| Production may seed public demo users and orders. | `src/lib/storage.ts`; `.env.example` (audit start) | **High — fixed for new stores** | Anyone who knows sample credentials could sign in to predictable accounts, and sample orders could be mistaken for real sales. | New production stores start with no sample orders/customers. An admin is bootstrapped only when an operator provides a unique `SEED_ADMIN_EMAIL` and a 16–256 character `SEED_ADMIN_PASSWORD`; local development retains demo fixtures. Existing initialized JSON stores are preserved and should be reviewed before deployment. |
| Auth.js rejected all production auth requests with `UntrustedHost`; its config did not set `trustHost`. | `src/auth.ts:10-14`; observed on `next start` | **High — fixed** | Production `/api/auth/providers` and session requests returned 500, breaking login and session restore. | Set `trustHost: true` only when the deployment ingress validates the forwarded host. This is now set; verify the host allowlist at the production proxy. |
| `.env` was not excluded from source control ignore rules. | `.gitignore` (audit start); now ignores `.env` and `.env.*`, preserving `.env.example` | **High — fixed** | A future commit could expose `AUTH_SECRET` or email credentials. I did not inspect or print local environment-file contents. | Ignore local env files and allow only the documented example template; this is now applied. |
| Customers and guest order holders could cancel an order in any status, including `Done`. | `src/app/api/orders/[id]/cancel/route.ts` | **High — fixed** | A user with a valid order cookie could alter a completed order. | Customers/guests are limited to `Pending Verification` or `Confirmed`; admins retain override access, which is audited. |
| Password handling was synchronous/unbounded and auth endpoints lacked throttling. | `src/app/api/account/register/route.ts`; `src/lib/session.ts`; `src/auth.ts` | **High — improved** | Large inputs or repeated attempts could consume CPU and block the Node event loop. | Hash and verify now use async `scrypt`; registration enforces body/field/password limits, login caps password length, and login/register have process-local IP throttles. Deploy a shared edge limiter for multiple instances. |
| Admin role is copied into a seven-day JWT and refreshed only on an explicit session update. | `src/auth.ts:30-56` | **Medium** | If an admin is demoted or disabled in the user store, the existing token can retain admin access until refreshed or expired. | Revalidate role/active state on protected operations or adopt a short revocation-aware session policy. |
| UI labels are not consistently programmatically associated with their inputs. | `src/app/account/login/page.tsx:190-205, 214-230`; review sibling forms similarly | **Medium** | Screen readers may announce a field as unlabeled, and axe can detect the problem. | Give every input an `id` and pair its `<label htmlFor>`; keep visible focus treatment. |
| Product and brand imagery frequently uses `<img>` instead of `next/image`. | `src/components/ProductCard.tsx:60-66`; `src/components/Navbar.tsx:58-64`; also `HeroCarousel.tsx`, `ProductDetailClient.tsx`, cart and admin views | **Medium** | Images miss Next image optimization and intrinsic sizing. Product images can increase payload and contribute to layout shift. | Use `next/image`, supply dimensions or `fill` with a positioned aspect-ratio wrapper, and set accurate `sizes`. |
| External font dependencies made rendering/build depend on Google Fonts availability. | `src/app/layout.tsx`; observed Next dev warning before fix | **Medium — fixed** | The deployed appearance could vary by environment, and external fetches add build/network dependence. | Inter and Material Symbols are now bundled locally. |
| Order input validation has no consistent maximum length for shipping strings or request body size. | `src/app/api/orders/route.ts:78-105, 175-191` | **Medium** | Oversized customer-provided fields can inflate local storage and notification payloads; malformed values can degrade customer/admin UI. | Validate a schema with explicit field limits, email/phone constraints and a request-size limit before saving. |
| Search metadata is only set globally; no `metadataBase`, Open Graph/Twitter fields, `robots.ts`, or `sitemap.ts` were found. | `src/app/layout.tsx:17-33`; `src/app` metadata file search | **Medium** | Search and social previews have incomplete canonical/base URLs and product URL discovery. | Add per-page metadata, a production `metadataBase`, Open Graph defaults, a sitemap for published products, and `robots.ts`. |
| Pending-order email delivery is not active until Resend variables are supplied. | `src/lib/orderNotification.ts:59-64`; `.env.example:8-11` | **Medium** | New orders are saved, but `sendPendingOrderEmail` returns `not_configured` unless provider, API key, sender and recipient are all set. | Configure a verified sender and provider credentials before relying on follow-up email; test delivery and failure handling. |
| Password reset is intentionally a nonfunctional placeholder. | `src/app/account/reset-password/page.tsx:8-13, 88-99` | **Medium** | It clearly tells users no email is sent, but customers cannot recover account access automatically. | Keep the honest notice until a reset-token email flow is implemented; then add expiry, single-use tokens and API tests. |
| No app-level `loading.tsx` or lint script/config was present at audit start. | `src/app` route tree; `package.json` | **Low** | Route transitions have no segment skeleton fallback and regressions lack consistent static lint checks. | Add loading states to slow catalog/account/admin segments and configure ESLint with the Next.js ruleset. |
| Local JSON writes are serialized only within one Node process. | `src/lib/jsonStore.ts:14-48`; `src/lib/storage.ts` repository methods | **Future persistence note** | Multiple processes/instances do not share the write queue, and ephemeral server files are not durable across serverless deployments. | When persistence is selected later, retain the repository interface and replace its storage adapter. No database work was included in this audit. |

### Verified strengths

- `src/proxy.ts` provides early UX gating, and sensitive admin Route Handlers also call `requireAdmin`.
- `src/app/api/orders/route.ts` resolves item IDs from the current catalog, recalculates prices server-side, checks quantity and expansion tier, and ignores the request body's `userId` in favor of the signed session.
- Guest order access uses an order-specific HMAC cookie with `HttpOnly`, `SameSite=Lax`, and production `Secure` settings (`src/lib/orderToken.ts`). Public tracking responses redact customer contact details.
- WhatsApp links encode the full order/customer message (`src/lib/whatsappMessage.ts`); confirmation updates the order before returning the URL (`src/app/api/orders/[id]/confirm/route.ts`).
- Checkout has loading and empty-cart states, error/not-found pages exist, cart totals are recalculated from the refreshed catalog, and strict TypeScript is enabled.
- Motion-reduction CSS exists (`src/app/globals.css:340`); hamburger and cart buttons are 44×44px and the mobile navigation exposes `aria-expanded`.

### Fixes applied during this audit

- Bundled Inter and Material Symbols locally, removed the external Material Symbols stylesheet, and fixed the resulting literal icon-text overflow. The responsive matrix now passes on all five routes at all six widths.
- Removed inactive carousel links from keyboard tab order and raised three low-contrast login telemetry labels; axe now passes on home, login and catalog.
- Added `.env`/`.env.*` ignore rules while preserving `.env.example`.
- Set Auth.js `trustHost: true` after confirming the production 500. Production must run behind an ingress that validates `Host` and forwarded host headers.
- Removed demo user/order seeding from new production stores; optional admin bootstrap now requires explicit credentials.
- Limited customer cancellations to early order states, with the status check and update performed atomically.
- Switched password hashing/verification to async scrypt, bounded registration inputs, capped sign-in passwords, and added in-process login/registration throttles.

## 3. High-priority code fixes

The Auth.js and environment-file fixes were applied during the audit. The seed, cancellation, and credential examples below show the latest applied behavior. A shared rate-limit service is still recommended before multi-instance production deployment.

### A. Enable production Auth.js handlers behind a trusted ingress

**Before** (`src/auth.ts`):

```ts
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Credentials({ /* ... */ })],
});
```

**After (applied):**

```ts
export const { handlers, auth, signIn, signOut } = NextAuth({
  // Only use behind an ingress that validates Host/X-Forwarded-Host.
  trustHost: true,
  providers: [Credentials({ /* ... */ })],
});
```

Auth.js requires this trust setting when it cannot infer a trusted hosting platform. Its deployment docs say the reverse proxy must set the host headers safely ([Auth.js deployment guide](https://authjs.dev/getting-started/deployment)).

### B. Keep local secrets out of source control (applied)

**Before** (`.gitignore`): local `.env*.local` files were ignored, but `.env` and `.env.*` were not covered.

**After (applied):**

```gitignore
.env
.env.*
!.env.example
```

This protects local secrets while preserving the safe example template.

### C. Do not seed demo identities in production (applied)

**Before** (`src/lib/storage.ts`):

```ts
const SEED_ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD ||
  (process.env.NODE_ENV === "production"
    ? randomBytes(24).toString("hex")
    : "admin123");
// INITIAL_USERS always includes a demo customer with customer123.
```

**After (applied):**

```ts
if (process.env.NODE_ENV === "production") {
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  // No variables means an empty user store, never a known fallback account.
  return email && password ? [configuredAdmin(email, password)] : [];
}
return DEVELOPMENT_USERS;
```

The implemented bootstrap validates the email and requires a 16–256 character password. `.env.example` documents these optional settings without providing credentials. Production orders also initialize empty.

### D. Restrict customer cancellation to cancellable states (applied)

**Before** (`src/app/api/orders/[id]/cancel/route.ts`):

```ts
const allowed = await canAccessOrder(order);
if (!allowed) return NextResponse.json({ error: "Not allowed to cancel this order" }, { status: 403 });
const updated = await updateOrder(order.id, { status: "Cancelled" });
```

**After (applied):**

```ts
const session = await getSession();
const isAdmin = session?.role === "admin";
const canCancel = ["Pending Verification", "Confirmed"].includes(order.status);

if (!isAdmin && !canCancel) {
  return NextResponse.json({ error: "This order can no longer be cancelled" }, { status: 409 });
}
if (!(await canAccessOrder(order))) {
  return NextResponse.json({ error: "Not allowed to cancel this order" }, { status: 403 });
}
// Continue with the existing audited update.
```

### E. Bound credentials and stop sync hashing from blocking requests (applied)

**Before:**

```ts
if (password.length < 8) return badRequest();
const hash = scryptSync(password, salt, 64).toString("hex");
```

**After (applied):**

```ts
if (password.length < 12 || password.length > 256) {
  return NextResponse.json({ error: "Password must be 12–256 characters" }, { status: 400 });
}
const hash = await hashPassword(password); // promisified node:crypto scrypt
```

Registration also caps request/body field sizes; sign-in caps password length. Both login and registration use an in-process IP throttle. This helps one server process; use a shared edge limiter and ensure the ingress overwrites client IP headers for a horizontally scaled deployment.

## 4. Generated tests

Test tooling and files are now in the project:

- `tests/unit/format.test.ts`, `tests/unit/validation.test.ts`, `tests/unit/session.test.ts`, and `tests/unit/rateLimit.test.ts` cover shared helpers, async password hashing and the process-local throttle.
- `tests/unit/ProductCard.test.tsx` covers accessible product details and add-to-cart behavior using React Testing Library.
- `tests/e2e/api.spec.ts` covers public catalog, Auth.js provider setup, missing registration fields, unauthenticated admin access and invalid empty orders without creating data.
- `tests/e2e/responsive.spec.ts` checks horizontal overflow at **320, 375, 768, 1024, 1280 and 1920px** on home/catalog/calculator/login/checkout; checks keyboard mobile-nav behavior and carries a cart item into checkout without submitting an order.
- `tests/e2e/accessibility.spec.ts` scans home, login and catalog for WCAG 2.2 A/AA rules through axe-core.

Before the latest security changes, **11 Playwright tests** and **8 unit tests** passed against the optimized production server. Two unit test files and one API case were then added for the new password/rate-limit behavior; those updated test suites were not run. After the security changes, `npm run typecheck` and `npm run build` both passed; the build generated 41 static pages. No real customer/order was created by the earlier E2E cases.

Commands:

```powershell
npm test
npm run dev
# In a second terminal:
npm run test:e2e
```

## 5. Prioritized roadmap

### Quick wins (under one day)

1. Configure the production admin bootstrap secret, create the intended admin, then remove the bootstrap variables.
2. Add a shared edge rate limiter for login and registration; extend throttling to contact and order endpoints.
3. Add status-transition tests for customer and admin order actions.
4. Add explicit `<label htmlFor>`/`id` pairs, per-route loading states and `robots.ts`/`sitemap.ts`.
5. Replace key storefront `<img>` elements with `next/image`.
6. Configure ESLint, add lint to CI, and run unit/API/responsive/axe suites on pull requests.

### Short term (one week)

1. Add audit coverage for every customer/admin order action; verify WhatsApp-confirmed orders can be marked `Done` only by staff.
2. Add server schema validation and length limits to registration, contact, order, profile and product endpoints; test malformed and boundary payloads.
3. Add route-level metadata and social previews for product/category pages; verify canonical URLs and search indexing on the deployed domain.
4. Measure Lighthouse on mobile and desktop; add LCP/CLS/INP telemetry before tuning from guesswork. Add image priority only to the actual LCP hero image.
5. Finish the password-reset email workflow and add an integration test for non-enumerating, expiring one-time tokens.
6. Configure the pending-order email provider and verify one alert arrives at the configured operations inbox; ensure an email outage does not delay checkout success.

### Long term (one month+)

1. Add durable shared persistence when ready; retain the existing repository boundary so API callers do not depend on storage details.
2. Add monitoring (Sentry or equivalent), structured server logs with request/order IDs, alerting for failed order email delivery, and CI build/deployment gates.
3. Add authenticated admin/customer E2E flows with isolated disposable fixtures, visual-regression baselines, mobile Safari/Firefox coverage, and keyboard/screen-reader review.
4. Establish operational recovery: backups, restore drills, secret rotation, account lockout/recovery, and production security-header/CSP policy.

## 6. Recommended tools

**Added in this audit:** Vitest, React Testing Library, Playwright, `@axe-core/playwright`, and locally bundled font packages (`@fontsource-variable/inter`, `@fontsource-variable/material-symbols-outlined`). Fontsource documents the self-hosting package pattern and licenses the font under OFL ([Material Symbols package](https://www.npmjs.com/package/@fontsource-variable/material-symbols-outlined)). `npm install` reported **0 known vulnerabilities** on 6 December 2026; that result is a point-in-time package audit, not an ongoing guarantee.

**Add next:** ESLint + `eslint-config-next`; CI workflow for lint/typecheck/unit/E2E; Lighthouse CI once a stable preview deployment exists; Sentry (or equivalent) for production errors. Consider Zod for consistent server request schemas. Keep the current NextAuth/Auth.js Credentials flow for now; add a maintained email provider only when password reset/verification is ready.

## 7. Performance and production-readiness limits

- Core Web Vitals were **not measured**: there is no field RUM data or Lighthouse run in this audit. Static code indicates image/font opportunities, but no exact LCP/CLS/INP/TTFB number should be inferred.
- Lighthouse estimate is therefore low-confidence: expect mobile performance to be the weak category until image sizing, font hosting and production caching are measured. Use a real production-like deployment and target 90+ after measuring, not as a claim about the current build.
- Build/typecheck status and responsive/axe test results are recorded after execution below.
- No explicit restrictive security headers/CSP setup was found in `next.config.ts`; add headers after inventorying required image/font/WhatsApp/Resend origins so the policy does not break checkout.
- No database review was done. Future durable persistence is only called out where local JSON storage is deployment-sensitive.

## 8. Verification results

- `npm run typecheck`: passed after the latest code changes.
- `npm test`: **8 passed** on the pre-security-change snapshot; new password/rate-limit tests have not been run.
- `npm run build`: passed after the latest code changes; **41 static pages** generated. Local Inter and Material Symbols removed the prior Google Fonts request warning.
- `npm run test:e2e` against `next start`: **11 passed** on the pre-security-change snapshot; updated API/E2E checks have not been run after the latest changes.
- Auth.js production endpoint `/api/auth/providers`: passed with HTTP 200 after adding the trusted-host setting.
- Package install audits reported **0 known vulnerabilities** at the time of installation.
