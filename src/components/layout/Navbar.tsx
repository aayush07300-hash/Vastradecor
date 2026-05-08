"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, ShoppingBag, User, Heart, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { useCartStore } from "@/store/cart-store";
import MobileMenu from "./MobileMenu";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const totalItems = useCartStore((s) => s.totalItems);
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 transition-all duration-500 ${
          scrolled
            ? "glass shadow-[var(--shadow-navbar)]"
            : "bg-cream"
        }`}
        style={{ zIndex: "var(--z-navbar)" }}
      >
        <nav className="container-main">
          <div className="flex items-center justify-between h-16 md:h-[72px]">
            {/* Left - Menu (mobile) + Logo */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-1 -ml-1"
                aria-label="Open menu"
              >
                <Menu size={22} strokeWidth={1.5} />
              </button>

              <Link href="/" className="flex items-center">
                <span className="text-lg md:text-xl font-semibold tracking-[0.15em] uppercase">
                  {SITE_NAME}
                </span>
              </Link>
            </div>

            {/* Center - Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[13px] font-medium tracking-wide text-charcoal/80 hover:text-charcoal transition-colors link-underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right - Actions */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <AnimatePresence>
                {searchOpen ? (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 200, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden md:flex items-center overflow-hidden"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      className="w-full bg-transparent text-sm border-b border-charcoal/20 py-1 outline-none placeholder:text-muted"
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && searchQuery) {
                          window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
                        }
                        if (e.key === "Escape") setSearchOpen(false);
                      }}
                    />
                    <button onClick={() => setSearchOpen(false)} className="p-1 ml-1">
                      <X size={16} strokeWidth={1.5} />
                    </button>
                  </motion.div>
                ) : (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"
                    aria-label="Search"
                  >
                    <Search size={20} strokeWidth={1.5} />
                  </button>
                )}
              </AnimatePresence>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="hidden md:flex p-2 hover:bg-charcoal/5 rounded-full transition-colors"
                aria-label="Wishlist"
              >
                <Heart size={20} strokeWidth={1.5} />
              </Link>

              {/* User */}
              <Link
                href="/login"
                className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"
                aria-label="Account"
              >
                <User size={20} strokeWidth={1.5} />
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-2 hover:bg-charcoal/5 rounded-full transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {totalItems() > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-charcoal text-cream text-[10px] font-semibold rounded-full flex items-center justify-center"
                  >
                    {totalItems()}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Cart Drawer */}
      <CartDrawer />
    </>
  );
}
