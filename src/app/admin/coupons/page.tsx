"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, Copy } from "lucide-react";

const MOCK_COUPONS = [
  { code: "WELCOME10", type: "Percent", value: "10%", minPurchase: "$0", maxUses: 1000, used: 342, expires: "Dec 31, 2026", active: true },
  { code: "SUMMER25", type: "Percent", value: "25%", minPurchase: "$50", maxUses: 500, used: 189, expires: "Aug 31, 2026", active: true },
  { code: "FLAT20", type: "Fixed", value: "$20", minPurchase: "$100", maxUses: 200, used: 78, expires: "Jun 30, 2026", active: true },
  { code: "VIP50", type: "Percent", value: "50%", minPurchase: "$250", maxUses: 50, used: 50, expires: "Mar 31, 2026", active: false },
];

export default function AdminCouponsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight mb-1">Coupons</h1>
          <p className="text-sm text-muted">{MOCK_COUPONS.length} coupons</p>
        </div>
        <button className="btn-primary text-sm"><Plus size={16} /> Add Coupon</button>
      </div>

      <div className="bg-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                <th className="text-left px-6 py-4 font-medium">Code</th>
                <th className="text-left px-4 py-4 font-medium">Type</th>
                <th className="text-left px-4 py-4 font-medium">Value</th>
                <th className="text-left px-4 py-4 font-medium">Min. Purchase</th>
                <th className="text-left px-4 py-4 font-medium">Usage</th>
                <th className="text-left px-4 py-4 font-medium">Status</th>
                <th className="text-right px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_COUPONS.map((coupon) => (
                <tr key={coupon.code} className="border-b border-border last:border-0 hover:bg-cream/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-cream px-2 py-1 rounded font-mono font-semibold">{coupon.code}</code>
                      <button className="p-1 hover:bg-cream rounded transition-colors" title="Copy"><Copy size={12} className="text-muted" /></button>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-muted">{coupon.type}</td>
                  <td className="px-4 py-4 font-semibold">{coupon.value}</td>
                  <td className="px-4 py-4 text-muted">{coupon.minPurchase}</td>
                  <td className="px-4 py-4 text-muted">{coupon.used}/{coupon.maxUses}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${coupon.active ? "bg-success/10 text-success" : "bg-sale/10 text-sale"}`}>
                      {coupon.active ? "Active" : "Expired"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 hover:bg-cream rounded-lg transition-colors"><Edit size={16} className="text-muted" /></button>
                      <button className="p-1.5 hover:bg-sale/10 rounded-lg transition-colors"><Trash2 size={16} className="text-sale" /></button>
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
