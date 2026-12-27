CREATE TABLE IF NOT EXISTS blog_posts (
  id text PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  status text NOT NULL CHECK (status IN ('Draft', 'Published', 'Archived')),
  updated_at timestamptz NOT NULL,
  data jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS blog_posts_status_updated_idx ON blog_posts (status, updated_at DESC);

CREATE TABLE IF NOT EXISTS customer_reviews (
  id text PRIMARY KEY,
  status text NOT NULL CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at timestamptz NOT NULL,
  data jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS customer_reviews_status_created_idx ON customer_reviews (status, created_at DESC);
