import type { BlogPost, CustomerReview, EditorialStatus, ReviewStatus } from "@/types/editorial";
import { slugify } from "@/lib/validation";

export function parseBlogInput(body: Record<string, unknown>, current?: BlogPost) {
  const title = typeof body.title === "string" ? body.title.trim().slice(0, 180) : current?.title || "";
  const slug = slugify(typeof body.slug === "string" && body.slug.trim() ? body.slug : title).slice(0, 180);
  const allowed: EditorialStatus[] = ["Draft", "Published", "Archived"];
  const status = allowed.includes(body.status as EditorialStatus) ? body.status as EditorialStatus : current?.status || "Draft";
  const category = typeof body.category === "string" ? body.category.trim().slice(0, 80) : current?.category || "Buying Guides";
  const excerpt = typeof body.excerpt === "string" ? body.excerpt.trim().slice(0, 500) : current?.excerpt || "";
  const coverImage = typeof body.coverImage === "string" ? body.coverImage.trim().slice(0, 2000) : current?.coverImage || "";
  const articleBody = typeof body.body === "string" ? body.body.trim().slice(0, 50000) : current?.body || "";
  const author = typeof body.author === "string" ? body.author.trim().slice(0, 100) : current?.author || "WATTQILA Team";
  const tags = Array.isArray(body.tags) ? body.tags.filter((tag): tag is string => typeof tag === "string").map((tag) => tag.trim().slice(0, 40)).filter(Boolean).slice(0, 12) : current?.tags || [];
  const metaTitle = typeof body.metaTitle === "string" ? body.metaTitle.trim().slice(0, 180) : current?.metaTitle || "";
  const metaDescription = typeof body.metaDescription === "string" ? body.metaDescription.trim().slice(0, 300) : current?.metaDescription || "";
  if (!title || !slug || !category || !excerpt || !articleBody) throw new Error("Title, category, excerpt and article content are required.");
  if (coverImage && !coverImage.startsWith("/") && !/^https:\/\//i.test(coverImage)) throw new Error("Cover image must be a site path or HTTPS URL.");
  const publishedAt = status === "Published" ? current?.publishedAt || new Date().toISOString() : current?.publishedAt;
  return { title, slug, category, excerpt, coverImage, body: articleBody, author, tags, metaTitle, metaDescription, status, ...(publishedAt ? { publishedAt } : {}) };
}

export function parseReviewInput(body: Record<string, unknown>, current?: CustomerReview) {
  const customerName = typeof body.customerName === "string" ? body.customerName.trim().slice(0, 120) : current?.customerName || "";
  const customerEmail = typeof body.customerEmail === "string" ? body.customerEmail.trim().slice(0, 254).toLowerCase() : current?.customerEmail || "";
  const productName = typeof body.productName === "string" ? body.productName.trim().slice(0, 180) : current?.productName || "";
  const title = typeof body.title === "string" ? body.title.trim().slice(0, 180) : current?.title || "";
  const text = typeof body.body === "string" ? body.body.trim().slice(0, 5000) : current?.body || "";
  const rating = Number(body.rating ?? current?.rating ?? 5);
  const statuses: ReviewStatus[] = ["Pending", "Approved", "Rejected"];
  const status = statuses.includes(body.status as ReviewStatus) ? body.status as ReviewStatus : current?.status || "Pending";
  if (!customerName || !productName || !title || !text) throw new Error("Customer, product, review title and review text are required.");
  if (customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) throw new Error("Enter a valid customer email.");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error("Rating must be from 1 to 5.");
  return { customerName, customerEmail, productName, rating, title, body: text, status };
}
