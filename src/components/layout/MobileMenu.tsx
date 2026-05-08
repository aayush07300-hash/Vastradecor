"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X, ChevronRight } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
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
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 bottom-0 w-[85vw] max-w-[380px] bg-cream flex flex-col"
            style={{ zIndex: "var(--z-drawer)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <span className="text-lg font-semibold tracking-[0.15em] uppercase">
                {SITE_NAME}
              </span>
              <button onClick={onClose} className="p-1" aria-label="Close menu">
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            {/* Nav Links */}
            <div className="flex-1 overflow-y-auto py-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between px-6 py-4 text-[15px] font-medium hover:bg-charcoal/5 transition-colors"
                  >
                    {link.label}
                    <ChevronRight size={16} className="text-muted" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom Links */}
            <div className="border-t border-border px-6 py-5 space-y-3">
              <Link
                href="/login"
                onClick={onClose}
                className="block text-sm text-muted hover:text-charcoal transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/wishlist"
                onClick={onClose}
                className="block text-sm text-muted hover:text-charcoal transition-colors"
              >
                Wishlist
              </Link>
              <Link
                href="/faq"
                onClick={onClose}
                className="block text-sm text-muted hover:text-charcoal transition-colors"
              >
                Help Centre
              </Link>
              <Link
                href="/contact"
                onClick={onClose}
                className="block text-sm text-muted hover:text-charcoal transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
