import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { requireDatabaseUrl } from "./env.mjs";

const { Pool } = pg;
const pool = new Pool({ connectionString: requireDatabaseUrl(), max: 1, application_name: "wattqila-json-import" });
const read = (file) => existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];
const email = (value) => String(value || "").trim().toLowerCase();
const digits = (value) => String(value || "").replace(/\D/g, "");

try {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    for (const record of read("data/users.json")) {
      const user = record.user;
      await client.query(
        `INSERT INTO users (id,email,email_normalized,name,phone,role,password_hash,created_at,data)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)
         ON CONFLICT (id) DO UPDATE SET email=EXCLUDED.email,email_normalized=EXCLUDED.email_normalized,
         name=EXCLUDED.name,phone=EXCLUDED.phone,role=EXCLUDED.role,password_hash=EXCLUDED.password_hash,
         created_at=EXCLUDED.created_at,data=EXCLUDED.data`,
        [user.id, user.email, email(user.email), user.name, user.phone || "", user.role, record.password || null, user.createdAt, JSON.stringify(user)]
      );
    }
    for (const product of read("data/products.json")) {
      await client.query(
        `INSERT INTO products (id,slug,product_name,status,price,updated_at,data)
         VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb)
         ON CONFLICT (id) DO UPDATE SET slug=EXCLUDED.slug,product_name=EXCLUDED.product_name,
         status=EXCLUDED.status,price=EXCLUDED.price,updated_at=EXCLUDED.updated_at,data=EXCLUDED.data`,
        [product.id, product.slug, product.productName || product.name, product.status || "Published", Number(product.price) || 0, product.updatedAt || new Date(0).toISOString(), JSON.stringify(product)]
      );
      const images = Array.isArray(product.images) && product.images.length
        ? product.images
        : (product.image ? [product.image] : []);
      await client.query("DELETE FROM product_images WHERE product_id = $1", [product.id]);
      for (const [index, imageUrl] of images.slice(0, 9).entries()) {
        if (typeof imageUrl !== "string" || !imageUrl.trim()) continue;
        await client.query(
          `INSERT INTO product_images (product_id, image_order, image_url, caption, public_id)
           VALUES ($1,$2,$3,$4,NULLIF($5,''))`,
          [product.id, index, imageUrl, product.imageCaptions?.[index] || "", product.imagePublicIds?.[index] || ""]
        );
      }
    }
    for (const order of read("data/orders.json")) {
      await client.query(
        `INSERT INTO orders (id,user_id,status,created_at,total,shipping_email_normalized,shipping_phone_digits,data)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb)
         ON CONFLICT (id) DO UPDATE SET user_id=EXCLUDED.user_id,status=EXCLUDED.status,
         created_at=EXCLUDED.created_at,total=EXCLUDED.total,shipping_email_normalized=EXCLUDED.shipping_email_normalized,
         shipping_phone_digits=EXCLUDED.shipping_phone_digits,data=EXCLUDED.data`,
        [order.id, order.userId || null, order.status, order.createdAt, Number(order.total) || 0, email(order.shipping?.email), digits(order.shipping?.phone), JSON.stringify({ ...order, whatsapp: order.whatsapp || "" })]
      );
    }
    for (const inquiry of read("data/inquiries.json")) {
      await client.query(
        `INSERT INTO inquiries (id,email_normalized,status,created_at,data)
         VALUES ($1,$2,$3,$4,$5::jsonb)
         ON CONFLICT (id) DO UPDATE SET email_normalized=EXCLUDED.email_normalized,status=EXCLUDED.status,
         created_at=EXCLUDED.created_at,data=EXCLUDED.data`,
        [inquiry.id, email(inquiry.email), inquiry.status || "New", inquiry.createdAt || new Date().toISOString(), JSON.stringify(inquiry)]
      );
    }
    for (const event of read("data/audit.json")) {
      await client.query(
        `INSERT INTO audit_events (id,occurred_at,actor_id,actor_role,action,target,detail)
         VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (id) DO NOTHING`,
        [event.id, event.at, event.actorId, event.actorRole, event.action, event.target, event.detail || null]
      );
    }
    await client.query("COMMIT");
    console.log("Imported JSON records into PostgreSQL. Source JSON files were left untouched.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
} finally {
  await pool.end();
}
