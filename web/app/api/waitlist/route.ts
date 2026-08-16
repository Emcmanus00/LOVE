import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/waitlist/store";

export const dynamic = "force-dynamic";

function validEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 320;
}
function validPhone(v: string): boolean {
  return /^\+?[0-9\-\s()]{7,20}$/.test(v);
}

export async function POST(req: NextRequest) {
  let body: { email?: string; phone?: string; ref?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const email = body.email ? body.email.trim().toLowerCase() : undefined;
  const phone = body.phone ? body.phone.trim() : undefined;
  const ref = body.ref ? body.ref.trim().toUpperCase() : undefined;

  if (!email && !phone) {
    return NextResponse.json({ error: "Enter your email or phone." }, { status: 400 });
  }
  if (email && !validEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }
  if (phone && !validPhone(phone)) {
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  }

  // honeypot: if a hidden "company" field is filled, silently drop
  // (handled client-side; here we just ignore unknown fields)

  try {
    const signup = await store.add({ email, phone, referredBy: ref });
    const total = await store.count();
    return NextResponse.json({
      referralCode: signup.referralCode,
      position: signup.position,
      total,
      referredBy: signup.referredBy ?? null,
    });
  } catch (e) {
    if ((e as Error).message === "EMAIL_TAKEN") {
      return NextResponse.json({ error: "You're already on the list." }, { status: 409 });
    }
    return NextResponse.json({ error: "Something went wrong. Try again." }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  if (code) {
    const row = await store.get(code.toUpperCase());
    if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({
      referralCode: row.referralCode,
      position: row.position,
      referredBy: row.referredBy ?? null,
    });
  }
  const total = await store.count();
  return NextResponse.json({ total });
}
