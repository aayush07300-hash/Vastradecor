"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Package, ArrowRight } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <CheckCircle size={72} className="mx-auto mb-6 text-success" strokeWidth={1.5} />
        </motion.div>

        <h1 className="text-3xl font-semibold tracking-tight mb-3">
          Order Confirmed!
        </h1>
        <p className="text-muted mb-2">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <p className="text-sm text-muted mb-8">
          Order #TS-{Math.random().toString(36).substring(2, 8).toUpperCase()}
        </p>

        <div className="bg-card rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Package size={20} className="text-muted" />
            <span className="text-sm font-medium">Estimated Delivery</span>
          </div>
          <p className="text-sm text-muted">
            Your order will arrive in 3-5 business days. You&apos;ll receive a shipping confirmation email with tracking details.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/account/orders" className="btn-secondary text-sm">
            View Order
          </Link>
          <Link href="/collections/all" className="btn-primary text-sm">
            Continue Shopping
            <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
