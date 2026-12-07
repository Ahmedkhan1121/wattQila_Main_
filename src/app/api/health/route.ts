import { connection, NextResponse } from "next/server";
import { query } from "@/lib/postgres";

/** Minimal platform health check; never returns connection details or errors. */
export async function GET() {
  await connection();
  try {
    await query("SELECT 1");
    return NextResponse.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ status: "unavailable" }, {
      status: 503,
      headers: { "Cache-Control": "no-store", "Retry-After": "30" },
    });
  }
}
