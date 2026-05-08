"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, ChevronDown, X, Grid3X3, LayoutGrid } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { getProductsByCategory, CATEGORIES } from "@/lib/constants";

const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest", value: "newest" },
  { label: "Best Selling", value: "best-selling" },
];

const PRICE_RANGES = [
  { label: "Under $25", min: 0, max: 25 },
  { label: "$25 - $50", min: 25, max: 50 },
  { label: "$50 - $100", min: 50, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "Over $200", min: 200, max: Infinity },
];

export default function CollectionPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<{ min: number; max: number } | null>(null);
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [showSort, setShowSort] = useState(false);

  const category = CATEGORIES.find((c) => c.slug === slug);
  const categoryTitle =
    slug === "all"
      ? "All Products"
      : slug === "sale"
      ? "On Sale"
      : slug === "specials"
      ? "Special Buys"
      : category?.title || slug.charAt(0).toUpperCase() + slug.slice(1);

  const allProducts = getProductsByCategory(slug);

  const filteredProducts = useMemo(() => {
    let products = [...allProducts];

    // Price filter
    if (priceRange) {
      products = products.filter((p) => {
        const price = p.salePrice || p.price;
        return price >= priceRange.min && price <= priceRange.max;
      });
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        products.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case "price-desc":
        products.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case "newest":
        products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case "best-selling":
        products.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return products;
  }, [allProducts, sortBy, priceRange]);

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <AnimatedSection>
        <div className="container-main pt-12 pb-8">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-2">
            {categoryTitle}
          </h1>
          <p className="text-muted text-sm">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
          </p>
        </div>
      </AnimatedSection>

      {/* Toolbar */}
      <div className="sticky top-16 md:top-[72px] bg-cream/90 backdrop-blur-md border-b border-border z-10">
        <div className="container-main py-3 flex items-center justify-between gap-4">
          {/* Left - Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 border border-border rounded-full hover:bg-card transition-colors"
          >
            <SlidersHorizontal size={16} />
            Filters
            {priceRange && (
              <span className="w-1.5 h-1.5 rounded-full bg-charcoal" />
            )}
          </button>

          {/* Right - Sort + Grid */}
          <div className="flex items-center gap-3">
            {/* Sort Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowSort(!showSort)}
                className="flex items-center gap-2 text-sm font-medium px-4 py-2 border border-border rounded-full hover:bg-card transition-colors"
              >
                Sort by: {SORT_OPTIONS.find((s) => s.value === sortBy)?.label}
                <ChevronDown size={14} className={`transition-transform ${showSort ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {showSort && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 top-full mt-2 bg-card rounded-xl shadow-lg border border-border overflow-hidden min-w-[200px] z-20"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSortBy(option.value);
                          setShowSort(false);
                        }}
                        className={`block w-full text-left px-4 py-2.5 text-sm hover:bg-cream transition-colors ${
                          sortBy === option.value ? "font-semibold bg-cream" : ""
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Grid Toggle (desktop) */}
            <div className="hidden md:flex items-center border border-border rounded-full overflow-hidden">
              <button
                onClick={() => setGridCols(3)}
                className={`p-2 ${gridCols === 3 ? "bg-charcoal text-cream" : "hover:bg-cream"} transition-colors`}
                aria-label="3 columns"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-2 ${gridCols === 4 ? "bg-charcoal text-cream" : "hover:bg-cream"} transition-colors`}
                aria-label="4 columns"
              >
                <Grid3X3 size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-border"
            >
              <div className="container-main py-5">
                <div className="flex flex-wrap gap-6">
                  {/* Price Range */}
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider uppercase mb-3 text-muted">
                      Price
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {PRICE_RANGES.map((range) => (
                        <button
                          key={range.label}
                          onClick={() =>
                            setPriceRange(
                              priceRange?.min === range.min ? null : range
                            )
                          }
                          className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                            priceRange?.min === range.min
                              ? "bg-charcoal text-cream border-charcoal"
                              : "border-border hover:border-charcoal"
                          }`}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clear Filters */}
                {priceRange && (
                  <button
                    onClick={() => setPriceRange(null)}
                    className="mt-4 flex items-center gap-1 text-xs text-muted hover:text-charcoal transition-colors"
                  >
                    <X size={12} />
                    Clear all filters
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Product Grid */}
      <div className="container-main py-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg font-medium mb-2">No products found</p>
            <p className="text-sm text-muted">Try adjusting your filters</p>
          </div>
        ) : (
          <div className={`grid grid-cols-2 gap-4 md:gap-6 ${
            gridCols === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
          }`}>
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
