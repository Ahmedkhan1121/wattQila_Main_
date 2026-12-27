import { connection, NextResponse } from "next/server";
import { AuthError, requireAdmin } from "@/lib/auth";
import { appendAudit } from "@/lib/audit";
import { createBlogPost, listBlogPosts } from "@/lib/editorial";
import { parseBlogInput } from "@/lib/editorialValidation";
import { readJsonObject } from "@/lib/requestBody";
import { isUniqueViolation } from "@/lib/postgres";

export async function GET() {
  await connection();
  try { await requireAdmin(); const posts = await listBlogPosts(); return NextResponse.json({ posts }); }
  catch (error) { if (error instanceof AuthError) return NextResponse.json({ error: error.message }, { status: error.status }); console.error("Admin blog list failed:", error); return NextResponse.json({ error: "Unable to load articles" }, { status: 500 }); }
}

export async function POST(request: Request) {
  await connection();
  try {
    const admin = await requireAdmin();
    const input = parseBlogInput(await readJsonObject(request, 64 * 1024));
    const post = await createBlogPost(input);
    await appendAudit({ actorId: admin.sub, actorRole: admin.role, action: "BLOG_CREATE", target: post.id, detail: post.title });
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    if (error instanceof AuthError) return NextResponse.json({ error: error.message }, { status: error.status });
    if (isUniqueViolation(error)) return NextResponse.json({ error: "That article slug is already in use." }, { status: 409 });
    if (error instanceof Error && /required|image|valid/i.test(error.message)) return NextResponse.json({ error: error.message }, { status: 400 });
    console.error("Admin blog create failed:", error); return NextResponse.json({ error: "Unable to create article" }, { status: 500 });
  }
}
