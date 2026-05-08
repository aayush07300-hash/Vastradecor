"use client";

import { Plus, Edit, Trash2, Image as ImageIcon } from "lucide-react";

const MOCK_BANNERS = [
  { id: "1", title: "Everyday Celebrations", image: "hero-1.jpg", link: "/collections/all", active: true, position: 0 },
  { id: "2", title: "50% OFF Sale", image: "hero-2.jpg", link: "/collections/sale", active: true, position: 1 },
  { id: "3", title: "New Arrivals", image: "hero-3.jpg", link: "/collections/specials", active: true, position: 2 },
];

export default function AdminBannersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight mb-1">Banners</h1>
          <p className="text-sm text-muted">Manage hero carousel banners</p>
        </div>
        <button className="btn-primary text-sm"><Plus size={16} /> Add Banner</button>
      </div>

      <div className="grid gap-4">
        {MOCK_BANNERS.map((banner) => (
          <div key={banner.id} className="bg-card rounded-2xl p-5 flex items-center gap-5">
            <div className="w-32 h-20 bg-cream rounded-xl flex items-center justify-center flex-shrink-0">
              <ImageIcon size={24} className="text-muted" />
            </div>
            <div className="flex-1">
              <p className="font-medium">{banner.title}</p>
              <p className="text-xs text-muted mt-0.5">Link: {banner.link} · Position: {banner.position + 1}</p>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${banner.active ? "bg-success/10 text-success" : "bg-muted/10 text-muted"}`}>
              {banner.active ? "Active" : "Inactive"}
            </span>
            <div className="flex gap-1">
              <button className="p-1.5 hover:bg-cream rounded-lg transition-colors"><Edit size={16} className="text-muted" /></button>
              <button className="p-1.5 hover:bg-sale/10 rounded-lg transition-colors"><Trash2 size={16} className="text-sale" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
