import fs from "fs";
import path from "path";
import { createHash, randomBytes, randomInt } from "crypto";
import {
  Order,
  User,
  AdminAnalytics,
  Inquiry,
  InquiryStatus,
  WorkflowOrderStatus,
} from "@/types";
import { expansionCapacity } from "@/data/products";
import { hashPassword } from "@/lib/session";
import { getProductRecords } from "@/lib/catalog";
import { inTransaction, isPostgresConfigured, isUniqueViolation, query as pgQuery } from "@/lib/postgres";
import { isAllowedOrderTransition, normalizeOrderStatus, workflowStatus } from "@/lib/orderWorkflow";

/** Repository layer: PostgreSQL when DATABASE_URL is set, JSON for local development only. */

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

interface StoredUserRecord {
  user: User;
  password: string; // scrypt hash: scrypt:<salt>:<hash>
}

function ensureDirectory() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function atomicWrite(file: string, contents: string) {
  ensureDirectory();
  // A unique temp file prevents two overlapping writes from clobbering each
  // other's staging file.
  const tmp = `${file}.${process.pid}.${randomBytes(6).toString("hex")}.tmp`;
  fs.writeFileSync(tmp, contents, "utf8");
  try {
    fs.renameSync(tmp, file);
  } catch {
    // Windows cannot rename over an existing file. Remove the destination
    // first so a partial copy is never observed as a valid data file.
    try {
      fs.unlinkSync(file);
    } catch {
      // File may not exist yet — that is fine.
    }
    try {
      fs.renameSync(tmp, file);
    } catch {
      fs.copyFileSync(tmp, file);
      fs.unlinkSync(tmp);
    }
  }
}

// Serialise all mutations within this process.
let writeQueue: Promise<unknown> = Promise.resolve();
function withWriteLock<T>(operation: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(operation, operation);
  writeQueue = result.catch(() => undefined);
  return result;
}

const IS_PRODUCTION = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";

// Initial seed orders
const INITIAL_ORDERS: Order[] = [
  {
    id: "WQ-882194",
    createdAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
    status: "Pending Verification",
    items: [
      {
        productId: "delta-3-1800w",
        name: "EcoFlow Delta 3 (1800W)",
        price: 245000,
        quantity: 1,
        image: "/images/products/delta-3-1800w/optimized/main.webp",
      },
    ],
    subtotal: 245000,
    shippingFee: 0,
    total: 245000,
    shipping: {
      fullName: "Ali Khan",
      email: "ali.khan@example.com",
      phone: "+92 300 1234567",
      city: "Karachi",
      province: "Sindh",
      address: "B-42, Block 4, Clifton",
      postalCode: "75600",
      deliveryNotes: "Call before dispatch. Gate bell is active.",
    },
    paymentMethod: "bank_transfer",
    paymentReference: "MEZN-FT-9912048",
    slipUrl: "",
    estimatedDelivery: "3 Business Days",
    whatsapp: "923138869009",
    history: [
      {
        status: "Pending Verification",
        timestamp: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
        note: "Order created via Bank Transfer. Awaiting payment receipt confirmation.",
      },
    ],
  },
  {
    id: "WQ-514208",
    createdAt: new Date(Date.now() - 3600 * 1000 * 24).toISOString(),
    status: "Processing",
    items: [
      {
        productId: "delta-3-ultra",
        name: "WattQila Ultra 2400 Home Station",
        price: 365000,
        quantity: 1,
        image: "/images/products/delta-3-ultra/optimized/main.webp",
      },
    ],
    subtotal: 365000,
    shippingFee: 0,
    total: 365000,
    shipping: {
      fullName: "Zainab Tariq",
      email: "zainab.t@example.com",
      phone: "+92 321 8899001",
      city: "Lahore",
      province: "Punjab",
      address: "House 18, Sector Y, Phase 3, DHA",
      postalCode: "54792",
    },
    paymentMethod: "bank_transfer",
    paymentReference: "HBL-20261122-882",
    estimatedDelivery: "2 Business Days",
    whatsapp: "923138869009",
    history: [
      {
        status: "Pending Verification",
        timestamp: new Date(Date.now() - 3600 * 1000 * 24).toISOString(),
        note: "Order placed.",
      },
      {
        status: "Processing",
        timestamp: new Date(Date.now() - 3600 * 1000 * 18).toISOString(),
        note: "Meezan Bank transaction verified by Admin. Preparing secure crated shipment.",
      },
    ],
  },
  {
    id: "WQ-309117",
    createdAt: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
    status: "Dispatched",
    items: [
      {
        productId: "river-3-max-plus",
        name: "EcoFlow River 3 Max Plus",
        price: 135000,
        quantity: 1,
        image: "/images/products/river-3-max-plus/optimized/main.webp",
      },
    ],
    subtotal: 135000,
    shippingFee: 0,
    total: 135000,
    shipping: {
      fullName: "Usman Raza",
      email: "usman.raza@example.com",
      phone: "+92 333 4567890",
      city: "Islamabad",
      province: "Federal Capital",
      address: "Apartment 4B, Silver Oaks, F-10/4",
      postalCode: "44000",
    },
    paymentMethod: "card",
    paymentReference: "VISA-PAY-66291",
    courierName: "TCS Express Cargo",
    trackingNumber: "TCS-992014812PK",
    estimatedDelivery: "Tomorrow by 5 PM",
    whatsapp: "923138869009",
    history: [
      {
        status: "Pending Verification",
        timestamp: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
      },
      {
        status: "Processing",
        timestamp: new Date(Date.now() - 3600 * 1000 * 40).toISOString(),
      },
      {
        status: "Dispatched",
        timestamp: new Date(Date.now() - 3600 * 1000 * 12).toISOString(),
        note: "Dispatched via TCS Express Cargo. Tracking: TCS-992014812PK",
      },
    ],
  },
  {
    id: "WQ-198032",
    createdAt: new Date(Date.now() - 3600 * 1000 * 96).toISOString(),
    status: "Delivered",
    items: [
      {
        productId: "delta-3-max",
        name: "EcoFlow Delta 3 Max",
        price: 420000,
        quantity: 1,
        image: "/images/products/delta-3-max/optimized/main.webp",
      },
    ],
    subtotal: 420000,
    shippingFee: 0,
    total: 420000,
    shipping: {
      fullName: "Bilal Ahmed",
      email: "bilal.ahmed@example.com",
      phone: "+92 345 9988776",
      city: "Peshawar",
      province: "KPK",
      address: "House 102, University Town",
      postalCode: "25000",
    },
    paymentMethod: "bank_transfer",
    paymentReference: "UBL-TRF-001928",
    courierName: "Leopards Courier",
    trackingNumber: "LEO-771920-PK",
    estimatedDelivery: "Delivered on Nov 21",
    whatsapp: "923138869009",
    history: [
      {
        status: "Delivered",
        timestamp: new Date(Date.now() - 3600 * 1000 * 20).toISOString(),
        note: "Delivered and signed by consignee.",
      },
    ],
  },
];

// Initial seed users — passwords are hashed at seed time, never stored plaintext.
async function initialUsers(): Promise<StoredUserRecord[]> {
  if (process.env.NODE_ENV === "production") {
    const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.SEED_ADMIN_PASSWORD;
    // Never create public demo identities in a production deployment. An
    // admin exists only when the operator supplies a private bootstrap secret.
    if (!email || !password) return [];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 16 || password.length > 256) {
      throw new Error("SEED_ADMIN_EMAIL must be valid and SEED_ADMIN_PASSWORD must be 16–256 characters.");
    }
    return [{
      user: {
        id: "usr_admin_01",
        name: "WattQila Admin",
        email,
        phone: "",
        role: "admin",
        createdAt: new Date().toISOString(),
      },
      password: await hashPassword(password),
    }];
  }

  return [
    {
    user: {
      id: "usr_admin_01",
      name: "WattQila Admin",
      email: "admin@wattqila.com",
      phone: "+92 300 0000000",
      role: "admin",
      createdAt: new Date(Date.now() - 3600 * 1000 * 24 * 30).toISOString(),
    },
    password: await hashPassword(process.env.SEED_ADMIN_PASSWORD || "admin123"),
  },
  {
    user: {
      id: "usr_ali_02",
      name: "Ali Khan",
      email: "ali.khan@example.com",
      phone: "+92 300 1234567",
      role: "customer",
      createdAt: new Date(Date.now() - 3600 * 1000 * 24 * 10).toISOString(),
      defaultShipping: {
        fullName: "Ali Khan",
        email: "ali.khan@example.com",
        phone: "+92 300 1234567",
        city: "Karachi",
        province: "Sindh",
        address: "B-42, Block 4, Clifton",
        postalCode: "75600",
      },
    },
    password: await hashPassword("customer123"),
  },
  ];
}

export async function getOrders(): Promise<Order[]> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: Order }>("SELECT data FROM orders ORDER BY created_at DESC");
    return result.rows.map(({ data }) => ({ ...data, whatsapp: data.whatsapp || "" }));
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  ensureDirectory();
  try {
    if (!fs.existsSync(ORDERS_FILE)) {
      const initialOrders = process.env.NODE_ENV === "production" ? [] : INITIAL_ORDERS;
      atomicWrite(ORDERS_FILE, JSON.stringify(initialOrders, null, 2));
      return initialOrders;
    }
    const stored = JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8")) as Order[];
    // Backward compatibility for records created before WhatsApp was required.
    return stored.map((order) => ({ ...order, whatsapp: order.whatsapp || "" }));
  } catch (err) {
    // Never fall back to seed data here: a later write would overwrite every
    // real order with the demo records. Fail the request instead.
    console.error("Error reading orders file:", err);
    throw new Error("Unable to read stored orders");
  }
}

export async function saveOrders(orders: Order[]): Promise<void> {
  if (isPostgresConfigured()) {
    await inTransaction(async (client) => {
      for (const order of orders) {
        await client.query(
          `INSERT INTO orders (id,user_id,status,created_at,total,shipping_email_normalized,shipping_phone_digits,data)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb)
           ON CONFLICT (id) DO UPDATE SET user_id=EXCLUDED.user_id,status=EXCLUDED.status,
           created_at=EXCLUDED.created_at,total=EXCLUDED.total,shipping_email_normalized=EXCLUDED.shipping_email_normalized,
           shipping_phone_digits=EXCLUDED.shipping_phone_digits,data=EXCLUDED.data`,
          [order.id, order.userId || null, order.status, order.createdAt, order.total, order.shipping.email.trim().toLowerCase(), order.shipping.phone.replace(/\D/g, ""), JSON.stringify(order)]
        );
      }
    });
    return;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  atomicWrite(ORDERS_FILE, JSON.stringify(orders, null, 2));
}

export async function getOrderById(id: string): Promise<Order | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: Order }>("SELECT data FROM orders WHERE upper(id) = upper($1) LIMIT 1", [id.trim()]);
    const data = result.rows[0]?.data;
    return data ? { ...data, whatsapp: data.whatsapp || "" } : null;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  const orders = await getOrders();
  const normalizedId = id.trim().toUpperCase();
  return orders.find((o) => o.id.toUpperCase() === normalizedId) || null;
}

export async function getOrdersByCustomer(query: {
  email?: string;
  phone?: string;
  userId?: string;
}): Promise<Order[]> {
  if (isPostgresConfigured()) {
    const conditions: string[] = [];
    const values: string[] = [];
    if (query.userId) { values.push(query.userId); conditions.push(`user_id = $${values.length}`); }
    if (query.email) { values.push(query.email.trim().toLowerCase()); conditions.push(`shipping_email_normalized = $${values.length}`); }
    if (query.phone) { values.push(query.phone.replace(/\D/g, "")); conditions.push(`shipping_phone_digits = $${values.length}`); }
    if (conditions.length === 0) return [];
    const result = await pgQuery<{ data: Order }>(`SELECT data FROM orders WHERE ${conditions.join(" OR ")} ORDER BY created_at DESC`, values);
    return result.rows.map(({ data }) => ({ ...data, whatsapp: data.whatsapp || "" }));
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  const orders = await getOrders();
  return orders.filter((o) => {
    if (query.userId && o.userId === query.userId) return true;
    if (
      query.email &&
      o.shipping.email.toLowerCase() === query.email.toLowerCase()
    )
      return true;
    if (
      query.phone &&
      o.shipping.phone.replace(/\D/g, "") === query.phone.replace(/\D/g, "")
    )
      return true;
    return false;
  });
}

export async function createOrder(order: Order): Promise<Order> {
  if (isPostgresConfigured()) {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const id = attempt === 0 ? order.id : `WQ-${randomInt(100000, 1000000)}`;
      const saved = id === order.id ? order : { ...order, id };
      try {
        await pgQuery(
          `INSERT INTO orders (id,user_id,status,created_at,total,shipping_email_normalized,shipping_phone_digits,data)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb)`,
          [saved.id, saved.userId || null, saved.status, saved.createdAt, saved.total, saved.shipping.email.trim().toLowerCase(), saved.shipping.phone.replace(/\D/g, ""), JSON.stringify(saved)]
        );
        return saved;
      } catch (error) {
        if (!isUniqueViolation(error) || attempt === 4) throw error;
      }
    }
    throw new Error("Could not allocate a unique order ID.");
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    const orders = await getOrders();
    // Order IDs double as public tracking references, so never issue a duplicate.
    let id = order.id;
    while (orders.some((o) => o.id.toUpperCase() === id.toUpperCase())) {
      id = `WQ-${randomInt(100000, 1000000)}`;
    }
    const saved = id === order.id ? order : { ...order, id };
    orders.unshift(saved);
    await saveOrders(orders);
    return saved;
  });
}

export async function updateOrder(
  id: string,
  updates: Partial<Order>
): Promise<Order | null> {
  if (isPostgresConfigured()) {
    return inTransaction(async (client) => {
      const selected = await client.query<{ id: string; data: Order }>("SELECT id,data FROM orders WHERE upper(id)=upper($1) FOR UPDATE", [id]);
      const row = selected.rows[0];
      if (!row) return null;
      const existing = row.data;
      const history = [...(existing.history || [])];
      if (updates.status && updates.status !== existing.status) {
        history.push({ status: updates.status, timestamp: new Date().toISOString(), note: `Status updated to ${updates.status}` });
      }
      const updated: Order = { ...existing, ...updates, history };
      await client.query(
        `UPDATE orders SET user_id=$2,status=$3,created_at=$4,total=$5,shipping_email_normalized=$6,shipping_phone_digits=$7,data=$8::jsonb WHERE id=$1`,
        [row.id, updated.userId || null, updated.status, updated.createdAt, updated.total, updated.shipping.email.trim().toLowerCase(), updated.shipping.phone.replace(/\D/g, ""), JSON.stringify(updated)]
      );
      return updated;
    });
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    const orders = await getOrders();
    const index = orders.findIndex((o) => o.id.toUpperCase() === id.toUpperCase());
    if (index === -1) return null;

    const existing = orders[index];
    const updatedHistory = existing.history ? [...existing.history] : [];

    if (updates.status && updates.status !== existing.status) {
      updatedHistory.push({
        status: updates.status,
        timestamp: new Date().toISOString(),
        // History is rendered to customers. Internal admin notes stay in
        // `adminNotes` and must never be copied into the public timeline.
        note: `Status updated to ${updates.status}`,
      });
    }

    const updatedOrder: Order = {
      ...existing,
      ...updates,
      history: updatedHistory,
    };

    orders[index] = updatedOrder;
    await saveOrders(orders);
    return updatedOrder;
  });
}

/** Atomically move an order to a legal workflow status. */
export async function transitionOrderStatus(
  id: string,
  nextStatus: WorkflowOrderStatus,
  options: { note?: string; adminNotes?: string } = {},
): Promise<{ order: Order | null; conflict: boolean }> {
  const transition = (existing: Order): { updated: Order | null; conflict: boolean } => {
    const currentStatus = workflowStatus(existing.status);
    if (!isAllowedOrderTransition(currentStatus, nextStatus)) {
      return { updated: existing, conflict: true };
    }
    if (currentStatus === nextStatus && existing.status === nextStatus) {
      return { updated: existing, conflict: false };
    }
    const now = new Date().toISOString();
    const updated: Order = {
      ...existing,
      status: nextStatus,
      ...(nextStatus === "Confirmed" && { confirmedAt: now }),
      ...(nextStatus === "Completed" && { completedAt: now }),
      ...(nextStatus === "Cancelled" && { cancelledAt: now }),
      ...(options.adminNotes !== undefined && { adminNotes: options.adminNotes }),
      history: [...(existing.history || []), {
        status: nextStatus,
        timestamp: now,
        note: options.note || `Status updated to ${nextStatus}`,
      }],
    };
    return { updated, conflict: false };
  };

  if (isPostgresConfigured()) {
    return inTransaction(async (client) => {
      const selected = await client.query<{ id: string; data: Order }>(
        "SELECT id,data FROM orders WHERE upper(id)=upper($1) FOR UPDATE",
        [id]
      );
      const row = selected.rows[0];
      if (!row) return { order: null, conflict: false };
      const result = transition(row.data);
      if (!result.updated || result.conflict || result.updated === row.data) {
        return { order: result.updated, conflict: result.conflict };
      }
      await client.query(
        "UPDATE orders SET status=$2,data=$3::jsonb WHERE id=$1",
        [row.id, result.updated.status, JSON.stringify(result.updated)]
      );
      return { order: result.updated, conflict: false };
    });
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    const orders = await getOrders();
    const index = orders.findIndex((order) => order.id.toUpperCase() === id.toUpperCase());
    if (index < 0) return { order: null, conflict: false };
    const result = transition(orders[index]);
    if (!result.updated || result.conflict || result.updated === orders[index]) {
      return { order: result.updated, conflict: result.conflict };
    }
    orders[index] = result.updated;
    await saveOrders(orders);
    return { order: result.updated, conflict: false };
  });
}

/** Customer handoff records Pending Confirmation; it cannot verify message delivery. */
export async function markOrderPendingConfirmation(id: string) {
  return transitionOrderStatus(id, "Pending Confirmation", {
    note: "Customer opened the WhatsApp order handoff.",
  });
}

/** Atomically cancel an order that has not been confirmed by the admin. */
export async function cancelOrder(
  id: string,
  reason: string,
): Promise<{ order: Order | null; conflict: boolean }> {
  return transitionOrderStatus(id, "Cancelled", {
    note: reason || "Cancelled before admin confirmation.",
    adminNotes: reason,
  });
}

/** Permanently removes an order; callers must enforce administrator access. */
export async function deleteOrder(id: string): Promise<Order | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: Order }>(
      "DELETE FROM orders WHERE upper(id)=upper($1) RETURNING data",
      [id],
    );
    return result.rows[0]?.data || null;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    const orders = await getOrders();
    const index = orders.findIndex((order) => order.id.toUpperCase() === id.trim().toUpperCase());
    if (index < 0) return null;
    const [removed] = orders.splice(index, 1);
    await saveOrders(orders);
    return removed;
  });
}

/** Reserve one daily operations digest; the primary key prevents duplicate runs. */
export async function claimOrderDigest(date: string): Promise<boolean> {
  if (isPostgresConfigured()) {
    const result = await pgQuery(
      "INSERT INTO order_digest_runs (digest_date) VALUES ($1::date) ON CONFLICT DO NOTHING",
      [date],
    );
    return (result.rowCount || 0) > 0;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    ensureDirectory();
    const file = path.join(DATA_DIR, "order-digest-runs.json");
    const dates = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) as string[] : [];
    if (dates.includes(date)) return false;
    dates.push(date);
    atomicWrite(file, JSON.stringify(dates, null, 2));
    return true;
  });
}

export async function finishOrderDigest(date: string): Promise<void> {
  if (isPostgresConfigured()) {
    await pgQuery("UPDATE order_digest_runs SET sent_at=now() WHERE digest_date=$1::date", [date]);
    return;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
}

export async function releaseOrderDigest(date: string): Promise<void> {
  if (isPostgresConfigured()) {
    await pgQuery("DELETE FROM order_digest_runs WHERE digest_date=$1::date AND sent_at IS NULL", [date]);
    return;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  await withWriteLock(async () => {
    ensureDirectory();
    const file = path.join(DATA_DIR, "order-digest-runs.json");
    const current = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) as string[] : [];
    const dates = current.filter((entry) => entry !== date);
    atomicWrite(file, JSON.stringify(dates, null, 2));
  });
}

export async function getUsers(): Promise<StoredUserRecord[]> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: User; password_hash: string | null }>("SELECT data,password_hash FROM users ORDER BY created_at DESC");
    return result.rows.map((row) => ({ user: row.data, password: row.password_hash || "" }));
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  ensureDirectory();
  try {
    if (!fs.existsSync(USERS_FILE)) {
      const users = await initialUsers();
      atomicWrite(USERS_FILE, JSON.stringify(users, null, 2));
      return users;
    }
    const stored = JSON.parse(fs.readFileSync(USERS_FILE, "utf8")) as StoredUserRecord[];
    // Allow an operator to configure the one-time admin bootstrap after the
    // app has already initialized an empty production users file.
    if (IS_PRODUCTION && stored.length === 0) {
      const bootstrap = await initialUsers();
      if (bootstrap.length > 0) {
        atomicWrite(USERS_FILE, JSON.stringify(bootstrap, null, 2));
        return bootstrap;
      }
    }
    return stored;
  } catch (err) {
    console.error("Error reading users file:", err);
    throw new Error("Unable to read stored users");
  }
}

export async function getUserByEmail(email: string): Promise<StoredUserRecord | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: User; password_hash: string | null }>("SELECT data,password_hash FROM users WHERE email_normalized=$1 LIMIT 1", [email.trim().toLowerCase()]);
    const row = result.rows[0];
    return row ? { user: row.data, password: row.password_hash || "" } : null;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  const users = await getUsers();
  const normalized = email.trim().toLowerCase();
  return users.find((u) => u.user.email.toLowerCase() === normalized) || null;
}

export async function getUserById(id: string): Promise<User | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: User }>("SELECT data FROM users WHERE id=$1 LIMIT 1", [id]);
    return result.rows[0]?.data ?? null;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  const users = await getUsers();
  const found = users.find((u) => u.user.id === id);
  return found ? found.user : null;
}

/** Store only a digest of a one-time password reset token. */
export async function createPasswordResetToken(email: string, token: string): Promise<User | null> {
  if (!isPostgresConfigured()) throw new Error("Password reset requires PostgreSQL.");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  return inTransaction(async (client) => {
    const selected = await client.query<{ id: string; data: User }>(
      "SELECT id,data FROM users WHERE email_normalized=$1 LIMIT 1 FOR UPDATE",
      [email.trim().toLowerCase()]
    );
    const row = selected.rows[0];
    if (!row) return null;
    await client.query("DELETE FROM password_reset_tokens WHERE user_id=$1", [row.id]);
    await client.query(
      "INSERT INTO password_reset_tokens (token_hash,user_id,expires_at) VALUES ($1,$2,now()+interval '30 minutes')",
      [tokenHash, row.id]
    );
    return row.data;
  });
}

/** Atomically consume a valid reset token and replace the user's password hash. */
export async function resetPasswordWithToken(token: string, passwordHash: string): Promise<boolean> {
  if (!isPostgresConfigured()) throw new Error("Password reset requires PostgreSQL.");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  return inTransaction(async (client) => {
    const selected = await client.query<{ user_id: string }>(
      "SELECT user_id FROM password_reset_tokens WHERE token_hash=$1 AND expires_at>now() FOR UPDATE",
      [tokenHash]
    );
    const userId = selected.rows[0]?.user_id;
    if (!userId) return false;
    await client.query("UPDATE users SET password_hash=$2 WHERE id=$1", [userId, passwordHash]);
    await client.query("DELETE FROM password_reset_tokens WHERE user_id=$1", [userId]);
    return true;
  });
}

/** Returns null when the email or id is already taken (checked inside the lock). */
export async function registerUser(
  user: User,
  password: string
): Promise<User | null> {
  if (isPostgresConfigured()) {
    try {
      const result = await pgQuery<{ data: User }>(
        `INSERT INTO users (id,email,email_normalized,name,phone,role,password_hash,created_at,data)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb) ON CONFLICT DO NOTHING RETURNING data`,
        [user.id, user.email, user.email.trim().toLowerCase(), user.name, user.phone || "", user.role, password, user.createdAt, JSON.stringify(user)]
      );
      return result.rows[0]?.data ?? null;
    } catch (error) {
      if (isUniqueViolation(error)) return null;
      throw error;
    }
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    const users = await getUsers();
    const email = user.email.trim().toLowerCase();
    if (
      users.some(
        (record) =>
          record.user.id === user.id ||
          record.user.email.trim().toLowerCase() === email
      )
    ) {
      return null;
    }
    users.push({ user, password });
    atomicWrite(USERS_FILE, JSON.stringify(users, null, 2));
    return user;
  });
}

export async function updateUserProfile(
  id: string,
  updates: Partial<User>
): Promise<User | null> {
  if (isPostgresConfigured()) {
    return inTransaction(async (client) => {
      const selected = await client.query<{ data: User }>("SELECT data FROM users WHERE id=$1 FOR UPDATE", [id]);
      const existing = selected.rows[0]?.data;
      if (!existing) return null;
      const updated: User = { ...existing, ...updates, id: existing.id };
      const result = await client.query<{ data: User }>(
        `UPDATE users SET email=$2,email_normalized=$3,name=$4,phone=$5,role=$6,created_at=$7,data=$8::jsonb WHERE id=$1 RETURNING data`,
        [id, updated.email, updated.email.trim().toLowerCase(), updated.name, updated.phone || "", updated.role, updated.createdAt, JSON.stringify(updated)]
      );
      return result.rows[0]?.data ?? null;
    });
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    const users = await getUsers();
    const index = users.findIndex((u) => u.user.id === id);
    if (index === -1) return null;

    users[index].user = { ...users[index].user, ...updates };
    atomicWrite(USERS_FILE, JSON.stringify(users, null, 2));
    return users[index].user;
  });
}

const INQUIRY_STATUSES: InquiryStatus[] = ["New", "In Progress", "Resolved"];

function normalizeInquiry(inquiry: Inquiry): Inquiry {
  return {
    ...inquiry,
    status: INQUIRY_STATUSES.includes(inquiry.status)
      ? inquiry.status
      : "New",
  };
}

function isInquiryRecord(item: unknown): item is Inquiry {
  if (!item || typeof item !== "object") return false;
  const record = item as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.name === "string" &&
    typeof record.email === "string" &&
    typeof record.message === "string"
  );
}

function readInquiries(): Inquiry[] {
  if (!fs.existsSync(INQUIRIES_FILE)) return [];
  // A corrupt file must fail the request, not be silently replaced with an
  // empty list. Legacy rows without a status are treated as new.
  const parsed: unknown = JSON.parse(fs.readFileSync(INQUIRIES_FILE, "utf8"));
  // Never treat a malformed store as empty: the next mutation would overwrite
  // the original data with whatever the admin happened to be doing.
  if (!Array.isArray(parsed)) {
    throw new Error("Inquiry store is not an array");
  }
  if (!parsed.every(isInquiryRecord)) {
    throw new Error("Inquiry store contains invalid entries");
  }
  return parsed
    .map(normalizeInquiry)
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

/** Every contact inquiry, newest first, for the admin inbox. */
export async function getInquiries(): Promise<Inquiry[]> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: Inquiry }>("SELECT data FROM inquiries ORDER BY created_at DESC");
    return result.rows.map(({ data }) => data);
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return readInquiries();
}

export async function getInquiryById(id: string): Promise<Inquiry | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: Inquiry }>("SELECT data FROM inquiries WHERE id=$1 LIMIT 1", [id]);
    return result.rows[0]?.data ?? null;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  const inquiries = readInquiries();
  return inquiries.find((inquiry) => inquiry.id === id) ?? null;
}

export async function createInquiry(inquiry: Inquiry): Promise<Inquiry> {
  if (isPostgresConfigured()) {
    const record = normalizeInquiry(inquiry);
    await pgQuery(
      `INSERT INTO inquiries (id,email_normalized,status,created_at,data) VALUES ($1,$2,$3,$4,$5::jsonb)`,
      [record.id, record.email.trim().toLowerCase(), record.status, record.createdAt, JSON.stringify(record)]
    );
    return record;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    ensureDirectory();
    const inquiries = readInquiries();
    const record = normalizeInquiry(inquiry);
    inquiries.unshift(record);
    atomicWrite(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2));
    return record;
  });
}

export async function updateInquiry(
  id: string,
  updates: { status?: InquiryStatus; adminNotes?: string }
): Promise<Inquiry | null> {
  if (isPostgresConfigured()) {
    return inTransaction(async (client) => {
      const selected = await client.query<{ data: Inquiry }>("SELECT data FROM inquiries WHERE id=$1 FOR UPDATE", [id]);
      const existing = selected.rows[0]?.data;
      if (!existing) return null;
      const updated: Inquiry = { ...existing, ...updates, updatedAt: new Date().toISOString() };
      const result = await client.query<{ data: Inquiry }>(
        "UPDATE inquiries SET status=$2,data=$3::jsonb WHERE id=$1 RETURNING data",
        [id, updated.status, JSON.stringify(updated)]
      );
      return result.rows[0]?.data ?? null;
    });
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    const inquiries = readInquiries();
    const index = inquiries.findIndex((inquiry) => inquiry.id === id);
    if (index === -1) return null;

    const updated: Inquiry = {
      ...inquiries[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    inquiries[index] = updated;
    atomicWrite(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2));
    return updated;
  });
}

export async function deleteInquiry(id: string): Promise<boolean> {
  if (isPostgresConfigured()) {
    const result = await pgQuery("DELETE FROM inquiries WHERE id=$1", [id]);
    return (result.rowCount || 0) > 0;
  }
  if (IS_PRODUCTION) throw new Error("DATABASE_URL is required in production.");
  return withWriteLock(async () => {
    const inquiries = readInquiries();
    const next = inquiries.filter((inquiry) => inquiry.id !== id);
    if (next.length === inquiries.length) return false;
    atomicWrite(INQUIRIES_FILE, JSON.stringify(next, null, 2));
    return true;
  });
}

export async function getAdminAnalytics(): Promise<AdminAnalytics> {
  const [orders, products] = await Promise.all([getOrders(), getProductRecords()]);
  const productMap = new Map(products.map((product) => [product.id, product]));
  const normalizedOrders = orders.map(normalizeOrderStatus);
  const activeOrderValue = normalizedOrders
    .filter((order) => order.status === "Confirmed")
    .reduce((sum, order) => sum + order.total, 0);
  const completedRevenue = normalizedOrders
    .filter((order) => order.status === "Completed")
    .reduce((sum, order) => sum + order.total, 0);

  // Derived from real line items instead of the previous hardcoded 8400.
  const totalCapacityWhSold = normalizedOrders
    .filter((order) => order.status === "Confirmed" || order.status === "Completed")
    .reduce(
      (sum, order) =>
        sum +
        order.items.reduce((itemSum, item) => {
          const product = productMap.get(item.productId);
          const capacity = (product?.capacityWh || item.capacityWh || 0) +
            expansionCapacity(item.expansionTier ?? 0);
          return itemSum + capacity * item.quantity;
        }, 0),
      0
    );

  return {
    activeOrderValue,
    completedRevenue,
    totalOrders: normalizedOrders.length,
    pendingCount: normalizedOrders.filter((o) => o.status === "Pending").length,
    pendingConfirmationCount: normalizedOrders.filter((o) => o.status === "Pending Confirmation").length,
    confirmedCount: normalizedOrders.filter((o) => o.status === "Confirmed").length,
    cancelledCount: normalizedOrders.filter((o) => o.status === "Cancelled").length,
    completedCount: normalizedOrders.filter((o) => o.status === "Completed").length,
    totalCapacityWhSold,
    recentOrders: normalizedOrders.slice(0, 10),
  };
}
