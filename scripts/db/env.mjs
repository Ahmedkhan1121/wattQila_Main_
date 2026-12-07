import { existsSync, readFileSync } from "node:fs";

// Node's built-in env-file loader is not available on every supported Node 20
// minor version. Keep these maintenance commands dependency-free instead.
const initialEnvironmentKeys = new Set(Object.keys(process.env));
for (const file of [".env", ".env.local"]) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separator = trimmed.indexOf("=");
    if (separator < 1) continue;
    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!initialEnvironmentKeys.has(key)) process.env[key] = value;
  }
}

export function requireDatabaseUrl() {
  if (!process.env.DATABASE_URL) {
    throw new Error("Set DATABASE_URL in .env.local before running database commands.");
  }
  return process.env.DATABASE_URL;
}
