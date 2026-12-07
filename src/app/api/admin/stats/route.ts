import { connection, NextResponse } from "next/server";
import { AuthError, requireAdmin } from "@/lib/auth";
import { getAdminAnalytics } from "@/lib/storage";

export async function GET() {
  // This route has no Request parameter, so without an explicit boundary the
  // Cache Components build tries to prerender it and `cookies()` rejects.
  await connection();

  try {
    await requireAdmin();
    const stats = await getAdminAnalytics();
    return NextResponse.json({ stats });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Failed to compute admin analytics:", error);
    return NextResponse.json(
      { error: "Failed to compute admin analytics" },
      { status: 500 }
    );
  }
}
