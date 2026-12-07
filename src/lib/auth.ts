import { auth } from "@/auth";
import type { User } from "@/types";
import { getUserById } from "@/lib/storage";

/** Server-side session helpers for Route Handlers and Server Components. */

export type AppSession = Pick<User, "role"> & { sub: string };

export async function getSession(): Promise<AppSession | null> {
  const session = await auth();
  const user = session?.user;
  if (!user?.id) return null;
  // Re-check the persisted role so a revoked/changed account cannot retain
  // admin access for the full lifetime of an otherwise valid JWT.
  const currentUser = await getUserById(user.id);
  if (!currentUser) return null;
  return { sub: currentUser.id, role: currentUser.role };
}

export async function requireSession(): Promise<AppSession> {
  const session = await getSession();
  if (!session) throw new AuthError("Authentication required", 401);
  return session;
}

export async function requireAdmin(): Promise<AppSession> {
  const session = await requireSession();
  if (session.role !== "admin") {
    throw new AuthError("Administrator access required", 403);
  }
  return session;
}

export class AuthError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
  }
}
