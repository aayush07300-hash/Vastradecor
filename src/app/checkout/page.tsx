"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Lock, CreditCard, Truck, Check } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

const STEPS = ["Shipping", "Payment", "Review"];

export default function CheckoutPage() {
  const { items, subtotal, shipping, tax, total } = useCartStore();
  const [step, setStep] = useState(0);
  const [shippingInfo, setShippingInfo] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    street: "", apartment: "", city: "", state: "", zip: "", country: "United States",
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center text-center px-4">
        <div>
          <h1 className="text-2xl font-semibold mb-3">Your cart is empty</h1>
          <Link href="/collections/all" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-8 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/cart" className="flex items-center gap-2 text-sm text-muted hover:text-charcoal transition-colors">
            <ArrowLeft size={16} />
            Back to cart
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <Lock size={14} />
            Secure Checkout
          </div>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                  i <= step ? "bg-charcoal text-cream" : "bg-border text-muted"
                }`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:inline ${i <= step ? "text-charcoal" : "text-muted"}`}>
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-12 h-px ${i < step ? "bg-charcoal" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8 lg:gap-12">
          {/* Form Area */}
          <div className="bg-card rounded-2xl p-6 md:p-8">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <Truck size={20} />
                    Shipping Information
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">First Name</label>
                      <input type="text" value={shippingInfo.firstName} onChange={(e) => setShippingInfo({...shippingInfo, firstName: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">Last Name</label>
                      <input type="text" value={shippingInfo.lastName} onChange={(e) => setShippingInfo({...shippingInfo, lastName: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-muted mb-1.5">Email</label>
                      <input type="email" value={shippingInfo.email} onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-muted mb-1.5">Phone</label>
                      <input type="tel" value={shippingInfo.phone} onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-muted mb-1.5">Street Address</label>
                      <input type="text" value={shippingInfo.street} onChange={(e) => setShippingInfo({...shippingInfo, street: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-muted mb-1.5">Apartment, suite, etc. (optional)</label>
                      <input type="text" value={shippingInfo.apartment} onChange={(e) => setShippingInfo({...shippingInfo, apartment: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">City</label>
                      <input type="text" value={shippingInfo.city} onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">State</label>
                      <input type="text" value={shippingInfo.state} onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">ZIP Code</label>
                      <input type="text" value={shippingInfo.zip} onChange={(e) => setShippingInfo({...shippingInfo, zip: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">Country</label>
                      <input type="text" value={shippingInfo.country} onChange={(e) => setShippingInfo({...shippingInfo, country: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                  </div>
                </motion.div>
              )}
              {step === 1 && (
                <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <CreditCard size={20} />
                    Payment Method
                  </h2>
                  <div className="space-y-4">
                    <div className="p-4 border-2 border-charcoal rounded-xl bg-cream/50">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-4 h-4 rounded-full border-[5px] border-charcoal" />
                        <span className="text-sm font-medium">Credit / Debit Card</span>
                      </div>
                      <div className="space-y-3 pl-7">
                        <div>
                          <label className="block text-xs font-medium text-muted mb-1.5">Card Number</label>
                          <input type="text" placeholder="1234 5678 9012 3456" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-muted mb-1.5">Expiry</label>
                            <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-muted mb-1.5">CVC</label>
                            <input type="text" placeholder="123" className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border border-border rounded-xl cursor-pointer hover:border-charcoal transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full border-2 border-border" />
                        <span className="text-sm font-medium">PayPal</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-xl font-semibold mb-6">Review Order</h2>
                  <div className="space-y-4 mb-6">
                    {items.map((item) => (
                      <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                        <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                          <Image src={item.product.images[0]} alt={item.product.title} fill className="object-cover" sizes="64px" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.product.title}</p>
                          <p className="text-xs text-muted">Qty: {item.quantity}{item.size ? ` · ${item.size}` : ""}</p>
                        </div>
                        <p className="text-sm font-medium">{formatPrice((item.product.salePrice || item.product.price) * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Shipping to:</span>
                      <span>{shippingInfo.firstName} {shippingInfo.lastName}</span>
                    </div>
                    {shippingInfo.street && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted">Address:</span>
                        <span>{shippingInfo.street}, {shippingInfo.city}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              {step > 0 ? (
                <button onClick={() => setStep(step - 1)} className="btn-secondary text-sm">
                  <ArrowLeft size={16} />
                  Back
                </button>
              ) : (
                <div />
              )}
              {step < 2 ? (
                <button onClick={() => setStep(step + 1)} className="btn-primary text-sm">
                  Continue
                  <ArrowRight size={16} />
                </button>
              ) : (
                <Link href="/checkout/success" className="btn-primary text-sm">
                  Place Order
                  <Lock size={14} />
                </Link>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-card rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatPrice(subtotal())}</span></div>
                <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{shipping() === 0 ? <span className="text-success">Free</span> : formatPrice(shipping())}</span></div>
                <div className="flex justify-between"><span className="text-muted">Tax</span><span>{formatPrice(tax())}</span></div>
                <div className="border-t border-border pt-3 flex justify-between font-semibold text-base">
                  <span>Total</span><span>{formatPrice(total())}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
