import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";
import pg from "pg";
import { requireDatabaseUrl } from "./env.mjs";

const { Pool } = pg;
const scrypt = promisify(scryptCallback);
const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.SEED_ADMIN_PASSWORD;
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Set a valid SEED_ADMIN_EMAIL in .env.local.");
if (!password || password.length < 16 || password.length > 256) throw new Error("Set a unique SEED_ADMIN_PASSWORD (16–256 characters) in .env.local.");

const salt = randomBytes(16).toString("hex");
const hash = (await scrypt(password, salt, 64)).toString("hex");
const id = `usr_admin_${randomBytes(8).toString("hex")}`;
const user = { id, name: "WattQila Admin", email, phone: "", role: "admin", createdAt: new Date().toISOString() };
const pool = new Pool({ connectionString: requireDatabaseUrl(), max: 1, application_name: "wattqila-admin-bootstrap" });

try {
  const result = await pool.query(
    `INSERT INTO users (id,email,email_normalized,name,phone,role,password_hash,created_at,data)
     VALUES ($1,$2,$3,$4,$5,'admin',$6,$7,$8::jsonb) ON CONFLICT DO NOTHING RETURNING id`,
    [id, email, email, user.name, user.phone, `scrypt:${salt}:${hash}`, user.createdAt, JSON.stringify(user)]
  );
  if (!result.rowCount) throw new Error("No admin was added. The email may already belong to an account; no existing account was modified.");
  console.log(`Created the initial admin account for ${email}. The password was not printed.`);
} finally {
  await pool.end();
}
