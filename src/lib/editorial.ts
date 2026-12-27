import { randomUUID } from "node:crypto";
import { mutateJson, readJson } from "@/lib/jsonStore";
import { isPostgresConfigured, isProductionRuntime, query as pgQuery } from "@/lib/postgres";
import type { BlogPost, CustomerReview } from "@/types/editorial";

const BLOG_FILE = "blog-posts.json";
const REVIEW_FILE = "customer-reviews.json";

export async function listBlogPosts(): Promise<BlogPost[]> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: BlogPost }>("SELECT data FROM blog_posts ORDER BY updated_at DESC");
    return result.rows.map((row) => row.data);
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  return readJson<BlogPost[]>(BLOG_FILE, []);
}

export async function getBlogPost(id: string): Promise<BlogPost | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: BlogPost }>("SELECT data FROM blog_posts WHERE id=$1", [id]);
    return result.rows[0]?.data || null;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  return (await readJson<BlogPost[]>(BLOG_FILE, [])).find((post) => post.id === id) || null;
}

export async function createBlogPost(input: Omit<BlogPost, "id" | "createdAt" | "updatedAt">): Promise<BlogPost> {
  const now = new Date().toISOString();
  const post: BlogPost = { ...input, id: `blog_${randomUUID()}`, createdAt: now, updatedAt: now };
  if (isPostgresConfigured()) {
    await pgQuery("INSERT INTO blog_posts (id,slug,status,updated_at,data) VALUES ($1,$2,$3,$4,$5::jsonb)", [post.id, post.slug, post.status, post.updatedAt, JSON.stringify(post)]);
    return post;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  await mutateJson<BlogPost[]>(BLOG_FILE, [], (posts) => [post, ...posts]);
  return post;
}

export async function updateBlogPost(id: string, updates: Partial<Omit<BlogPost, "id" | "createdAt">>): Promise<BlogPost | null> {
  if (isPostgresConfigured()) {
    const current = await getBlogPost(id);
    if (!current) return null;
    const post: BlogPost = { ...current, ...updates, id: current.id, createdAt: current.createdAt, updatedAt: new Date().toISOString() };
    const result = await pgQuery<{ data: BlogPost }>("UPDATE blog_posts SET slug=$2,status=$3,updated_at=$4,data=$5::jsonb WHERE id=$1 RETURNING data", [id, post.slug, post.status, post.updatedAt, JSON.stringify(post)]);
    return result.rows[0]?.data || null;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  let updated: BlogPost | null = null;
  await mutateJson<BlogPost[]>(BLOG_FILE, [], (posts) => posts.map((current) => {
    if (current.id !== id) return current;
    updated = { ...current, ...updates, id: current.id, createdAt: current.createdAt, updatedAt: new Date().toISOString() };
    return updated;
  }));
  return updated;
}

export async function deleteBlogPost(id: string): Promise<BlogPost | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: BlogPost }>("DELETE FROM blog_posts WHERE id=$1 RETURNING data", [id]);
    return result.rows[0]?.data || null;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  let removed: BlogPost | null = null;
  await mutateJson<BlogPost[]>(BLOG_FILE, [], (posts) => posts.filter((post) => {
    if (post.id !== id) return true;
    removed = post;
    return false;
  }));
  return removed;
}

export async function listCustomerReviews(): Promise<CustomerReview[]> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: CustomerReview }>("SELECT data FROM customer_reviews ORDER BY created_at DESC");
    return result.rows.map((row) => row.data);
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  return readJson<CustomerReview[]>(REVIEW_FILE, []);
}

export async function getCustomerReview(id: string): Promise<CustomerReview | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: CustomerReview }>("SELECT data FROM customer_reviews WHERE id=$1", [id]);
    return result.rows[0]?.data || null;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  return (await readJson<CustomerReview[]>(REVIEW_FILE, [])).find((review) => review.id === id) || null;
}

export async function createCustomerReview(input: Omit<CustomerReview, "id" | "createdAt">): Promise<CustomerReview> {
  const review: CustomerReview = { ...input, id: `review_${randomUUID()}`, createdAt: new Date().toISOString() };
  if (isPostgresConfigured()) {
    await pgQuery("INSERT INTO customer_reviews (id,status,rating,created_at,data) VALUES ($1,$2,$3,$4,$5::jsonb)", [review.id, review.status, review.rating, review.createdAt, JSON.stringify(review)]);
    return review;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  await mutateJson<CustomerReview[]>(REVIEW_FILE, [], (reviews) => [review, ...reviews]);
  return review;
}

export async function updateCustomerReview(id: string, updates: Partial<Omit<CustomerReview, "id" | "createdAt">>): Promise<CustomerReview | null> {
  if (isPostgresConfigured()) {
    const current = await getCustomerReview(id);
    if (!current) return null;
    const review: CustomerReview = { ...current, ...updates, id: current.id, createdAt: current.createdAt };
    const result = await pgQuery<{ data: CustomerReview }>("UPDATE customer_reviews SET status=$2,rating=$3,data=$4::jsonb WHERE id=$1 RETURNING data", [id, review.status, review.rating, JSON.stringify(review)]);
    return result.rows[0]?.data || null;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  let updated: CustomerReview | null = null;
  await mutateJson<CustomerReview[]>(REVIEW_FILE, [], (reviews) => reviews.map((current) => {
    if (current.id !== id) return current;
    updated = { ...current, ...updates, id: current.id, createdAt: current.createdAt };
    return updated;
  }));
  return updated;
}

export async function deleteCustomerReview(id: string): Promise<CustomerReview | null> {
  if (isPostgresConfigured()) {
    const result = await pgQuery<{ data: CustomerReview }>("DELETE FROM customer_reviews WHERE id=$1 RETURNING data", [id]);
    return result.rows[0]?.data || null;
  }
  if (isProductionRuntime()) throw new Error("DATABASE_URL is required in production.");
  let removed: CustomerReview | null = null;
  await mutateJson<CustomerReview[]>(REVIEW_FILE, [], (reviews) => reviews.filter((review) => {
    if (review.id !== id) return true;
    removed = review;
    return false;
  }));
  return removed;
}
