"use client";

import { useState } from "react";
import { CATEGORIES } from "@/lib/constants";
import { Plus, Edit, Trash2, Image as ImageIcon } from "lucide-react";

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight mb-1">Categories</h1>
          <p className="text-sm text-muted">{CATEGORIES.length} categories</p>
        </div>
        <button className="btn-primary text-sm"><Plus size={16} /> Add Category</button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="bg-card rounded-2xl p-5">
            <div className="w-full h-32 bg-cream rounded-xl flex items-center justify-center mb-4">
              <ImageIcon size={32} className="text-muted" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{cat.title}</p>
                <p className="text-xs text-muted">{cat.productCount} products · /{cat.slug}</p>
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 hover:bg-cream rounded-lg transition-colors"><Edit size={16} className="text-muted" /></button>
                <button className="p-1.5 hover:bg-sale/10 rounded-lg transition-colors"><Trash2 size={16} className="text-sale" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
