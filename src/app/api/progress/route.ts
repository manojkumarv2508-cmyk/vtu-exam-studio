import { NextRequest, NextResponse } from "next/server";
import { getSql, isDbConfigured } from "@/lib/db";
import { getSessionTokenFromCookie, hashToken } from "@/lib/auth";

async function resolveUserId(): Promise<string | null> {
  if (!isDbConfigured()) return null;
  const token = await getSessionTokenFromCookie();
  if (!token) return null;
  const sql = getSql()!;
  const rows = await sql`
    SELECT user_id FROM device_sessions WHERE token_hash = ${hashToken(token)} LIMIT 1
  `;
  return rows.length > 0 ? (rows[0] as { user_id: string }).user_id : null;
}

export async function GET(req: NextRequest) {
  const userId = await resolveUserId();
  if (!userId) {
    return NextResponse.json({ mode: "local-first", questionProgress: [], checklistProgress: [] });
  }
  const subjectCode = req.nextUrl.searchParams.get("subjectCode") || "BAI701";
  const sql = getSql()!;
  const questionProgress = await sql`
    SELECT question_id, status, confidence, bookmarked, notes, last_studied_at, next_revision_at
    FROM user_question_progress
    WHERE user_id = ${userId} AND subject_code = ${subjectCode}
  `;
  const checklistProgress = await sql`
    SELECT plan_id, item_id, completed
    FROM user_checklist_progress
    WHERE user_id = ${userId} AND subject_code = ${subjectCode}
  `;
  return NextResponse.json({ mode: "neon-postgres", questionProgress, checklistProgress });
}

export async function POST(req: NextRequest) {
  const userId = await resolveUserId();
  if (!userId) {
    return NextResponse.json({ ok: true, mode: "local-first" });
  }
  const body = await req.json().catch(() => null);
  const sql = getSql()!;

  if (body?.type === "question") {
    const subjectCode = String(body.subjectCode || "BAI701");
    const questionId = String(body.questionId || "");
    const status = String(body.status || "not-started");
    const confidence = Math.min(5, Math.max(0, Number(body.confidence || 0)));
    const bookmarked = Boolean(body.bookmarked);
    const notes = String(body.notes || "");
    const lastStudiedAt = body.lastStudiedAt || null;
    const nextRevisionAt = body.nextRevisionAt || null;

    await sql`
      INSERT INTO user_question_progress
        (user_id, subject_code, question_id, status, confidence, bookmarked, notes, last_studied_at, next_revision_at, updated_at)
      VALUES
        (${userId}, ${subjectCode}, ${questionId}, ${status}, ${confidence}, ${bookmarked}, ${notes}, ${lastStudiedAt}, ${nextRevisionAt}, NOW())
      ON CONFLICT (user_id, subject_code, question_id) DO UPDATE SET
        status = EXCLUDED.status,
        confidence = EXCLUDED.confidence,
        bookmarked = EXCLUDED.bookmarked,
        notes = EXCLUDED.notes,
        last_studied_at = EXCLUDED.last_studied_at,
        next_revision_at = EXCLUDED.next_revision_at,
        updated_at = NOW()
    `;
    return NextResponse.json({ ok: true });
  }

  if (body?.type === "checklist") {
    const subjectCode = String(body.subjectCode || "BAI701");
    const planId = String(body.planId || "5h");
    const itemId = String(body.itemId || "");
    const completed = Boolean(body.completed);
    await sql`
      INSERT INTO user_checklist_progress (user_id, subject_code, plan_id, item_id, completed, updated_at)
      VALUES (${userId}, ${subjectCode}, ${planId}, ${itemId}, ${completed}, NOW())
      ON CONFLICT (user_id, subject_code, plan_id, item_id) DO UPDATE SET
        completed = EXCLUDED.completed,
        updated_at = NOW()
    `;
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unsupported payload" }, { status: 400 });
}
