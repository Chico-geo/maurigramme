# Deploying MAURIGRAMME to Vercel

> An earlier version of this file said the PostgreSQL migration was complete.
> It was not — only the adapter package had been added; `schema.prisma` still
> declared `provider = "sqlite"`, and `src/lib/prisma.ts` branched between the
> two dialects at runtime, which cannot work (one generated client serves one
> dialect). That is fixed as of ADR-038. This file now describes what is
> actually true.

## What deploys without a database

The public marketing site is fully static: 86 prerendered pages across `ar`,
`fr` and `en`, built from `src/content/`. Auth uses JWT sessions with no Prisma
adapter, and the Prisma client is constructed lazily, so ordinary page requests
never open a connection. **The site builds and serves with `DATABASE_URL`
unset.**

These routes *do* need the database and will error without it:

- `/[lang]/sign-in`
- `/[lang]/admin/**`
- the `/[lang]/request` form submission
- `/api/services`, `/api/services/[slug]`, `/api/payments/callback`

## Environment variables

Set these in **Project → Settings → Environment Variables**. They are secrets;
add them yourself rather than committing them anywhere.

| Variable | Required for | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical URLs, sitemap, OG tags | e.g. `https://maurigramme.vercel.app` |
| `DATABASE_URL` | sign-in, admin, request form | PostgreSQL connection string |
| `AUTH_SECRET` | session signing | `openssl rand -base64 32` |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | `db:seed` only | not read at runtime |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | optional | falls back to `src/content/site.ts` |

## Provisioning the database

1. **Vercel → Storage → Create → Postgres**, attached to this project. Vercel
   injects `DATABASE_URL` (and `POSTGRES_*`) automatically. Any Postgres works —
   Neon, Supabase, RDS — the app only needs the URL.
2. Pull it locally and apply the schema:

```bash
vercel env pull .env.local
npx prisma migrate deploy
```

`migrate deploy` applies `prisma/migrations/` without prompting, which is the
correct command for a real database. `migrate dev` is for local iteration and
can reset data.

3. Optionally seed reference data:

```bash
npm run db:seed
```

## Deploying

```bash
vercel        # preview build on a private URL
vercel --prod # production
```

`vercel.json` sets the build to `npm run build`, which runs `prisma generate`
first — without it a fresh install has no client to import and the build fails.
`postinstall` does the same for local installs.

## Notes

- **No `@secret` references in `vercel.json`.** The old file mapped
  `DATABASE_URL` to `@database_url`; that legacy syntax fails the build if the
  secret does not exist. Environment variables are set in the dashboard instead.
- **`better-sqlite3` is gone** from the dependency tree — it was a native module
  being shipped to a serverless runtime that could never use it.
- **Tests need their own database.** Set `TEST_DATABASE_URL` to run the
  database-backed suites; unset, they skip rather than pass hollow.
