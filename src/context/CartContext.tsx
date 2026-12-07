"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { CartItem, Product } from "@/types";
import { expansionPrice, VALID_EXPANSION_TIERS } from "@/data/products";

/** Keep these in sync with the order API's validation limits. */
const MAX_LINE_ITEMS = 20;
const MAX_QUANTITY = 10;

interface CartContextType {
  items: CartItem[];
  isLoaded: boolean;
  addToCart: (product: Product, quantity?: number, expansionTier?: number) => void;
  removeFromCart: (productId: string, expansionTier?: number) => void;
  updateQuantity: (
    productId: string,
    quantity: number,
    expansionTier?: number
  ) => void;
  clearCart: () => void;
  promoCode: string | null;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  subtotal: number;
  discount: number;
  total: number;
  totalItems: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  isLoaded: boolean;
}

const EMPTY_STATE: CartState = { items: [], promoCode: null, isLoaded: false };
let state: CartState = EMPTY_STATE;
const listeners = new Set<() => void>();

function emit(next: CartState) {
  state = next;
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function getSnapshot() {
  return state;
}
function getServerSnapshot() {
  return EMPTY_STATE;
}

let initialised = false;
async function initCart() {
  if (initialised) return;
  initialised = true;
  try {
    const savedItems = localStorage.getItem("wattqila_cart");
    const savedPromo = localStorage.getItem("wattqila_promo");
    const parsed: unknown = savedItems ? JSON.parse(savedItems) : [];
    const rawItems = Array.isArray(parsed) ? (parsed as CartItem[]) : [];

    // Keep saved items available while the current catalog is fetched. This
    // also lets add-to-cart actions during startup survive the refresh below.
    emit({
      items: rawItems.slice(0, MAX_LINE_ITEMS),
      promoCode: savedPromo || null,
      isLoaded: false,
    });

    // Rebuild from the repository-backed catalog so admin edits and deletions
    // are reflected immediately and stale prices never reach checkout.
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error("Could not refresh the product catalog");
    const data = (await response.json()) as { products?: Product[] };
    const products = Array.isArray(data.products) ? data.products : [];
    const items: CartItem[] = state.items
      .map((raw: CartItem): CartItem | null => {
        const product = products.find((p) => p.id === raw?.product?.id);
        if (!product) return null;
        const quantity = Math.min(
          MAX_QUANTITY,
          Math.max(1, Math.floor(Number(raw.quantity) || 1))
        );
        const tier =
          product.expandable &&
          VALID_EXPANSION_TIERS.includes((raw.expansionTier ?? 0) as 0 | 1 | 3)
            ? (raw.expansionTier ?? 0)
            : 0;
        return { product, quantity, expansionTier: tier };
      })
      .filter((item): item is CartItem => item !== null)
      .slice(0, MAX_LINE_ITEMS);

    emit({
      items,
      promoCode: state.promoCode,
      isLoaded: true,
    });
  } catch {
    emit({ ...state, isLoaded: true });
  }
}

export const VALID_PROMO_CODE = "WATTQILA10";
export const PROMO_RATE = 0.1;

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { items, promoCode, isLoaded } = cart;
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  useEffect(() => {
    initCart();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("wattqila_cart", JSON.stringify(items));
      if (promoCode) localStorage.setItem("wattqila_promo", promoCode);
      else localStorage.removeItem("wattqila_promo");
    } catch {
      /* storage unavailable — keep in-memory state */
    }
  }, [items, promoCode, isLoaded]);

  const addToCart = useCallback(
    (product: Product, quantity = 1, expansionTier = 0) => {
      const amount = Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
      if (state.items.length >= MAX_LINE_ITEMS && !state.items.some(
        (i) => i.product.id === product.id && i.expansionTier === expansionTier
      )) {
        return;
      }
      emit({
        ...state,
        items: (() => {
          const existing = state.items.find(
            (i) => i.product.id === product.id && i.expansionTier === expansionTier
          );
          if (existing) {
            return state.items.map((i) =>
              i.product.id === product.id && i.expansionTier === expansionTier
                ? { ...i, quantity: Math.min(MAX_QUANTITY, i.quantity + amount) }
                : i
            );
          }
          return [...state.items, { product, quantity: amount, expansionTier }];
        })(),
      });
      setIsCartOpen(true);
    },
    []
  );

  const removeFromCart = useCallback((productId: string, expansionTier?: number) => {
    emit({
      ...state,
      items: state.items.filter(
        (i) =>
          i.product.id !== productId ||
          (expansionTier !== undefined && i.expansionTier !== expansionTier)
      ),
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, expansionTier?: number) => {
      const matches = (i: CartItem) =>
        i.product.id === productId &&
        (expansionTier === undefined || i.expansionTier === expansionTier);
      if (quantity <= 0) {
        emit({ ...state, items: state.items.filter((i) => !matches(i)) });
        return;
      }
      const capped = Math.min(MAX_QUANTITY, Math.floor(quantity));
      emit({
        ...state,
        items: state.items.map((i) =>
          matches(i) ? { ...i, quantity: capped } : i
        ),
      });
    },
    []
  );

  const clearCart = useCallback(() => {
    emit({ ...state, items: [], promoCode: null });
  }, []);

  const applyPromo = useCallback((code: string) => {
    if (code.trim().toUpperCase() !== VALID_PROMO_CODE) return false;
    emit({ ...state, promoCode: VALID_PROMO_CODE });
    return true;
  }, []);

  const clearPromo = useCallback(() => {
    emit({ ...state, promoCode: null });
  }, []);

  const subtotal = items.reduce((sum, item) => {
    const unitPrice = item.product.price + expansionPrice(item.expansionTier ?? 0);
    return sum + unitPrice * item.quantity;
  }, 0);
  const discount = promoCode ? Math.round(subtotal * PROMO_RATE) : 0;
  const total = subtotal - discount;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isLoaded,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        promoCode,
        applyPromo,
        clearPromo,
        subtotal,
        discount,
        total,
        totalItems,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
