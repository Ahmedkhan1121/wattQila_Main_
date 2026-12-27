export type EditorialStatus = "Draft" | "Published" | "Archived";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  coverImage: string;
  body: string;
  author: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  status: EditorialStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export type ReviewStatus = "Pending" | "Approved" | "Rejected";

export interface CustomerReview {
  id: string;
  customerName: string;
  customerEmail: string;
  productName: string;
  rating: number;
  title: string;
  body: string;
  status: ReviewStatus;
  createdAt: string;
}
