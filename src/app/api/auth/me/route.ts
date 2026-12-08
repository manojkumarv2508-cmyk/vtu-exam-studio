import { NextRequest, NextResponse } from "next/server";
import { getSql, isDbConfigured } from "@/lib/db";
import { getSessionTokenFromCookie, hashToken } from "@/lib/auth";

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({ authenticated: false, mode: "local-first" });
  }

  const token = await getSessionTokenFromCookie();
  if (!token) {
    return NextResponse.json({ authenticated: false, mode: "neon-postgres" });
  }

  const sql = getSql()!;
  const tokenHash = hashToken(token);
  const rows = await sql`
    SELECT ds.id AS session_id, u.id AS user_id, u.username, u.display_name, u.role, u.max_devices
    FROM device_sessions ds
    JOIN users u ON u.id = ds.user_id
    WHERE ds.token_hash = ${tokenHash}
    LIMIT 1
  `;

  if (rows.length === 0) {
    return NextResponse.json({ authenticated: false, mode: "neon-postgres" });
  }

  const current = rows[0] as {
    session_id: string;
    user_id: string;
    username: string;
    display_name: string;
    role: string;
    max_devices: number;
  };

  await sql`UPDATE device_sessions SET last_active_at = NOW() WHERE id = ${current.session_id}`;

  const devices = await sql`
    SELECT id, device_label, last_active_at, created_at
    FROM device_sessions
    WHERE user_id = ${current.user_id}
    ORDER BY last_active_at DESC
  `;

  const accessRows = await sql`
    SELECT subject_code, unlocked_via, unlocked_at
    FROM user_subject_access
    WHERE user_id = ${current.user_id}
  `;

  return NextResponse.json({
    authenticated: true,
    mode: "neon-postgres",
    currentSessionId: current.session_id,
    user: {
      id: current.user_id,
      username: current.username,
      displayName: current.display_name,
      role: current.role,
      maxDevices: current.max_devices,
    },
    devices,
    unlockedSubjects: accessRows,
  });
}

export async function DELETE(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Not connected to Neon Postgres" }, { status: 503 });
  }
  const token = await getSessionTokenFromCookie();
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const targetSessionId = String(body?.sessionId || "");
  if (!targetSessionId) {
    return NextResponse.json({ error: "sessionId required" }, { status: 400 });
  }

  const sql = getSql()!;
  const tokenHash = hashToken(token);
  const ownerRows = await sql`
    SELECT user_id FROM device_sessions WHERE token_hash = ${tokenHash} LIMIT 1
  `;
  if (ownerRows.length === 0) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const userId = (ownerRows[0] as { user_id: string }).user_id;
  await sql`
    DELETE FROM device_sessions
    WHERE id = ${targetSessionId} AND user_id = ${userId}
  `;
  return NextResponse.json({ ok: true });
}
