"use client";

import Link from "next/link";
import { User, Package, Heart, MapPin, Settings, LogOut, ChevronRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function AccountPage() {
  // Mock user data
  const user = { name: "John Doe", email: "john@example.com", memberSince: "January 2025" };

  const menuItems = [
    { icon: Package, label: "Order History", href: "/account/orders", description: "View and track your orders" },
    { icon: Heart, label: "Wishlist", href: "/wishlist", description: "Your saved items" },
    { icon: MapPin, label: "Addresses", href: "/account/addresses", description: "Manage shipping addresses" },
    { icon: Settings, label: "Account Settings", href: "/account/settings", description: "Update your profile and preferences" },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-12 md:py-20">
        <AnimatedSection>
          <div className="max-w-2xl mx-auto">
            {/* Profile Header */}
            <div className="bg-card rounded-2xl p-8 mb-6 flex items-center gap-5">
              <div className="w-16 h-16 bg-charcoal text-cream rounded-full flex items-center justify-center text-xl font-semibold">
                {user.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-xl font-semibold">{user.name}</h1>
                <p className="text-sm text-muted">{user.email}</p>
                <p className="text-xs text-muted mt-0.5">Member since {user.memberSince}</p>
              </div>
            </div>

            {/* Menu Items */}
            <div className="bg-card rounded-2xl overflow-hidden mb-6">
              {menuItems.map((item, i) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-4 px-6 py-5 hover:bg-cream transition-colors ${
                    i < menuItems.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <div className="p-2 bg-cream rounded-xl">
                    <item.icon size={20} className="text-muted" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted">{item.description}</p>
                  </div>
                  <ChevronRight size={16} className="text-muted" />
                </Link>
              ))}
            </div>

            {/* Sign Out */}
            <button className="w-full bg-card rounded-2xl px-6 py-5 flex items-center gap-4 text-sale hover:bg-cream transition-colors">
              <div className="p-2 bg-sale/10 rounded-xl">
                <LogOut size={20} />
              </div>
              <span className="text-sm font-medium">Sign Out</span>
            </button>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
