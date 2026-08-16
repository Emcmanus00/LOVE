-- Neon / Vercel Postgres (Neon) — waitlist table
-- Run once in the Neon SQL editor (https://neon.tech) or via the Vercel Neon integration.
-- Accepts email OR phone (at least one). NULLs are allowed in UNIQUE columns in Postgres.
CREATE TABLE IF NOT EXISTS waitlist (
  id BIGSERIAL PRIMARY KEY,
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  referral_code TEXT UNIQUE NOT NULL,
  referred_by TEXT,
  position INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS waitlist_referral_code_idx ON waitlist (referral_code);
