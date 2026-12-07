import { createHash } from "node:crypto";
import { isPostgresConfigured, isProductionRuntime, query as pgQuery } from "@/lib/postgres";

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

/**
 * Small process-local guard for single-instance deployments. Use an edge/shared
 * rate limiter for serverless or multi-instance deployments; trust proxy headers
 * only when the ingress overwrites them.
 */
export function rateLimit(key: string, limit: number, windowMs: number): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  let bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
    buckets.set(key, bucket);
  }

  bucket.count += 1;
  if (buckets.size > 10_000) {
    for (const [bucketKey, value] of buckets) {
      if (value.resetAt <= now) buckets.delete(bucketKey);
    }
  }

  return {
    allowed: bucket.count <= limit,
    retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
  };
}

export function clientAddress(headers: Headers): string {
  // Production ingress must overwrite these headers; never expose the app
  // directly to untrusted traffic when relying on IP-based throttling.
  return headers.get("x-real-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
}

/**
 * Shared, atomic limits for serverless/multi-instance production. IP addresses
 * are one-way hashed and expired rows are pruned opportunistically.
 */
export async function enforceRateLimit(
  namespace: string,
  headers: Headers,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  if (!isPostgresConfigured()) {
    if (isProductionRuntime()) throw new Error("DATABASE_URL is required for production rate limiting.");
    return rateLimit(`${namespace}:${clientAddress(headers)}`, limit, windowMs);
  }

  const keyHash = createHash("sha256")
    .update(`${namespace}:${clientAddress(headers)}`)
    .digest("hex");
  const result = await pgQuery<{ request_count: number; retry_after_seconds: number }>(
    `INSERT INTO rate_limit_buckets (key_hash,request_count,reset_at)
     VALUES ($1,1,now()+($2 * interval '1 millisecond'))
     ON CONFLICT (key_hash) DO UPDATE SET
       request_count=CASE WHEN rate_limit_buckets.reset_at <= now() THEN 1 ELSE rate_limit_buckets.request_count+1 END,
       reset_at=CASE WHEN rate_limit_buckets.reset_at <= now() THEN now()+($2 * interval '1 millisecond') ELSE rate_limit_buckets.reset_at END
     RETURNING request_count,GREATEST(1,CEIL(EXTRACT(EPOCH FROM (reset_at-now()))))::int AS retry_after_seconds`,
    [keyHash, windowMs]
  );
  if (Math.random() < 0.02) {
    void pgQuery("DELETE FROM rate_limit_buckets WHERE reset_at < now() - interval '1 day'").catch(() => undefined);
  }
  const row = result.rows[0];
  return {
    allowed: row.request_count <= limit,
    retryAfterSeconds: row.retry_after_seconds,
  };
}
