import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const COOKIE_NAME = "embassi_hq_session";

function getAdminCredentials() {
  return {
    email: (process.env.EMBASSI_ADMIN_EMAIL || "admin@embassi.ng").toLowerCase().trim(),
    password: process.env.EMBASSI_ADMIN_PASSWORD || "EmbassiHQ2026!",
    secret: process.env.EMBASSI_SESSION_SECRET || "embassi-hq-local-session-key-change-in-prod",
  };
}

function makeToken(email: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(`hq:${email}`).digest("hex");
}

function isValidSession(req: NextRequest): boolean {
  const { email, secret } = getAdminCredentials();
  const cookie = req.cookies.get(COOKIE_NAME)?.value;
  if (!cookie) return false;
  const expected = makeToken(email, secret);
  try {
    return crypto.timingSafeEqual(Buffer.from(cookie), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  return NextResponse.json({ authenticated: isValidSession(req) });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const inputEmail = (body.email ?? "").toLowerCase().trim();
    const inputPassword = body.password ?? "";
    const creds = getAdminCredentials();

    if (inputEmail !== creds.email || inputPassword !== creds.password) {
      return NextResponse.json(
        { error: "Invalid admin email or password." },
        { status: 401 }
      );
    }

    const token = makeToken(creds.email, creds.secret);
    const res = NextResponse.json({ authenticated: true, email: creds.email });
    res.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set({
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
