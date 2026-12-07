CREATE TABLE IF NOT EXISTS users (
  id text PRIMARY KEY,
  email text NOT NULL,
  email_normalized text NOT NULL UNIQUE,
  name text NOT NULL,
  phone text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'customer' CHECK (role IN ('admin', 'customer')),
  password_hash text,
  created_at timestamptz NOT NULL,
  data jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS products (
  id text PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  product_name text NOT NULL,
  status text NOT NULL CHECK (status IN ('Pending', 'Published', 'Archived')),
  price bigint NOT NULL CHECK (price >= 0),
  updated_at timestamptz NOT NULL,
  data jsonb NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS products_name_lower_unique ON products (lower(product_name));
CREATE INDEX IF NOT EXISTS products_status_updated_idx ON products (status, updated_at DESC);

CREATE TABLE IF NOT EXISTS orders (
  id text PRIMARY KEY,
  user_id text REFERENCES users(id) ON DELETE SET NULL,
  status text NOT NULL CHECK (status IN (
    'Pending Verification', 'Processing', 'Dispatched', 'Delivered',
    'Confirmed', 'Done', 'Cancelled'
  )),
  created_at timestamptz NOT NULL,
  total bigint NOT NULL CHECK (total >= 0),
  shipping_email_normalized text NOT NULL DEFAULT '',
  shipping_phone_digits text NOT NULL DEFAULT '',
  data jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders (created_at DESC);
CREATE INDEX IF NOT EXISTS orders_status_created_at_idx ON orders (status, created_at DESC);
CREATE INDEX IF NOT EXISTS orders_user_created_at_idx ON orders (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS orders_shipping_email_idx ON orders (shipping_email_normalized);
CREATE INDEX IF NOT EXISTS orders_shipping_phone_idx ON orders (shipping_phone_digits);

CREATE TABLE IF NOT EXISTS inquiries (
  id text PRIMARY KEY,
  email_normalized text NOT NULL,
  status text NOT NULL CHECK (status IN ('New', 'In Progress', 'Resolved')),
  created_at timestamptz NOT NULL,
  data jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS inquiries_status_created_at_idx ON inquiries (status, created_at DESC);

CREATE TABLE IF NOT EXISTS audit_events (
  id text PRIMARY KEY,
  occurred_at timestamptz NOT NULL,
  actor_id text NOT NULL,
  actor_role text NOT NULL,
  action text NOT NULL,
  target text NOT NULL,
  detail text
);
CREATE INDEX IF NOT EXISTS audit_events_occurred_at_idx ON audit_events (occurred_at DESC);

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  token_hash text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS password_reset_tokens_expiry_idx ON password_reset_tokens (expires_at);
