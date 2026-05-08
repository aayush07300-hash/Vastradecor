"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Minus,
  Plus,
  Star,
  ChevronDown,
  Truck,
  RotateCcw,
  Shield,
  Share2,
} from "lucide-react";
import { getProductBySlug, getRelatedProducts, TESTIMONIALS } from "@/lib/constants";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import ProductCard from "@/components/ui/ProductCard";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);

  const addItem = useCartStore((s) => s.addItem);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>("description");
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-2">Product not found</h1>
          <Link href="/collections/all" className="text-sm text-muted hover:text-charcoal link-underline">
            Browse all products
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product);
  const discount = product.salePrice ? getDiscountPercentage(product.price, product.salePrice) : 0;

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Breadcrumb */}
      <div className="container-main pt-6 pb-4">
        <nav className="flex items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/collections/${product.categorySlug}`} className="hover:text-charcoal transition-colors">
            {product.categorySlug.charAt(0).toUpperCase() + product.categorySlug.slice(1)}
          </Link>
          <span>/</span>
          <span className="text-charcoal">{product.title}</span>
        </nav>
      </div>

      {/* Product Section */}
      <div className="container-main pb-16">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Left - Images */}
          <AnimatedSection direction="left">
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-[3/4] bg-card rounded-2xl overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={product.images[selectedImage]}
                      alt={product.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Sale Badge */}
                {product.isOnSale && (
                  <div className="absolute top-4 left-4">
                    <span className="badge badge-sale text-sm">-{discount}%</span>
                  </div>
                )}

                {/* Wishlist */}
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`absolute top-4 right-4 p-3 rounded-full transition-all ${
                    isWishlisted ? "bg-charcoal text-cream" : "bg-white/90 text-charcoal hover:bg-white"
                  }`}
                >
                  <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Thumbnail Strip */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative w-20 h-24 rounded-xl overflow-hidden border-2 transition-colors ${
                        selectedImage === i ? "border-charcoal" : "border-transparent"
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Right - Details */}
          <AnimatedSection direction="right" className="flex flex-col">
            {/* Category + Badges */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-muted tracking-wider uppercase">{product.category}</span>
              {product.isBestSeller && <span className="badge badge-best-seller text-[10px]">Best Seller</span>}
              {product.isNew && <span className="badge badge-new text-[10px]">New</span>}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.round(product.rating) ? "#111111" : "none"}
                    stroke="#111111"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="text-sm text-muted">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className={`text-2xl font-semibold ${product.salePrice ? "text-sale" : ""}`}>
                {formatPrice(product.salePrice || product.price)}
              </span>
              {product.salePrice && (
                <>
                  <span className="text-lg text-muted line-through">{formatPrice(product.price)}</span>
                  <span className="badge badge-sale">Save {discount}%</span>
                </>
              )}
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-medium mb-3">
                  Color: <span className="text-muted">{selectedColor || product.colors[0].name}</span>
                </p>
                <div className="flex gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-9 h-9 rounded-full border-2 transition-all ${
                        (selectedColor || product.colors![0].name) === color.name
                          ? "border-charcoal scale-110"
                          : "border-border hover:border-muted"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium">
                    Size: <span className="text-muted">{selectedSize || "Select a size"}</span>
                  </p>
                  <Link href="/help/sizing-guide" className="text-xs text-muted hover:text-charcoal link-underline">
                    Size guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-11 px-4 rounded-xl border text-sm font-medium transition-all ${
                        selectedSize === size
                          ? "bg-charcoal text-cream border-charcoal"
                          : "border-border hover:border-charcoal bg-card"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-medium mb-3">Quantity</p>
              <div className="inline-flex items-center border border-border rounded-full bg-card">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-cream rounded-l-full transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-cream rounded-r-full transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-3 mb-6">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-full text-sm font-semibold tracking-wide transition-all ${
                  addedToCart
                    ? "bg-success text-white"
                    : "bg-charcoal text-cream hover:bg-charcoal/90"
                }`}
              >
                {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
              </motion.button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 rounded-full border transition-all ${
                  isWishlisted
                    ? "bg-charcoal text-cream border-charcoal"
                    : "border-border hover:border-charcoal"
                }`}
              >
                <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
              <button className="p-4 rounded-full border border-border hover:border-charcoal transition-colors">
                <Share2 size={20} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-5 border-t border-b border-border mb-6">
              <div className="flex flex-col items-center text-center gap-1.5">
                <Truck size={20} className="text-muted" />
                <span className="text-[11px] text-muted">Free shipping over $100</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <RotateCcw size={20} className="text-muted" />
                <span className="text-[11px] text-muted">Easy 30-day returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <Shield size={20} className="text-muted" />
                <span className="text-[11px] text-muted">Secure checkout</span>
              </div>
            </div>

            {/* Accordion Details */}
            <div className="space-y-0">
              {[
                {
                  id: "description",
                  title: "Description",
                  content: product.description,
                },
                {
                  id: "shipping",
                  title: "Shipping & Returns",
                  content:
                    "Free standard shipping on orders over $100. Express shipping available at checkout. Easy returns within 30 days of purchase. Items must be unworn with original tags attached.",
                },
                {
                  id: "care",
                  title: "Care Instructions",
                  content:
                    "Machine wash cold with like colors. Tumble dry low. Do not bleach. Iron on low heat if needed. See care label for specific instructions.",
                },
              ].map((item) => (
                <div key={item.id} className="border-b border-border">
                  <button
                    onClick={() =>
                      setActiveAccordion(activeAccordion === item.id ? null : item.id)
                    }
                    className="w-full flex items-center justify-between py-4 text-sm font-medium hover:text-charcoal/80 transition-colors"
                  >
                    {item.title}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        activeAccordion === item.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeAccordion === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-muted leading-relaxed pb-4">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-card">
          <div className="container-main">
            <AnimatedSection>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
                You may also like
              </h2>
            </AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
