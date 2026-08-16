import { neon } from "@neondatabase/serverless";
import { promises as fs } from "fs";
import path from "path";

export type Signup = {
  id: string;
  email?: string;
  phone?: string;
  referralCode: string;
  referredBy?: string;
  position: number;
  createdAt: string;
};

export type NewSignup = {
  email?: string;
  phone?: string;
  referredBy?: string;
};

const DB_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;

function code(): string {
  // 6-char base36, ambiguous chars removed
  const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += alphabet[Math.floor(Math.random() * alphabet.length)];
  return "FADE-" + s.toUpperCase();
}

/* ---------- Neon (Vercel Postgres) ---------- */
type Sql = ReturnType<typeof neon>;

function sqlClient(): Sql | null {
  if (!DB_URL) return null;
  return neon(DB_URL);
}

async function ensureTable(sql: Sql) {
  await sql`CREATE TABLE IF NOT EXISTS waitlist (
    id BIGSERIAL PRIMARY KEY,
    email TEXT UNIQUE,
    phone TEXT UNIQUE,
    referral_code TEXT UNIQUE NOT NULL,
    referred_by TEXT,
    position INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
}

async function neonAdd(input: NewSignup): Promise<Signup> {
  const sql = sqlClient()!;
  await ensureTable(sql);
  // resolve referred_by code -> referral_code of referrer (store the code itself)
  for (let attempt = 0; attempt < 5; attempt++) {
    const ref = code();
    const pos = ((await sql`SELECT count(*)::int AS n FROM waitlist`) as any[])[0]?.n ?? 0;
    try {
      const rows = await sql`
        INSERT INTO waitlist (email, phone, referral_code, referred_by, position)
        VALUES (${input.email ?? null}, ${input.phone ?? null}, ${ref}, ${input.referredBy ?? null}, ${pos + 1})
        RETURNING id::text AS id, email, phone, referral_code AS "referralCode", referred_by AS "referredBy", position, to_char(created_at, 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS "createdAt"
      `;
      return (rows as any[])[0] as Signup;
    } catch (e: unknown) {
      const msg = (e as Error).message ?? "";
      if (msg.includes("referral_code")) continue; // retry new code
      if (msg.includes("email") || msg.includes("phone")) throw new Error("EMAIL_TAKEN");
      throw e;
    }
  }
  throw new Error("Could not generate a unique referral code");
}

async function neonGet(referralCode: string): Promise<Signup | null> {
  const sql = sqlClient()!;
  const rows = await sql`
    SELECT id::text AS id, email, phone, referral_code AS "referralCode",
           referred_by AS "referredBy", position,
           to_char(created_at, 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS "createdAt"
    FROM waitlist WHERE referral_code = ${referralCode} LIMIT 1
  `;
  return ((rows as any[])[0] as Signup) ?? null;
}

async function neonCount(): Promise<number> {
  const sql = sqlClient()!;
  const r = ((await sql`SELECT count(*)::int AS n FROM waitlist`) as any[])[0];
  return r?.n ?? 0;
}

/* ---------- Local JSON fallback (dev, zero setup) ---------- */
const LOCAL_FILE = path.join(process.cwd(), ".waitlist.json");

async function readLocal(): Promise<Signup[]> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8")) as Signup[];
  } catch {
    return [];
  }
}
async function writeLocal(rows: Signup[]) {
  await fs.writeFile(LOCAL_FILE, JSON.stringify(rows, null, 2));
}

async function localAdd(input: NewSignup): Promise<Signup> {
  const rows = await readLocal();
  const dup = rows.some(
    (r) =>
      (input.email && r.email?.toLowerCase() === input.email.toLowerCase()) ||
      (input.phone && r.phone === input.phone)
  );
  if (dup) {
    throw new Error("EMAIL_TAKEN");
  }
  const signup: Signup = {
    id: String(rows.length + 1),
    email: input.email,
    phone: input.phone,
    referralCode: code(),
    referredBy: input.referredBy,
    position: rows.length + 1,
    createdAt: new Date().toISOString(),
  };
  rows.push(signup);
  await writeLocal(rows);
  return signup;
}

async function localGet(referralCode: string): Promise<Signup | null> {
  const rows = await readLocal();
  return rows.find((r) => r.referralCode === referralCode) ?? null;
}

async function localCount(): Promise<number> {
  return (await readLocal()).length;
}

/* ---------- Public API ---------- */
export const store = DB_URL
  ? { add: neonAdd, get: neonGet, count: neonCount }
  : { add: localAdd, get: localGet, count: localCount };

export const isProd = Boolean(DB_URL);
