import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getSql, isDbConfigured } from "@/lib/db";
import { getSessionTokenFromCookie, hashPassword, hashToken } from "@/lib/auth";

async function isAuthorizedAdmin(req: NextRequest): Promise<boolean> {
  const headerSecret = req.headers.get("x-admin-secret") || "";
  if (process.env.ADMIN_SECRET && headerSecret === process.env.ADMIN_SECRET) {
    return true;
  }
  const token = await getSessionTokenFromCookie();
  if (!token || !isDbConfigured()) return false;
  const sql = getSql()!;
  const rows = await sql`
    SELECT u.role
    FROM device_sessions ds
    JOIN users u ON u.id = ds.user_id
    WHERE ds.token_hash = ${hashToken(token)}
    LIMIT 1
  `;
  return rows.length > 0 && (rows[0] as { role: string }).role === "admin";
}

export async function GET(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ mode: "local-first", users: [], keys: [] });
  }
  if (!(await isAuthorizedAdmin(req))) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }
  const sql = getSql()!;
  const users = await sql`
    SELECT u.id, u.username, u.display_name, u.role, u.max_devices, u.created_at,
           COUNT(ds.id)::int AS active_device_count
    FROM users u
    LEFT JOIN device_sessions ds ON ds.user_id = u.id
    GROUP BY u.id
    ORDER BY u.created_at DESC
    LIMIT 100
  `;
  const keys = await sql`
    SELECT key_code, subject_code, issued_to_note, max_redemptions, redeemed_count, created_at
    FROM license_keys
    ORDER BY created_at DESC
    LIMIT 100
  `;
  return NextResponse.json({ mode: "neon-postgres", users, keys });
}

export async function POST(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL not set. Using local browser simulation for admin actions." },
      { status: 503 }
    );
  }
  if (!(await isAuthorizedAdmin(req))) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const action = String(body?.action || "");
  const sql = getSql()!;

  if (action === "create_user") {
    const username = String(body?.username || "").trim().toLowerCase();
    const displayName = String(body?.displayName || username).trim();
    const password = String(body?.password || "");
    const maxDevices = Math.min(5, Math.max(1, Number(body?.maxDevices || 2)));
    const role = body?.role === "admin" ? "admin" : "student";
    if (!username || password.length < 6) {
      return NextResponse.json({ error: "Username and password (min 6 chars) required." }, { status: 400 });
    }
    const id = crypto.randomUUID();
    const passwordHash = hashPassword(password);
    await sql`
      INSERT INTO users (id, username, display_name, password_hash, role, max_devices)
      VALUES (${id}, ${username}, ${displayName}, ${passwordHash}, ${role}, ${maxDevices})
    `;
    await sql`
      INSERT INTO user_subject_access (user_id, subject_code, unlocked_via)
      VALUES (${id}, 'BAI701', 'free')
      ON CONFLICT DO NOTHING
    `;
    return NextResponse.json({ ok: true, user: { id, username, displayName, role, maxDevices } });
  }

  if (action === "create_key") {
    const subjectCode = String(body?.subjectCode || "ALL-SEM7").trim().toUpperCase();
    const issuedToNote = String(body?.issuedToNote || "").trim();
    const maxRedemptions = Math.max(1, Number(body?.maxRedemptions || 1));
    const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
    const keyCode = `VTU-${subjectCode}-${suffix}`;
    await sql`
      INSERT INTO license_keys (key_code, subject_code, issued_to_note, max_redemptions)
      VALUES (${keyCode}, ${subjectCode}, ${issuedToNote}, ${maxRedemptions})
    `;
    return NextResponse.json({ ok: true, key: { keyCode, subjectCode, issuedToNote, maxRedemptions } });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
