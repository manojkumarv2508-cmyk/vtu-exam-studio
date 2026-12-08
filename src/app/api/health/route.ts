import { NextResponse } from "next/server";
import { getSql, isDbConfigured } from "@/lib/db";

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({
      ok: true,
      mode: "local-first",
      message: "Running in local-first browser mode. Set DATABASE_URL in .env.local / Vercel to enable Neon Postgres sync.",
    });
  }

  try {
    const sql = getSql()!;
    await sql`SELECT 1 AS ping`;
    return NextResponse.json({
      ok: true,
      mode: "neon-postgres",
      message: "Connected to Lakebase Postgres via Neon.",
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        mode: "error",
        message: err instanceof Error ? err.message : "Database ping failed",
      },
      { status: 500 }
    );
  }
}
