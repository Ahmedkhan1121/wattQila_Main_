import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";
import { requireDatabaseUrl } from "./env.mjs";

const { Pool } = pg;
const pool = new Pool({ connectionString: requireDatabaseUrl(), max: 1, application_name: "wattqila-db-migrate" });
const migrationDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../db/migrations");

try {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())");
    const migrations = (await readdir(migrationDirectory))
      .filter((file) => /^\d{3}_[a-z0-9_]+\.sql$/.test(file))
      .sort();
    for (const file of migrations) {
      const name = file.replace(/\.sql$/, "");
      const existing = await client.query("SELECT name FROM schema_migrations WHERE name = $1", [name]);
      if (existing.rowCount > 0) continue;
      await client.query(await readFile(path.join(migrationDirectory, file), "utf8"));
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [name]);
      console.log(`Applied ${name}`);
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
} finally {
  await pool.end();
}
