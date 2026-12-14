import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getUserById, updateUserProfile } from "@/lib/storage";
import { sanitizeProfileUpdates } from "@/lib/session";
import { readJsonObject } from "@/lib/requestBody";
import { validatePhone } from "@/lib/accountValidation";

function apiError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) return apiError("Authentication required", 401);

  const userId = new URL(request.url).searchParams.get("userId") || session.sub;
  if (userId !== session.sub && session.role !== "admin") {
    return apiError("You are not allowed to view this profile", 403);
  }
  const user = await getUserById(userId);
  if (!user) return apiError("User not found", 404);
  return NextResponse.json({ user });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return apiError("Authentication required", 401);

  const parsed = await readJsonObject(request, 16 * 1024);
  if (!parsed.ok) return apiError(parsed.error, parsed.status);
  const body = parsed.body;
  const id = typeof body.id === "string" ? body.id : "";
  if (!id) return apiError("User ID is required", 400);
  if (id !== session.sub && session.role !== "admin") {
    return apiError("You are not allowed to modify this profile", 403);
  }

  const updates = sanitizeProfileUpdates(body.updates);
  if (updates.phone !== undefined) {
    const phoneError = validatePhone(updates.phone);
    if (phoneError) return apiError(phoneError, 400);
  }
  const updated = await updateUserProfile(id, updates);
  if (!updated) return apiError("User not found", 404);
  return NextResponse.json({ success: true, user: updated });
}
