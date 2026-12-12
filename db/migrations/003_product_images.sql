CREATE TABLE IF NOT EXISTS product_images (
  product_id text NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_order smallint NOT NULL CHECK (image_order BETWEEN 0 AND 8),
  image_url text NOT NULL CHECK (length(image_url) BETWEEN 1 AND 2048),
  caption text NOT NULL DEFAULT '' CHECK (length(caption) <= 120),
  public_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (product_id, image_order)
);

CREATE INDEX IF NOT EXISTS product_images_public_id_idx
  ON product_images (public_id)
  WHERE public_id IS NOT NULL;

-- Backfill the current JSONB image arrays without changing the source product
-- records or rewriting local image paths. The array ordinal is the gallery order.
INSERT INTO product_images (product_id, image_order, image_url, caption, public_id)
SELECT
  product.id,
  (image_item.ordinality - 1)::smallint,
  image_item.image_url,
  COALESCE(caption_item.caption, ''),
  NULLIF(public_id_item.public_id, '')
FROM products AS product
CROSS JOIN LATERAL jsonb_array_elements_text(
  CASE
    WHEN jsonb_typeof(product.data->'images') = 'array'
      AND jsonb_array_length(product.data->'images') > 0 THEN product.data->'images'
    WHEN jsonb_typeof(product.data->'image') = 'string'
      AND length(trim(product.data->>'image')) > 0
      THEN jsonb_build_array(product.data->'image')
    ELSE '[]'::jsonb
  END
) WITH ORDINALITY AS image_item(image_url, ordinality)
LEFT JOIN LATERAL (
  SELECT value AS caption
  FROM jsonb_array_elements_text(
    CASE WHEN jsonb_typeof(product.data->'imageCaptions') = 'array'
      THEN product.data->'imageCaptions' ELSE '[]'::jsonb END
  ) WITH ORDINALITY AS captions(value, ordinality)
  WHERE captions.ordinality = image_item.ordinality
) AS caption_item ON true
LEFT JOIN LATERAL (
  SELECT value AS public_id
  FROM jsonb_array_elements_text(
    CASE WHEN jsonb_typeof(product.data->'imagePublicIds') = 'array'
      THEN product.data->'imagePublicIds' ELSE '[]'::jsonb END
  ) WITH ORDINALITY AS public_ids(value, ordinality)
  WHERE public_ids.ordinality = image_item.ordinality
) AS public_id_item ON true
WHERE image_item.ordinality <= 9
  AND length(trim(image_item.image_url)) > 0
ON CONFLICT (product_id, image_order) DO NOTHING;
