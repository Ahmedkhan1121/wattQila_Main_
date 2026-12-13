"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types";

/**
 * Client-side view of the shared product catalogue. Every storefront surface
 * reads the same repository-backed API as the admin product master.
 */
export function useProducts(
  fallback: Product[] = []
): { products: Product[]; loading: boolean; error: string | null } {
  const [products, setProducts] = useState<Product[]>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/products", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load products");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setProducts(Array.isArray(data.products) ? data.products : []);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message || "Unable to load products");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading: loading && products.length === 0, error };
}
