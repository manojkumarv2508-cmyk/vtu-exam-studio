import { NextResponse } from "next/server";
import { getSql, isDbConfigured } from "@/lib/db";
import { SESSION_COOKIE_NAME, getSessionTokenFromCookie, hashToken } from "@/lib/auth";

export async function POST() {
  const token = await getSessionTokenFromCookie();
  if (token && isDbConfigured()) {
    const sql = getSql()!;
    const tokenHash = hashToken(token);
    await sql`DELETE FROM device_sessions WHERE token_hash = ${tokenHash}`;
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE_NAME);
  return res;
}
