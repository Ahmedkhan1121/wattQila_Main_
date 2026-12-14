-- Add the current five-state workflow while keeping legacy values readable.
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_status_check;
ALTER TABLE orders ADD CONSTRAINT orders_status_check CHECK (status IN (
  'Pending', 'Pending Confirmation', 'Confirmed', 'Cancelled', 'Completed',
  'Pending Verification', 'Processing', 'Dispatched', 'Delivered', 'Done'
));

-- A digest may be retried safely without sending twice for the same Pakistan date.
CREATE TABLE IF NOT EXISTS order_digest_runs (
  digest_date date PRIMARY KEY,
  claimed_at timestamptz NOT NULL DEFAULT now(),
  sent_at timestamptz
);
