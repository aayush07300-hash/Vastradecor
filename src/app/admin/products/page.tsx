"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Edit, Trash2, Eye, MoreVertical } from "lucide-react";
import { PRODUCTS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

export default function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const products = PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight mb-1">Products</h1>
          <p className="text-sm text-muted">{PRODUCTS.length} total products</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary text-sm">
          <Plus size={16} />
          Add Product
        </Link>
      </div>

      {/* Search/Filter Bar */}
      <div className="bg-card rounded-2xl p-4 flex items-center gap-4">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                <th className="text-left px-6 py-4 font-medium">Product</th>
                <th className="text-left px-4 py-4 font-medium">Category</th>
                <th className="text-left px-4 py-4 font-medium">Price</th>
                <th className="text-left px-4 py-4 font-medium">Inventory</th>
                <th className="text-left px-4 py-4 font-medium">Status</th>
                <th className="text-right px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-border last:border-0 hover:bg-cream/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-12 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                        <Image src={product.images[0]} alt={product.title} fill className="object-cover" sizes="40px" />
                      </div>
                      <div>
                        <p className="font-medium line-clamp-1">{product.title}</p>
                        <p className="text-xs text-muted">{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-muted">{product.category}</td>
                  <td className="px-4 py-4">
                    <div>
                      <p className={product.salePrice ? "text-sale font-medium" : ""}>{formatPrice(product.salePrice || product.price)}</p>
                      {product.salePrice && <p className="text-xs text-muted line-through">{formatPrice(product.price)}</p>}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`text-xs font-semibold ${product.inventory < 10 ? "text-sale" : product.inventory < 25 ? "text-accent-warm" : "text-success"}`}>
                      {product.inventory} in stock
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-1">
                      {product.isOnSale && <span className="badge badge-sale text-[10px]">Sale</span>}
                      {product.isBestSeller && <span className="badge badge-best-seller text-[10px]">Best</span>}
                      {product.isNew && <span className="badge badge-new text-[10px]">New</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Link href={`/products/${product.slug}`} className="p-1.5 hover:bg-cream rounded-lg transition-colors" title="View">
                        <Eye size={16} className="text-muted" />
                      </Link>
                      <button className="p-1.5 hover:bg-cream rounded-lg transition-colors" title="Edit">
                        <Edit size={16} className="text-muted" />
                      </button>
                      <button className="p-1.5 hover:bg-sale/10 rounded-lg transition-colors" title="Delete">
                        <Trash2 size={16} className="text-sale" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
