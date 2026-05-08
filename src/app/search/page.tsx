"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search as SearchIcon } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { searchProducts } from "@/lib/constants";
import type { Product } from "@/types";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(query);
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (query) {
      setResults(searchProducts(query));
      setSearchQuery(query);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery) {
      window.history.pushState({}, "", `/search?q=${encodeURIComponent(searchQuery)}`);
      setResults(searchProducts(searchQuery));
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-12">
        <AnimatedSection>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">Search</h1>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mb-10">
            <div className="relative">
              <SearchIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-2xl text-base outline-none focus:border-charcoal transition-colors"
                autoFocus
              />
            </div>
          </form>
        </AnimatedSection>

        {/* Results */}
        {query && (
          <AnimatedSection delay={0.1}>
            <p className="text-sm text-muted mb-6">
              {results.length} result{results.length !== 1 ? "s" : ""} for &quot;{query}&quot;
            </p>

            {results.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {results.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-lg font-medium mb-2">No results found</p>
                <p className="text-sm text-muted">
                  Try searching for something else
                </p>
              </div>
            )}
          </AnimatedSection>
        )}
      </div>
    </div>
  );
}
