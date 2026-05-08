"use client";

import Link from "next/link";
import { Package, Eye, ChevronRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const MOCK_ORDERS = [
  { id: "TS-A8F3K2", date: "April 28, 2026", total: 168, items: 3, status: "Delivered", statusColor: "text-success" },
  { id: "TS-B7G4L9", date: "April 15, 2026", total: 89, items: 1, status: "Shipped", statusColor: "text-accent-warm" },
  { id: "TS-C2H9M5", date: "March 30, 2026", total: 247, items: 4, status: "Delivered", statusColor: "text-success" },
  { id: "TS-D5J1N8", date: "March 12, 2026", total: 59, items: 2, status: "Delivered", statusColor: "text-success" },
];

export default function OrderHistoryPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-12">
        <AnimatedSection>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">Order History</h1>
        </AnimatedSection>

        <div className="max-w-3xl space-y-4">
          {MOCK_ORDERS.map((order, i) => (
            <AnimatedSection key={order.id} delay={i * 0.08}>
              <Link href={`/account/orders/${order.id}`} className="block bg-card rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Package size={20} className="text-muted" />
                    <span className="font-semibold text-sm">#{order.id}</span>
                  </div>
                  <span className={`text-xs font-semibold ${order.statusColor}`}>{order.status}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>{order.date} · {order.items} item{order.items > 1 ? "s" : ""}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-charcoal">${order.total}</span>
                    <ChevronRight size={16} />
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
