"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { expansionCapacity, expansionPrice } from "@/data/products";

export default function CartDrawer() {
  const {
    items,
    isLoaded,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    total,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="animate-fade-in absolute inset-0 bg-[#17191b]/50 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 flex w-full min-w-0 max-w-full sm:w-[min(100vw,28rem)]">
        <div className="animate-drawer-in flex h-full w-full min-w-0 max-w-full flex-col border-l border-[#c5c6ca]/40 bg-[#f9faf7] shadow-2xl">
          {/* Drawer Header */}
          <div className="flex min-w-0 items-center justify-between gap-3 border-b border-[#c5c6ca]/30 bg-white px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex min-w-0 items-center gap-2">
              <span className="material-symbols-outlined text-[#191c1b] text-xl">
                shopping_bag
              </span>
              <h2 className="min-w-0 truncate text-base font-bold text-[#191c1b] sm:text-lg">
                Your Cart ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3f4f1] text-[#44474a] transition-colors hover:text-[#191c1b]"
              aria-label="Close cart"
            >
              <span className="material-symbols-outlined text-[18px]">
                close
              </span>
            </button>
          </div>

          {/* Order and payment details */}
          <div className="flex min-w-0 items-start gap-2 border-b border-[#bcf511]/30 bg-[#bcf511]/20 px-4 py-3 text-xs font-semibold leading-5 text-[#151f00] sm:px-6">
            <span className="material-symbols-outlined mt-0.5 shrink-0 text-[16px] text-[#4d6700]">
              verified
            </span>
            <span className="min-w-0 break-words">No online payment — confirm your order with us on WhatsApp</span>
          </div>

          {/* Item List */}
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4 sm:px-6">
            {!isLoaded ? (
              <p role="status" className="py-16 text-center text-sm text-[#6b6e70]">
                Checking your saved cart…
              </p>
            ) : items.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#edeeeb] flex items-center justify-center text-[#6b6e70] mb-4">
                  <span className="material-symbols-outlined text-3xl">
                    shopping_cart_checkout
                  </span>
                </div>
                <h3 className="font-bold text-lg text-[#191c1b]">
                  Your cart is empty
                </h3>
                <p className="text-sm text-[#44474a] mt-1 max-w-xs">
                  Discover reliable LiFePO4 battery power stations designed for
                  outage resilience.
                </p>
                <Link
                  href="/power-stations"
                  onClick={() => setIsCartOpen(false)}
                  className="mt-6 inline-flex items-center justify-center min-h-11 px-6 py-2.5 rounded-lg bg-[#17191b] text-white text-sm font-semibold hover:bg-[#bcf511] hover:text-[#151f00] transition-colors"
                >
                  Explore Power Stations
                </Link>
              </div>
            ) : (
              items.map(({ product, quantity, expansionTier = 0 }) => (
                <div
                  key={`${product.id}-${expansionTier}`}
                  className="wq-card flex min-w-0 items-center gap-3 border border-[#c5c6ca]/30 bg-white p-3 shadow-xs sm:gap-3.5 sm:p-4"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#c5c6ca]/20 bg-[#f3f4f1] p-2 sm:h-20 sm:w-20">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="break-words text-sm font-bold leading-5 text-[#191c1b]">
                      {product.name}
                    </h4>
                    <p className="mt-0.5 break-words text-[11px] leading-4 text-[#6b6e70] sm:text-xs">
                      {(product.capacityWh + expansionCapacity(expansionTier)).toLocaleString()} Wh • {product.acContinuousW}W Pure Sine
                      {expansionTier > 0 && ` • +${expansionTier} Expansion Pack${expansionTier > 1 ? "s" : ""}`}
                    </p>
                    <p className="text-sm font-black text-[#191c1b] mt-1">
                      PKR {((product.price + expansionPrice(expansionTier)) * quantity).toLocaleString()}
                    </p>

                    <div className="mt-2 flex min-w-0 flex-wrap items-center justify-start gap-x-2 gap-y-1.5 sm:justify-between sm:gap-x-3">
                      <div className="flex shrink-0 items-center overflow-hidden rounded-lg border border-[#c5c6ca]/40 bg-[#f9faf7]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1, expansionTier)}
                          className="flex h-10 w-9 items-center justify-center text-[#191c1b] hover:bg-[#edeeeb] sm:h-11 sm:w-11"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="w-7 text-center text-xs font-bold sm:w-8">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1, expansionTier)}
                          className="flex h-10 w-9 items-center justify-center text-[#191c1b] hover:bg-[#edeeeb] sm:h-11 sm:w-11"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id, expansionTier)}
                        className="inline-flex min-h-10 items-center text-xs font-medium text-[#ba1a1a] hover:underline sm:min-h-11"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {isLoaded && items.length > 0 && (
            <div className="space-y-3 border-t border-[#c5c6ca]/30 bg-white px-4 py-4 sm:px-6 sm:py-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex min-w-0 items-baseline justify-between gap-3 text-[#44474a]">
                  <span>Subtotal</span>
                  <span className="shrink-0 text-right font-semibold tabular-nums text-[#191c1b]">
                    PKR {subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex min-w-0 items-baseline justify-between gap-3 text-[#44474a]">
                  <span className="min-w-0 break-words">WhatsApp Order Confirmation</span>
                  <span className="shrink-0 font-bold text-[#4d6700]">FREE</span>
                </div>
                <div className="flex min-w-0 items-baseline justify-between gap-3 border-t border-[#c5c6ca]/30 pt-2 text-base font-extrabold text-[#191c1b]">
                  <span className="min-w-0">Total Amount</span>
                  <span className="shrink-0 text-right text-lg tabular-nums">PKR {total.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#bcf511] px-3 py-3 text-center text-sm font-bold tracking-wide text-[#151f00] shadow-md transition-all hover:bg-[#b9f208]"
                >
                  <span>Proceed to Checkout</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full min-h-11 py-2.5 text-xs text-[#6b6e70] hover:text-[#191c1b] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
