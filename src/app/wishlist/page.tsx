"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/constants";
import ProductCard from "@/components/ui/ProductCard";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function WishlistPage() {
  // Mock wishlist - in real app this would come from auth/API
  const [wishlistIds, setWishlistIds] = useState(["prod-1", "prod-5", "prod-9", "prod-13"]);
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <AnimatedSection className="text-center px-4">
          <Heart size={64} strokeWidth={1} className="text-muted-light mx-auto mb-6" />
          <h1 className="text-3xl font-semibold mb-3">Your wishlist is empty</h1>
          <p className="text-muted mb-8 max-w-sm mx-auto">Save your favorite items for later.</p>
          <Link href="/collections/all" className="btn-primary">
            Explore Products <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-12">
        <AnimatedSection>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Wishlist ({wishlistProducts.length})
            </h1>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {wishlistProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
