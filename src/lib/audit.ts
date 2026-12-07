import { mutateJson } from "@/lib/jsonStore";
import { isPostgresConfigured, isProductionRuntime, query as pgQuery } from "@/lib/postgres";

export interface AuditEvent {
  id: string;
  at: string;
  actorId: string;
  actorRole: string;
  action: string;
  target: string;
  detail?: string;
}

const AUDIT_FILE = "audit.json";

/** Appends a server-side audit entry for privileged actions. */
export async function appendAudit(event: Omit<AuditEvent, "id" | "at">): Promise<void> {
  if (isPostgresConfigured()) {
    await pgQuery(
      `INSERT INTO audit_events (id,occurred_at,actor_id,actor_role,action,target,detail)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [`aud_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`, new Date(), event.actorId, event.actorRole, event.action, event.target, event.detail || null]
    );
    return;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  await mutateJson<AuditEvent[]>(AUDIT_FILE, [], (current) => [
    {
      ...event,
      id: `aud_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      at: new Date().toISOString(),
    },
    ...current,
  ].slice(0, 500));
}

export async function getAuditEvents(): Promise<AuditEvent[]> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{
      id: string; occurred_at: Date; actor_id: string; actor_role: string;
      action: string; target: string; detail: string | null;
    }>("SELECT id,occurred_at,actor_id,actor_role,action,target,detail FROM audit_events ORDER BY occurred_at DESC LIMIT 500");
    return result.rows.map((row) => ({
      id: row.id, at: row.occurred_at.toISOString(), actorId: row.actor_id,
      actorRole: row.actor_role, action: row.action, target: row.target, detail: row.detail || undefined,
    }));
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  const { readJson } = await import("@/lib/jsonStore");
  return readJson<AuditEvent[]>(AUDIT_FILE, []);
}
