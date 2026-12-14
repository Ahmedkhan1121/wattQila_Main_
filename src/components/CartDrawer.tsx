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

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="animate-drawer-in w-screen max-w-md bg-[#f9faf7] shadow-2xl flex flex-col border-l border-[#c5c6ca]/40">
          {/* Drawer Header */}
          <div className="px-6 py-5 bg-white border-b border-[#c5c6ca]/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#191c1b] text-xl">
                shopping_bag
              </span>
              <h2 className="text-lg font-bold text-[#191c1b]">
                Your Cart ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="w-11 h-11 rounded-full bg-[#f3f4f1] text-[#44474a] hover:text-[#191c1b] flex items-center justify-center transition-colors"
              aria-label="Close cart"
            >
              <span className="material-symbols-outlined text-[18px]">
                close
              </span>
            </button>
          </div>

          {/* Order and payment details */}
          <div className="bg-[#bcf511]/20 px-6 py-2.5 border-b border-[#bcf511]/30 flex items-center gap-2 text-xs font-semibold text-[#151f00]">
            <span className="material-symbols-outlined text-[16px] text-[#4d6700]">
              verified
            </span>
            <span>No online payment — confirm your order with us on WhatsApp</span>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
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
                  className="wq-card shadow-xs bg-white p-4 border border-[#c5c6ca]/30 flex gap-3.5 items-center"
                >
                  <div className="w-20 h-20 rounded-xl bg-[#f3f4f1] flex items-center justify-center p-2 shrink-0 border border-[#c5c6ca]/20">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-[#191c1b] truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#6b6e70] mt-0.5">
                      {(product.capacityWh + expansionCapacity(expansionTier)).toLocaleString()} Wh • {product.acContinuousW}W Pure Sine
                      {expansionTier > 0 && ` • +${expansionTier} Expansion Pack${expansionTier > 1 ? "s" : ""}`}
                    </p>
                    <p className="text-sm font-black text-[#191c1b] mt-1">
                      PKR {((product.price + expansionPrice(expansionTier)) * quantity).toLocaleString()}
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#c5c6ca]/40 rounded-lg overflow-hidden bg-[#f9faf7]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1, expansionTier)}
                          className="w-11 h-11 flex items-center justify-center hover:bg-[#edeeeb] text-[#191c1b]"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1, expansionTier)}
                          className="w-11 h-11 flex items-center justify-center hover:bg-[#edeeeb] text-[#191c1b]"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id, expansionTier)}
                        className="text-xs text-[#ba1a1a] hover:underline font-medium min-h-11 inline-flex items-center"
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
            <div className="px-6 py-5 bg-white border-t border-[#c5c6ca]/30 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#44474a]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#191c1b]">
                    PKR {subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#44474a]">
                  <span>WhatsApp Order Confirmation</span>
                  <span className="text-[#4d6700] font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-[#191c1b] text-base font-extrabold pt-2 border-t border-[#c5c6ca]/30">
                  <span>Total Amount</span>
                  <span className="text-lg">PKR {total.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-11 py-3.5 rounded-xl bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] font-bold text-sm tracking-wide transition-all shadow-md"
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
