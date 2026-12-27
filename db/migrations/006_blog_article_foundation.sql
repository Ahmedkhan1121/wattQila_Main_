CREATE TABLE IF NOT EXISTS blog_categories (
  id text PRIMARY KEY,
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO blog_categories (id,name,slug) VALUES
 ('cat_buying_guides','Buying Guides','buying-guides'),('cat_power_backup','Power Backup','power-backup'),('cat_ecoflow_guides','EcoFlow Guides','ecoflow-guides'),('cat_solar_energy','Solar Energy','solar-energy'),('cat_tips_education','Tips & Education','tips-education')
ON CONFLICT (slug) DO NOTHING;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS short_description text NOT NULL DEFAULT '';
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS featured_image_url text NOT NULL DEFAULT '';
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS featured_image_public_id text NOT NULL DEFAULT '';
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS category_id text REFERENCES blog_categories(id) ON DELETE SET NULL;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS author text NOT NULL DEFAULT 'WATTQILA Team';
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_title text NOT NULL DEFAULT '';
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_description text NOT NULL DEFAULT '';
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS published_at timestamptz;
UPDATE blog_posts SET title=COALESCE(NULLIF(data->>'title',''),title,slug), short_description=COALESCE(NULLIF(data->>'excerpt',''),short_description), featured_image_url=COALESCE(NULLIF(data->>'coverImage',''),featured_image_url), author=COALESCE(NULLIF(data->>'author',''),author), seo_title=COALESCE(data->>'metaTitle',''), seo_description=COALESCE(data->>'metaDescription',''), published_at=CASE WHEN status='Published' THEN COALESCE((data->>'publishedAt')::timestamptz,updated_at) ELSE published_at END;
UPDATE blog_posts p SET category_id=c.id FROM blog_categories c WHERE p.category_id IS NULL AND lower(c.name)=lower(COALESCE(p.data->>'category',''));
CREATE TABLE IF NOT EXISTS articles (
 id text PRIMARY KEY,
 blog_post_id text NOT NULL UNIQUE REFERENCES blog_posts(id) ON DELETE CASCADE,
 content_blocks jsonb NOT NULL DEFAULT '[]'::jsonb,
 metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO articles(id,blog_post_id,content_blocks,metadata)
SELECT 'article_'||p.id,p.id,
 CASE WHEN jsonb_typeof(p.data->'contentBlocks')='array' THEN p.data->'contentBlocks'
      WHEN jsonb_typeof(p.data->'body')='string' AND length(trim(p.data->>'body'))>0 THEN jsonb_build_array(jsonb_build_object('id','legacy-'||p.id,'type','paragraph','text',p.data->>'body'))
      ELSE '[]'::jsonb END,
 jsonb_build_object('legacyData',p.data - 'body' - 'contentBlocks')
FROM blog_posts p ON CONFLICT(blog_post_id) DO NOTHING;
CREATE TABLE IF NOT EXISTS article_products (
 article_id text NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
 product_id text NOT NULL REFERENCES products(id) ON DELETE CASCADE,
 relation_type text NOT NULL CHECK(relation_type IN ('recommended','mentioned')),
 sort_order integer NOT NULL DEFAULT 0,
 PRIMARY KEY(article_id,product_id,relation_type)
);
CREATE TABLE IF NOT EXISTS related_articles (
 article_id text NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
 related_article_id text NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
 sort_order integer NOT NULL DEFAULT 0,
 PRIMARY KEY(article_id,related_article_id), CHECK(article_id<>related_article_id)
);
CREATE INDEX IF NOT EXISTS blog_posts_public_idx ON blog_posts(status,published_at DESC);
CREATE INDEX IF NOT EXISTS articles_blocks_gin_idx ON articles USING gin(content_blocks);
