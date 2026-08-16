/**
 * Applies db/waitlist.sql to the database in DATABASE_URL.
 * Usage: DATABASE_URL="postgresql://..." node db/migrate.mjs
 */
import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const sqlText = readFileSync(join(here, "waitlist.sql"), "utf8");

// split on statement boundaries, dropping comments and blanks
const statements = sqlText
  .split(";")
  .map((s) =>
    s
      .split("\n")
      .filter((line) => !line.trim().startsWith("--"))
      .join("\n")
      .trim()
  )
  .filter(Boolean);

const sql = neon(url);

for (const stmt of statements) {
  const label = stmt.replace(/\s+/g, " ").slice(0, 70);
  await sql.query(stmt);
  console.log("ok:", label);
}

const cols = await sql.query(
  `SELECT column_name, data_type FROM information_schema.columns
   WHERE table_name = 'waitlist' ORDER BY ordinal_position`
);
console.log("\nwaitlist columns:");
for (const c of cols) console.log(" -", c.column_name, c.data_type);
