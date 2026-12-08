import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getSql, isDbConfigured } from "@/lib/db";
import {
  SESSION_COOKIE_NAME,
  generateSessionToken,
  hashToken,
  parseDeviceLabel,
  verifyPassword,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured. Use Local-First Demo mode or connect Neon Postgres." },
      { status: 503 }
    );
  }

  const body = await req.json().catch(() => null);
  const username = String(body?.username || "").trim().toLowerCase();
  const password = String(body?.password || "");
  const forceReplaceOldest = Boolean(body?.forceReplaceOldest);

  if (!username || !password) {
    return NextResponse.json({ error: "Username and password are required." }, { status: 400 });
  }

  const sql = getSql()!;
  const users = await sql`
    SELECT id, username, display_name, password_hash, role, max_devices
    FROM users
    WHERE LOWER(username) = ${username}
    LIMIT 1
  `;

  if (users.length === 0) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const user = users[0] as {
    id: string;
    username: string;
    display_name: string;
    password_hash: string;
    role: string;
    max_devices: number;
  };

  if (!verifyPassword(password, user.password_hash)) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  // Enforce max-2-device anti-account-sharing rule
  const activeSessions = (await sql`
    SELECT id, device_label, last_active_at, created_at
    FROM device_sessions
    WHERE user_id = ${user.id}
    ORDER BY last_active_at ASC
  `) as Array<{ id: string; device_label: string; last_active_at: string; created_at: string }>;

  if (activeSessions.length >= user.max_devices) {
    if (!forceReplaceOldest) {
      return NextResponse.json(
        {
          error: `Device limit reached (${activeSessions.length}/${user.max_devices} active devices). Revoke an existing device or replace the oldest session.`,
          code: "DEVICE_LIMIT_REACHED",
          maxDevices: user.max_devices,
          activeDevices: activeSessions,
        },
        { status: 409 }
      );
    }
    const evictCount = activeSessions.length - user.max_devices + 1;
    const toEvict = activeSessions.slice(0, evictCount).map((s) => s.id);
    for (const sid of toEvict) {
      await sql`DELETE FROM device_sessions WHERE id = ${sid}`;
    }
  }

  const rawToken = generateSessionToken();
  const tokenHash = hashToken(rawToken);
  const userAgent = req.headers.get("user-agent") || "";
  const deviceLabel = String(body?.deviceLabel || "").trim() || parseDeviceLabel(userAgent);
  const sessionId = crypto.randomUUID();

  await sql`
    INSERT INTO device_sessions (id, user_id, token_hash, device_label, user_agent)
    VALUES (${sessionId}, ${user.id}, ${tokenHash}, ${deviceLabel}, ${userAgent.slice(0, 300)})
  `;

  // Ensure BAI701 free access exists for the user
  await sql`
    INSERT INTO user_subject_access (user_id, subject_code, unlocked_via)
    VALUES (${user.id}, 'BAI701', 'free')
    ON CONFLICT (user_id, subject_code) DO NOTHING
  `;

  const res = NextResponse.json({
    ok: true,
    user: {
      id: user.id,
      username: user.username,
      displayName: user.display_name,
      role: user.role,
      maxDevices: user.max_devices,
    },
    currentSessionId: sessionId,
  });

  res.cookies.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}
