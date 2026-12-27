import { connection, NextResponse } from "next/server";
import { AuthError, requireAdmin } from "@/lib/auth";
import { appendAudit } from "@/lib/audit";
import { createCustomerReview, listCustomerReviews } from "@/lib/editorial";
import { parseReviewInput } from "@/lib/editorialValidation";
import { readJsonObject } from "@/lib/requestBody";
export async function GET() { await connection(); try { await requireAdmin(); const reviews = await listCustomerReviews(); return NextResponse.json({ reviews }); } catch (error) { if (error instanceof AuthError) return NextResponse.json({ error: error.message }, { status: error.status }); console.error("Admin reviews list failed:", error); return NextResponse.json({ error: "Unable to load reviews" }, { status: 500 }); } }
export async function POST(request: Request) { await connection(); try { const admin = await requireAdmin(); const review = await createCustomerReview(parseReviewInput(await readJsonObject(request, 16 * 1024))); await appendAudit({ actorId: admin.sub, actorRole: admin.role, action: "REVIEW_CREATE", target: review.id, detail: review.title }); return NextResponse.json({ review }, { status: 201 }); } catch (error) { if (error instanceof AuthError) return NextResponse.json({ error: error.message }, { status: error.status }); if (error instanceof Error && /required|valid|Rating/i.test(error.message)) return NextResponse.json({ error: error.message }, { status: 400 }); console.error("Admin review create failed:", error); return NextResponse.json({ error: "Unable to create review" }, { status: 500 }); } }
