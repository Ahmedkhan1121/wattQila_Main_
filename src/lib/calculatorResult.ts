import {
  VALID_EXPANSION_TIERS,
  expansionCapacity,
  expansionPrice,
} from "@/data/products";
import { Product } from "@/types";

/**
 * Client-side handoff from the sizing tool to the product listing.
 * Keeps the matched configuration so /power-stations can highlight the exact
 * station the calculator selected without a backend round trip yet.
 */
export interface CalculatorResult {
  watts: number;
  surgeWatts: number;
  requiredWh: number;
  hours: number;
  productId: string;
  expansionTier: number;
  configuredWh: number;
  price: number;
  savedAt: number;
}

const STORAGE_KEY = "wattqila_calculator_result";

type StoredResult = Omit<CalculatorResult, "savedAt">;

function finiteOr(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function saveCalculatorResult(result: StoredResult): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...result, savedAt: Date.now() })
    );
  } catch {
    /* Storage unavailable — the calculator still works without persistence. */
  }
}

export function clearCalculatorResult(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function loadCalculatorResult(products: Product[] = []): CalculatorResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CalculatorResult>;
    const product = products.find((item) => item.id === parsed.productId);
    const watts = finiteOr(parsed.watts, 0);
    if (!product || watts <= 0) return null;

    const requestedTier = Number(parsed.expansionTier);
    const expansionTier = VALID_EXPANSION_TIERS.includes(
      requestedTier as (typeof VALID_EXPANSION_TIERS)[number]
    )
      ? requestedTier
      : 0;
    const configuredWh = Math.max(
      finiteOr(parsed.configuredWh, 0),
      product.capacityWh + expansionCapacity(expansionTier)
    );

    return {
      watts,
      surgeWatts: Math.max(0, finiteOr(parsed.surgeWatts, watts)),
      requiredWh: Math.max(0, finiteOr(parsed.requiredWh, 0)),
      hours: Math.min(24, Math.max(1, Math.round(finiteOr(parsed.hours, 4)))),
      productId: product.id,
      expansionTier,
      configuredWh,
      price: Math.max(
        0,
        finiteOr(parsed.price, product.price + expansionPrice(expansionTier))
      ),
      savedAt: Math.max(0, finiteOr(parsed.savedAt, 0)),
    };
  } catch {
    return null;
  }
}
