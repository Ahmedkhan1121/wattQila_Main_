import { connection, NextResponse } from "next/server";
import { AuthError, requireAdmin } from "@/lib/auth";
import { getInquiries } from "@/lib/storage";

/** Admin-only contact inquiry inbox feed. */
export async function GET() {
  await connection();

  try {
    await requireAdmin();
    const inquiries = await getInquiries();
    return NextResponse.json({ inquiries, count: inquiries.length });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Failed to load inquiries:", error);
    return NextResponse.json(
      { error: "Unable to load inquiries" },
      { status: 500 }
    );
  }
}
