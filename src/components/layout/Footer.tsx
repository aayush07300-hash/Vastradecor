"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, Phone, Clock, Globe, MessageCircle, Share2 } from "lucide-react";
import { FOOTER_SECTIONS, SITE_NAME } from "@/lib/constants";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-charcoal text-cream">
      {/* Contact Info Bar */}
      <div className="border-b border-white/10">
        <div className="container-main py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <Clock size={18} className="mt-0.5 text-cream/60 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase mb-1">Customer Support</p>
              <p className="text-sm text-cream/60">Mon - Fri, 9:00AM - 5:00PM</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={18} className="mt-0.5 text-cream/60 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase mb-1">Call Us</p>
              <p className="text-sm text-cream/60">+03 1234 5678</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail size={18} className="mt-0.5 text-cream/60 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase mb-1">Email Us</p>
              <p className="text-sm text-cream/60">support@topshelf.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={18} className="mt-0.5 text-cream/60 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase mb-1">Visit Our Store</p>
              <p className="text-sm text-cream/60">111/5 Ivan St, Melbourne 3000</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-main py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-2 tracking-tight">Join our newsletter</h3>
            <p className="text-sm text-cream/60 mb-5">
              Sign up for our newsletter & receive 10% off.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
                className="flex-1 bg-white/10 border border-white/15 rounded-full px-4 py-2.5 text-sm placeholder:text-cream/40 outline-none focus:border-cream/40 transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-cream text-charcoal rounded-full text-sm font-medium hover:bg-white transition-colors"
              >
                {subscribed ? "Subscribed!" : "Sign Up"}
              </button>
            </form>

            {/* Social */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" aria-label="Instagram">
                <Globe size={16} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" aria-label="Twitter">
                <MessageCircle size={16} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" aria-label="Facebook">
                <Share2 size={16} />
              </a>
            </div>
          </div>

          {/* Link Sections */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase mb-4 text-cream/80">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/50 hover:text-cream transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-main py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase">{SITE_NAME}</span>
            <span className="text-xs text-cream/40">
              © {new Date().getFullYear()} TopShelf. All rights reserved.
            </span>
          </div>
          <div className="flex gap-4">
            <Link href="/help/terms" className="text-xs text-cream/40 hover:text-cream/70 transition-colors">
              Terms of Service
            </Link>
            <Link href="/help/privacy" className="text-xs text-cream/40 hover:text-cream/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/help/returns" className="text-xs text-cream/40 hover:text-cream/70 transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
