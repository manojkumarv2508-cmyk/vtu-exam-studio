import { NextRequest, NextResponse } from "next/server";
import { getSql, isDbConfigured } from "@/lib/db";
import { getSessionTokenFromCookie, hashToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "Neon Postgres not configured — use local demo key redemption." },
      { status: 503 }
    );
  }

  const token = await getSessionTokenFromCookie();
  if (!token) {
    return NextResponse.json({ error: "Sign in first to redeem a license key." }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const keyCode = String(body?.keyCode || "").trim().toUpperCase();
  if (!keyCode) {
    return NextResponse.json({ error: "License key is required." }, { status: 400 });
  }

  const sql = getSql()!;
  const tokenHash = hashToken(token);
  const sessionRows = await sql`
    SELECT user_id FROM device_sessions WHERE token_hash = ${tokenHash} LIMIT 1
  `;
  if (sessionRows.length === 0) {
    return NextResponse.json({ error: "Session expired." }, { status: 401 });
  }
  const userId = (sessionRows[0] as { user_id: string }).user_id;

  const keyRows = await sql`
    SELECT key_code, subject_code, max_redemptions, redeemed_count
    FROM license_keys
    WHERE key_code = ${keyCode}
    LIMIT 1
  `;
  if (keyRows.length === 0) {
    return NextResponse.json({ error: "Invalid license key." }, { status: 404 });
  }

  const keyRow = keyRows[0] as {
    key_code: string;
    subject_code: string;
    max_redemptions: number;
    redeemed_count: number;
  };

  if (keyRow.redeemed_count >= keyRow.max_redemptions) {
    return NextResponse.json({ error: "License key has reached its redemption limit." }, { status: 409 });
  }

  await sql`
    UPDATE license_keys
    SET redeemed_count = redeemed_count + 1
    WHERE key_code = ${keyRow.key_code}
  `;

  await sql`
    INSERT INTO user_subject_access (user_id, subject_code, unlocked_via)
    VALUES (${userId}, ${keyRow.subject_code}, ${"key:" + keyRow.key_code})
    ON CONFLICT (user_id, subject_code) DO UPDATE
    SET unlocked_via = EXCLUDED.unlocked_via
  `;

  return NextResponse.json({
    ok: true,
    subjectCode: keyRow.subject_code,
    message: `Unlocked ${keyRow.subject_code}!`,
  });
}
