"use client";

import { motion } from "framer-motion";
import { TOP_BAR_LINKS } from "@/lib/constants";
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="relative overflow-hidden bg-charcoal text-cream" style={{ zIndex: "var(--z-announcement)" }}>
      {/* Top Links Bar */}
      <div className="hidden md:flex items-center justify-between px-6 py-1.5 text-[11px] tracking-wider opacity-70">
        <div className="flex gap-5">
          {TOP_BAR_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:opacity-100 transition-opacity link-underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Marquee Banner */}
      <div className="border-t border-white/10 py-2 overflow-hidden">
        <div className="announcement-marquee">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4">
              <span className="text-[11px] tracking-[0.15em] uppercase font-medium whitespace-nowrap">
                Free shipping on orders over $100
              </span>
              <span className="w-1 h-1 rounded-full bg-cream/40 flex-shrink-0" />
              <span className="text-[11px] tracking-[0.15em] uppercase font-medium whitespace-nowrap">
                GET 10% OFF YOUR FIRST ORDER
              </span>
              <span className="w-1 h-1 rounded-full bg-cream/40 flex-shrink-0" />
              <span className="text-[11px] tracking-[0.15em] uppercase font-medium whitespace-nowrap">
                Free returns within 30 days
              </span>
              <span className="w-1 h-1 rounded-full bg-cream/40 flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
