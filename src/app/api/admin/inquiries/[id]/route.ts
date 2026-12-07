import { NextResponse } from "next/server";
import { AuthError, requireAdmin } from "@/lib/auth";
import { appendAudit } from "@/lib/audit";
import {
  deleteInquiry,
  getInquiryById,
  updateInquiry,
} from "@/lib/storage";
import { InquiryStatus } from "@/types";
import { readJsonObject } from "@/lib/requestBody";

type Context = { params: Promise<{ id: string }> };

const STATUSES: InquiryStatus[] = ["New", "In Progress", "Resolved"];

export async function PATCH(request: Request, { params }: Context) {
  try {
    const session = await requireAdmin();
    const { id } = await params;
    const parsed = await readJsonObject(request, 8 * 1024);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
    const data = parsed.body;
    const updates: { status?: InquiryStatus; adminNotes?: string } = {};

    if ("status" in data) {
      if (
        typeof data.status !== "string" ||
        !STATUSES.includes(data.status as InquiryStatus)
      ) {
        return NextResponse.json(
          { error: "Status must be New, In Progress, or Resolved" },
          { status: 400 }
        );
      }
      updates.status = data.status as InquiryStatus;
    }

    if ("adminNotes" in data) {
      if (typeof data.adminNotes !== "string") {
        return NextResponse.json(
          { error: "Admin notes must be text" },
          { status: 400 }
        );
      }
      updates.adminNotes = data.adminNotes.trim().slice(0, 2000);
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: "Provide a status or admin note to update" },
        { status: 400 }
      );
    }

    const inquiry = await updateInquiry(id, updates);
    if (!inquiry) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }

    await appendAudit({
      actorId: session.sub,
      actorRole: session.role,
      action: "INQUIRY_UPDATE",
      target: id,
      detail: `${inquiry.name} • ${inquiry.status}`,
    });

    return NextResponse.json({ success: true, inquiry });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Failed to update inquiry:", error);
    return NextResponse.json(
      { error: "Unable to update inquiry" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  try {
    const session = await requireAdmin();
    const { id } = await params;
    const existing = await getInquiryById(id);
    if (!existing) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }

    const removed = await deleteInquiry(id);
    if (!removed) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }

    await appendAudit({
      actorId: session.sub,
      actorRole: session.role,
      action: "INQUIRY_DELETE",
      target: id,
      detail: `${existing.name} • ${existing.email}`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Failed to delete inquiry:", error);
    return NextResponse.json(
      { error: "Unable to delete inquiry" },
      { status: 500 }
    );
  }
}
