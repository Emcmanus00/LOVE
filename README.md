# Fade — Only real people on here.

A bot-free, verified-humans-only dating app for Gen Z. This repo holds the brand, the plan, and the landing page + waitlist.

- Full plan (concept, copy, colors, type, architecture, GTM): [`PLAN.md`](PLAN.md)
- Brand marks: [`assets/brand/`](assets/brand/)
- Landing page + waitlist app: [`web/`](web/)

## Stack (free tier, low setup)

- **Frontend + API:** Next.js 16 (App Router) + TypeScript + Tailwind v4 + Framer Motion
- **DB:** Neon serverless Postgres (the native Vercel Postgres integration) via `@neondatabase/serverless`
- **Hosting:** Vercel (frontend + API routes), Neon (DB)

Everything runs on free tiers. The waitlist works with **zero DB setup** via a local JSON fallback, so `npm run dev` collects signups immediately; set `DATABASE_URL` to go live with Neon.

## Run locally

```bash
cd web
npm install
npm run dev
# open http://localhost:3000
```

Signups are stored in `web/.waitlist.json` (gitignored). No env vars needed.

## Status: live

- **Production:** https://fade-mu.vercel.app (Vercel project `fade`)
- **Database:** Neon project `Fade` (`lucky-voice-06536395`), branch `production`, db `neondb`
- `DATABASE_URL` is set in Vercel for production, preview, and development.
- The `waitlist` table is migrated and signups persist in Postgres.

## Database

The schema lives in `web/db/waitlist.sql`. Apply it to any database with:

```bash
cd web
DATABASE_URL="postgresql://..." node db/migrate.mjs
```

To set up a fresh Neon database from scratch:

1. Create a free project at https://neon.tech.
2. Copy `web/.env.example` to `web/.env.local` and paste the pooled connection string as `DATABASE_URL`.
3. Run the migration command above.

When `DATABASE_URL` is absent the app falls back to `web/.waitlist.json` so local dev works with no setup.

## Deploy

```bash
cd web
vercel deploy --prod
```

## Waitlist API

- `POST /api/waitlist` — `{ email }` or `{ phone }`, optional `{ ref }` (a `FADE-XXXX` referral code). Returns `{ referralCode, position, total, referredBy }`.
- `GET /api/waitlist?code=FADE-XXXX` — returns `{ referralCode, position, referredBy }`.
- `GET /api/waitlist` — returns `{ total }`.

Referral loop: every signup gets a `FADE-XXXX` code; sharing `/?ref=FADE-XXXX` moves friends into line and tracks `referredBy`.
