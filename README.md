# Drifo

Next.js App Router + JavaScript foundation for a music band website. Public UI, admin UI, and backend run in one application.

## Start

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env.local` when configuring environment variables.

## Structure

```text
src/
  app/
    (public)/            Public routes and public layout
    (admin)/admin/       /admin routes and dashboard layout
    (auth)/login/        /login route, outside the admin layout
    api/health/          GET /api/health
  components/
    ui/                  Shared UI primitives
    layout/              Headers, footers, navigation
  features/              Feature-specific UI, hooks, and types
  hooks/                 Shared client hooks
  lib/                   Shared framework-independent utilities
  types/                 Shared types
  server/
    auth/                Session verification and authorization
    services/            Business rules and use cases
    repositories/        Database queries and persistence
    db/                  Database client and connection
    validators/          Server-side input validation
public/images/           Static assets
```

Route groups in parentheses do not appear in URLs. Add public pages as `src/app/(public)/about/page.js`, for example, and management pages as `src/app/(admin)/admin/events/page.js`. These are examples; no band-specific pages or database models are imposed.

## Backend boundaries

Keep route handlers and Server Actions thin: validate input, verify authorization, call services, return a safe response. Services use repositories; repositories own database access. Server Components can call services directly without an HTTP round trip. Add `import "server-only"` to backend modules so client components cannot import them.

Keep secrets in server-only environment variables. Only intentionally public values use `NEXT_PUBLIC_`. Use client components only where browser interaction is required.

## Authentication setup required

Admin login uses server-side scrypt password verification and an eight-hour signed HttpOnly session. Configure `ADMIN_EMAIL`, `ADMIN_PASSWORD_SALT`, `ADMIN_PASSWORD_HASH`, and a random `ADMIN_SESSION_SECRET` in `.env.local` or your hosting environment. Keep these values private. Call `requireAdmin()` independently inside every protected API handler, Server Action, and sensitive service entry point: a layout check alone does not protect backend access. Never trust a role supplied by the browser. Login throttling is process-local; use a shared rate-limit store for deployments with multiple instances.

Database, uploads, and band content are left for your project decisions. Admin authentication currently supports one configured super admin.

## Checks

## Admin workspace

`/admin` includes overview metrics, artists, program scheduling, invoices, expenses, equipment, tasks, and contacts. Each module supports create, edit, delete, and search. Status filters are available where applicable. Invoice detail pages include tax/payment/balance calculations and browser Print / Save PDF.

Vercel requires a server-only DATABASE_URL pointing to a dedicated PostgreSQL database. Use the pooled connection string with TLS and redeploy. The first request creates drifo_records and its indexes, so the database role needs schema creation privileges. Use separate databases for preview and production. Outside Vercel, omitting DATABASE_URL selects local SQLite (Node.js 22.13+, data/band.sqlite or ADMIN_DATA_DIR). Switching databases does not copy existing records.

All admin pages and mutation actions independently verify the admin session. Credentials belong in server environment variables, not in frontend code. No sample business records are pre-populated.

With a production server running on port 3012 (`npm run start -- --port 3012`):

```sh
node scripts/verify-admin.mjs
node scripts/verify-admin-browser.mjs
```

Browser verification uses installed Microsoft Edge through Playwright. Set `TEST_ORIGIN` to use another local port. The scripts use the local configured session secret; run them only against your local development installation. CRUD verification briefly creates labelled verification records and removes them on successful completion.

```sh
npm run build
```
