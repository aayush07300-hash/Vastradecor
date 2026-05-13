"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, Plus, X } from "lucide-react";

export default function NewProductPage() {
  const [formData, setFormData] = useState({
    title: "", description: "", price: "", salePrice: "", category: "",
    inventory: "", tags: "", isFeatured: false, isOnSale: false, isNew: false,
  });
  const [images, setImages] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [newSize, setNewSize] = useState("");

  const addSize = () => {
    if (newSize && !sizes.includes(newSize)) {
      setSizes([...sizes, newSize]);
      setNewSize("");
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="p-2 hover:bg-card rounded-xl transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Add New Product</h1>
          <p className="text-sm text-muted">Fill in the details to create a new product</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        {/* Main Form */}
        <div className="space-y-6">
          <div className="bg-card rounded-2xl p-6 space-y-4">
            <h2 className="font-semibold mb-4">Basic Information</h2>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Title</label>
              <input type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Product title" className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Description</label>
              <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={5} placeholder="Product description..." className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors resize-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Tags (comma separated)</label>
              <input type="text" value={formData.tags} onChange={(e) => setFormData({...formData, tags: e.target.value})} placeholder="e.g. tops, cotton, basics" className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
            </div>
          </div>

          {/* Images */}
          <div className="bg-card rounded-2xl p-6">
            <h2 className="font-semibold mb-4">Product Images</h2>
            <div className="border-2 border-dashed border-border rounded-xl p-10 text-center hover:border-charcoal transition-colors cursor-pointer">
              <Upload size={32} className="mx-auto mb-3 text-muted" />
              <p className="text-sm font-medium mb-1">Drop images here or click to upload</p>
              <p className="text-xs text-muted">PNG, JPG, WEBP up to 5MB</p>
            </div>
          </div>

          {/* Sizes */}
          <div className="bg-card rounded-2xl p-6">
            <h2 className="font-semibold mb-4">Sizes</h2>
            <div className="flex gap-2 mb-3">
              <input type="text" value={newSize} onChange={(e) => setNewSize(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSize())} placeholder="e.g. S, M, L" className="flex-1 px-4 py-2.5 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
              <button onClick={addSize} className="px-4 py-2.5 bg-charcoal text-cream rounded-xl text-sm font-medium">
                <Plus size={16} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <span key={size} className="flex items-center gap-1.5 px-3 py-1.5 bg-cream rounded-full text-xs font-medium">
                  {size}
                  <button onClick={() => setSizes(sizes.filter((s) => s !== size))}><X size={12} /></button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-card rounded-2xl p-6 space-y-4">
            <h2 className="font-semibold">Pricing</h2>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Price ($)</label>
              <input type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} placeholder="0.00" className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Sale Price ($)</label>
              <input type="number" value={formData.salePrice} onChange={(e) => setFormData({...formData, salePrice: e.target.value})} placeholder="Optional" className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 space-y-4">
            <h2 className="font-semibold">Organization</h2>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Category</label>
              <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors">
                <option value="">Select category</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="homeware">Homeware</option>
                <option value="specials">Specials</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Inventory</label>
              <input type="number" value={formData.inventory} onChange={(e) => setFormData({...formData, inventory: e.target.value})} placeholder="0" className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 space-y-3">
            <h2 className="font-semibold mb-2">Flags</h2>
            {[
              { key: "isFeatured", label: "Featured" },
              { key: "isOnSale", label: "On Sale" },
              { key: "isNew", label: "New Arrival" },
            ].map((flag) => (
              <label key={flag.key} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData[flag.key as keyof typeof formData] as boolean} onChange={(e) => setFormData({...formData, [flag.key]: e.target.checked})} className="w-4 h-4 rounded" />
                <span className="text-sm">{flag.label}</span>
              </label>
            ))}
          </div>

          {/* Save Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 btn-secondary text-sm">Save Draft</button>
            <button className="flex-1 btn-primary text-sm">Publish</button>
          </div>
        </div>
      </div>
    </div>
  );
}
