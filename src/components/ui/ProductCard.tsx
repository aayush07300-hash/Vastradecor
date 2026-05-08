"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const effectivePrice = product.salePrice || product.price;
  const discount = product.salePrice
    ? getDiscountPercentage(product.price, product.salePrice)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group product-card"
    >
      {/* Image Container */}
      <Link href={`/products/${product.slug}`} className="relative block aspect-[3/4] img-zoom bg-cream">
        {/* Loading Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton" />
        )}
        
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onLoad={() => setImageLoaded(true)}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isOnSale && <span className="badge badge-sale">Sale</span>}
          {product.isClearance && <span className="badge badge-clearance">Clearance</span>}
          {product.isBestSeller && <span className="badge badge-best-seller">Best Seller</span>}
          {product.isNew && <span className="badge badge-new">New</span>}
        </div>

        {/* Quick Actions - appear on hover */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsWishlisted(!isWishlisted);
            }}
            className={`p-2 rounded-full transition-all duration-300 ${
              isWishlisted
                ? "bg-charcoal text-cream"
                : "bg-white/90 text-charcoal hover:bg-white"
            }`}
            aria-label="Add to wishlist"
          >
            <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>

        {/* Quick Add - bottom overlay */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addItem(product, 1, product.sizes?.[0], product.colors?.[0]?.name);
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-charcoal/90 hover:bg-charcoal text-cream rounded-full text-xs font-medium tracking-wide transition-colors backdrop-blur-sm"
          >
            <ShoppingBag size={14} />
            Quick Add
          </button>
        </motion.div>
      </Link>

      {/* Details */}
      <div className="p-4">
        <p className="text-[11px] text-muted tracking-wider uppercase mb-1">
          {product.category}
        </p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium leading-tight mb-2 group-hover:underline line-clamp-1">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${product.salePrice ? "text-sale" : ""}`}>
            {formatPrice(effectivePrice)}
          </span>
          {product.salePrice && (
            <>
              <span className="text-xs text-muted line-through">
                {formatPrice(product.price)}
              </span>
              <span className="text-[10px] font-semibold text-sale bg-sale/10 px-1.5 py-0.5 rounded">
                -{discount}%
              </span>
            </>
          )}
        </div>

        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1.5 mt-2.5">
            {product.colors.map((color) => (
              <div
                key={color.hex}
                className="w-4 h-4 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
