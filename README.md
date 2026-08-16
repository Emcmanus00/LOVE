# Fade — Only real people on here.

A bot-free, verified-humans-only dating app for Gen Z. This repo holds the brand, the plan, and the landing page + waitlist.

- Full plan (concept, copy, colors, type, architecture, GTM): [`PLAN.md`](PLAN.md)
- Roadmap — analytics, conversion tests, SEO: [`PLAN.md#roadmap--landing-page-iteration--traffic`](PLAN.md#roadmap--landing-page-iteration--traffic)
- Brand marks: [`assets/brand/`](assets/brand/)
- Landing page + waitlist app: [`web/`](web/)

## Stack (free tier, low setup)

- **Frontend + API:** Next.js 16 (App Router) + TypeScript + Tailwind v4 + Framer Motion
- **DB:** Neon serverless Postgres (the native Vercel Postgres integration) via `@neondatabase/serverless`
- **Hosting:** Vercel (frontend + API routes), Neon (DB)

Everything runs on free tiers. The waitlist works with **zero DB setup** via a local JSON fallback, so `npm run dev` collects signups immediately; set `DATABASE_URL` to go live with Neon.

## Setup

### Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | 20+ | 22 recommended; `node --env-file` is used by the DB scripts |
| npm | 10+ | Ships with Node 20+ |
| Vercel CLI | latest | Only needed to deploy: `npm i -g vercel` |

### 1. Install and run

```bash
git clone https://github.com/Emcmanus00/LOVE.git
cd LOVE/web
npm install
npm run dev
# open http://localhost:3000
```

That is the whole setup. **No environment variables are required.** With no `DATABASE_URL` set, the waitlist writes to `web/.waitlist.json` (gitignored), so you can collect and inspect signups immediately.

### 2. Optional — connect a real database

Only needed if you want signups in Postgres locally instead of the JSON file.

```bash
cd web
cp .env.example .env.local
# paste your Neon pooled connection string into DATABASE_URL
node db/migrate.mjs        # creates the waitlist table
npm run dev
```

To create the database from scratch: make a free project at [neon.tech](https://neon.tech), then copy the **pooled** connection string (it contains `-pooler`) from the dashboard. Serverless functions open many short-lived connections, so the pooled string is what you want.

### 3. Verify it works

```bash
# should return {"total":0}
curl localhost:3000/api/waitlist

# should return a referral code and position
curl -X POST localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at localhost:3000 |
| `npm run build` | Production build (also typechecks) |
| `npm start` | Serve the production build |
| `node db/migrate.mjs` | Apply `db/waitlist.sql` to `DATABASE_URL` |

### Troubleshooting

**Signups vanish between restarts.** Expected without `DATABASE_URL` if `web/.waitlist.json` was deleted. Set up Neon to persist.

**`relation "waitlist" does not exist`.** The migration has not run against that database: `node db/migrate.mjs`.

**Connection timeouts from a deployed function.** You are likely using the direct connection string instead of the pooled one. Use the string containing `-pooler`.

**Clearing test signups.** Positions come from `count(*)`, so deleting rows renumbers automatically. `id` is `BIGSERIAL`, not an identity column, so reset it with `ALTER SEQUENCE waitlist_id_seq RESTART WITH 1` (not `ALTER TABLE ... RESTART`, which errors).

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

First-time setup on a new Vercel project:

```bash
cd web
vercel link
vercel env add DATABASE_URL production   # paste the pooled Neon string
node db/migrate.mjs                      # run once against that database
vercel deploy --prod
```

Set `DATABASE_URL` for every environment you intend to use (`production`, `preview`, `development`). Any environment missing it silently falls back to the JSON store, which is per-instance and effectively drops signups on serverless — so a missing production variable looks like the form working while nothing is saved.

## Waitlist API

- `POST /api/waitlist` — `{ email }` or `{ phone }`, optional `{ ref }` (a `FADE-XXXX` referral code). Returns `{ referralCode, position, total, referredBy }`.
- `GET /api/waitlist?code=FADE-XXXX` — returns `{ referralCode, position, referredBy }`.
- `GET /api/waitlist` — returns `{ total }`.

Referral loop: every signup gets a `FADE-XXXX` code; sharing `/?ref=FADE-XXXX` moves friends into line and tracks `referredBy`.
