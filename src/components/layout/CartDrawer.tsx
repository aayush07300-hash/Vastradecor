"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, shipping, total, totalItems } =
    useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40"
            style={{ zIndex: "var(--z-drawer)" }}
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-card flex flex-col"
            style={{ zIndex: "var(--z-drawer)", boxShadow: "var(--shadow-drawer)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={20} strokeWidth={1.5} />
                <span className="text-[15px] font-semibold tracking-wide">
                  Your Cart ({totalItems()})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-1 hover:bg-charcoal/5 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Free Shipping Banner */}
            {subtotal() < 100 && subtotal() > 0 && (
              <div className="px-6 py-3 bg-cream">
                <div className="flex items-center justify-between text-xs text-muted mb-1.5">
                  <span>Add {formatPrice(100 - subtotal())} more for free shipping</span>
                  <span>{formatPrice(100)}</span>
                </div>
                <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-charcoal rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((subtotal() / 100) * 100, 100)}%` }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} strokeWidth={1} className="text-muted-light mb-4" />
                  <p className="text-[15px] font-medium mb-1">Your cart is empty</p>
                  <p className="text-sm text-muted mb-6">
                    Add items to your cart to see them here
                  </p>
                  <Link
                    href="/collections/all"
                    onClick={closeCart}
                    className="btn-primary text-sm"
                  >
                    Continue Shopping
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}-${item.color}`}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4"
                      >
                        {/* Image */}
                        <Link
                          href={`/products/${item.product.slug}`}
                          onClick={closeCart}
                          className="relative w-20 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-cream"
                        >
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.title}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </Link>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/products/${item.product.slug}`}
                            onClick={closeCart}
                            className="text-sm font-medium leading-tight hover:underline line-clamp-1"
                          >
                            {item.product.title}
                          </Link>
                          <p className="text-xs text-muted mt-0.5">
                            {item.product.category}
                            {item.size && ` · ${item.size}`}
                            {item.color && ` · ${item.color}`}
                          </p>

                          <div className="flex items-center justify-between mt-3">
                            {/* Quantity */}
                            <div className="flex items-center gap-0 border border-border rounded-full">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1,
                                    item.size,
                                    item.color
                                  )
                                }
                                className="p-1.5 hover:bg-cream rounded-l-full transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-7 text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1,
                                    item.size,
                                    item.color
                                  )
                                }
                                className="p-1.5 hover:bg-cream rounded-r-full transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                {formatPrice(
                                  (item.product.salePrice || item.product.price) * item.quantity
                                )}
                              </p>
                              {item.product.salePrice && (
                                <p className="text-[11px] text-muted line-through">
                                  {formatPrice(item.product.price * item.quantity)}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.product.id, item.size, item.color)}
                          className="self-start p-0.5 text-muted hover:text-charcoal transition-colors"
                          aria-label="Remove item"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer - Totals & Checkout */}
            {items.length > 0 && (
              <div className="border-t border-border px-6 py-5 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Shipping</span>
                  <span className="font-medium">
                    {shipping() === 0 ? "Free" : formatPrice(shipping())}
                  </span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-border">
                  <span className="font-semibold">Total</span>
                  <span className="font-semibold">{formatPrice(total())}</span>
                </div>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn-primary w-full mt-3 text-sm"
                >
                  Checkout
                  <ArrowRight size={16} />
                </Link>

                <button
                  onClick={closeCart}
                  className="w-full text-center text-sm text-muted hover:text-charcoal transition-colors py-1"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
