ALTER TABLE customer_reviews ADD COLUMN IF NOT EXISTS user_id text REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE customer_reviews ADD COLUMN IF NOT EXISTS customer_location text NOT NULL DEFAULT '';
ALTER TABLE customer_reviews ADD COLUMN IF NOT EXISTS product_id text REFERENCES products(id) ON DELETE SET NULL;
ALTER TABLE customer_reviews ADD COLUMN IF NOT EXISTS verified_purchase boolean NOT NULL DEFAULT false;
ALTER TABLE customer_reviews ADD COLUMN IF NOT EXISTS review_images jsonb NOT NULL DEFAULT '[]'::jsonb;
CREATE INDEX IF NOT EXISTS customer_reviews_public_idx ON customer_reviews(status,created_at DESC);
CREATE INDEX IF NOT EXISTS customer_reviews_user_idx ON customer_reviews(user_id,created_at DESC);
