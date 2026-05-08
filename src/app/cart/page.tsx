"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, ShoppingBag, ArrowRight, Truck, Tag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, shipping, tax, total } = useCartStore();
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <AnimatedSection className="text-center px-4">
          <ShoppingBag size={64} strokeWidth={1} className="text-muted-light mx-auto mb-6" />
          <h1 className="text-3xl font-semibold mb-3">Your cart is empty</h1>
          <p className="text-muted mb-8 max-w-sm mx-auto">
            Looks like you haven&apos;t added anything to your cart yet.
          </p>
          <Link href="/collections/all" className="btn-primary">
            Continue Shopping
            <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-12">
        <AnimatedSection>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            Shopping Cart
          </h1>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8 lg:gap-12">
          {/* Cart Items */}
          <div>
            {/* Free Shipping Banner */}
            {subtotal() < 100 && (
              <div className="bg-card rounded-2xl p-4 mb-6 flex items-center gap-3">
                <Truck size={20} className="text-muted flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Add {formatPrice(100 - subtotal())} more for free shipping
                  </p>
                  <div className="w-full h-1.5 bg-border rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-charcoal rounded-full"
                      animate={{ width: `${Math.min((subtotal() / 100) * 100, 100)}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Items */}
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-card rounded-2xl p-4 md:p-6 flex gap-4 md:gap-6"
                  >
                    {/* Image */}
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="relative w-24 h-32 md:w-32 md:h-40 rounded-xl overflow-hidden flex-shrink-0 bg-cream"
                    >
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.title}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <p className="text-xs text-muted tracking-wider uppercase mb-1">
                            {item.product.category}
                          </p>
                          <Link href={`/products/${item.product.slug}`}>
                            <h3 className="text-sm md:text-base font-medium hover:underline">
                              {item.product.title}
                            </h3>
                          </Link>
                          {(item.size || item.color) && (
                            <p className="text-xs text-muted mt-1">
                              {item.size && `Size: ${item.size}`}
                              {item.size && item.color && " · "}
                              {item.color && `Color: ${item.color}`}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.size, item.color)}
                          className="p-1.5 text-muted hover:text-charcoal hover:bg-cream rounded-full transition-colors"
                          aria-label="Remove"
                        >
                          <X size={18} />
                        </button>
                      </div>

                      <div className="mt-auto flex items-end justify-between pt-4">
                        {/* Quantity */}
                        <div className="flex items-center border border-border rounded-full">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1, item.size, item.color)
                            }
                            className="p-2 hover:bg-cream rounded-l-full transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-10 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1, item.size, item.color)
                            }
                            className="p-2 hover:bg-cream rounded-r-full transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-base font-semibold">
                            {formatPrice((item.product.salePrice || item.product.price) * item.quantity)}
                          </p>
                          {item.product.salePrice && (
                            <p className="text-xs text-muted line-through">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-card rounded-2xl p-6 md:p-8">
              <h2 className="text-lg font-semibold mb-6">Order Summary</h2>

              {/* Coupon */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Coupon code"
                      className="w-full pl-10 pr-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors bg-cream"
                    />
                  </div>
                  <button
                    onClick={() => {
                      if (couponCode) setCouponApplied(true);
                    }}
                    className="px-4 py-2.5 bg-charcoal text-cream rounded-xl text-sm font-medium hover:bg-charcoal/90 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-xs text-success mt-2">Coupon applied successfully!</p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Shipping</span>
                  <span className="font-medium">
                    {shipping() === 0 ? (
                      <span className="text-success">Free</span>
                    ) : (
                      formatPrice(shipping())
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Estimated Tax</span>
                  <span className="font-medium">{formatPrice(tax())}</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-sm text-success">
                    <span>Discount</span>
                    <span>-{formatPrice(subtotal() * 0.1)}</span>
                  </div>
                )}
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-semibold">{formatPrice(total())}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <Link href="/checkout" className="btn-primary w-full text-sm">
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/collections/all"
                className="block text-center text-sm text-muted hover:text-charcoal mt-4 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
