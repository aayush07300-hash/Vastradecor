"use client";

import { useState } from "react";
import { Search, Eye, ChevronDown } from "lucide-react";

const MOCK_ORDERS = [
  { id: "TS-A8F3K2", customer: "Sarah Johnson", email: "sarah@email.com", total: "$168.00", items: 3, status: "Delivered", payment: "Paid", date: "May 7, 2026" },
  { id: "TS-B7G4L9", customer: "Mike Chen", email: "mike@email.com", total: "$89.00", items: 1, status: "Shipped", payment: "Paid", date: "May 6, 2026" },
  { id: "TS-C2H9M5", customer: "Emily Davis", email: "emily@email.com", total: "$247.00", items: 4, status: "Processing", payment: "Paid", date: "May 5, 2026" },
  { id: "TS-D5J1N8", customer: "James Wilson", email: "james@email.com", total: "$59.00", items: 2, status: "Delivered", payment: "Paid", date: "May 4, 2026" },
  { id: "TS-E9K3P7", customer: "Anna Lee", email: "anna@email.com", total: "$312.00", items: 5, status: "Processing", payment: "Pending", date: "May 3, 2026" },
  { id: "TS-F1L8Q4", customer: "Tom Brown", email: "tom@email.com", total: "$145.00", items: 2, status: "Cancelled", payment: "Refunded", date: "May 2, 2026" },
];

const statusColors: Record<string, string> = {
  Delivered: "bg-success/10 text-success",
  Shipped: "bg-amber-50 text-amber-600",
  Processing: "bg-blue-50 text-blue-600",
  Cancelled: "bg-sale/10 text-sale",
};

const paymentColors: Record<string, string> = {
  Paid: "text-success",
  Pending: "text-amber-600",
  Refunded: "text-sale",
};

export default function AdminOrdersPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Orders</h1>
        <p className="text-sm text-muted">{MOCK_ORDERS.length} total orders</p>
      </div>

      <div className="bg-card rounded-2xl p-4 flex gap-4">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search orders..." className="w-full pl-9 pr-4 py-2 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
        </div>
      </div>

      <div className="bg-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                <th className="text-left px-6 py-4 font-medium">Order</th>
                <th className="text-left px-4 py-4 font-medium">Customer</th>
                <th className="text-left px-4 py-4 font-medium">Items</th>
                <th className="text-left px-4 py-4 font-medium">Total</th>
                <th className="text-left px-4 py-4 font-medium">Payment</th>
                <th className="text-left px-4 py-4 font-medium">Status</th>
                <th className="text-right px-6 py-4 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id} className="border-b border-border last:border-0 hover:bg-cream/50 transition-colors">
                  <td className="px-6 py-4 font-medium">{order.id}</td>
                  <td className="px-4 py-4">
                    <div><p className="font-medium">{order.customer}</p><p className="text-xs text-muted">{order.email}</p></div>
                  </td>
                  <td className="px-4 py-4 text-muted">{order.items}</td>
                  <td className="px-4 py-4 font-medium">{order.total}</td>
                  <td className="px-4 py-4"><span className={`text-xs font-semibold ${paymentColors[order.payment]}`}>{order.payment}</span></td>
                  <td className="px-4 py-4"><span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${statusColors[order.status]}`}>{order.status}</span></td>
                  <td className="px-6 py-4 text-right text-muted">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
