"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const STATS = [
  {
    title: "Total Revenue",
    value: "$48,290",
    change: "+12.5%",
    isPositive: true,
    icon: DollarSign,
    period: "vs last month",
  },
  {
    title: "Orders",
    value: "385",
    change: "+8.2%",
    isPositive: true,
    icon: ShoppingCart,
    period: "vs last month",
  },
  {
    title: "Customers",
    value: "2,847",
    change: "+15.3%",
    isPositive: true,
    icon: Users,
    period: "vs last month",
  },
  {
    title: "Products",
    value: "124",
    change: "-2.1%",
    isPositive: false,
    icon: Package,
    period: "since last week",
  },
];

const RECENT_ORDERS = [
  { id: "TS-A8F3K2", customer: "Sarah Johnson", total: "$168.00", status: "Delivered", date: "2 hours ago" },
  { id: "TS-B7G4L9", customer: "Mike Chen", total: "$89.00", status: "Shipped", date: "5 hours ago" },
  { id: "TS-C2H9M5", customer: "Emily Davis", total: "$247.00", status: "Processing", date: "1 day ago" },
  { id: "TS-D5J1N8", customer: "James Wilson", total: "$59.00", status: "Delivered", date: "1 day ago" },
  { id: "TS-E9K3P7", customer: "Anna Lee", total: "$312.00", status: "Processing", date: "2 days ago" },
];

const TOP_PRODUCTS = [
  { name: "Slim Fit Chinos", sales: 128, revenue: "$10,112" },
  { name: "Classic Denim Jeans", sales: 97, revenue: "$8,633" },
  { name: "Cotton Pajama Set", sales: 85, revenue: "$4,165" },
  { name: "Cropped Denim Jeans", sales: 76, revenue: "$6,764" },
  { name: "Merino Wool Sweater", sales: 64, revenue: "$5,696" },
];

const statusColors: Record<string, string> = {
  Delivered: "bg-success/10 text-success",
  Shipped: "bg-accent-warm/10 text-accent-warm",
  Processing: "bg-blue-50 text-blue-600",
  Cancelled: "bg-sale/10 text-sale",
};

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Dashboard</h1>
        <p className="text-sm text-muted">Welcome back. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="bg-card rounded-2xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-2.5 bg-cream rounded-xl">
                <stat.icon size={20} className="text-charcoal" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold ${stat.isPositive ? "text-success" : "text-sale"}`}>
                {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
            <p className="text-xs text-muted mt-1">{stat.period}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6">
        {/* Recent Orders */}
        <div className="bg-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold">Recent Orders</h2>
            <a href="/admin/orders" className="text-xs text-muted hover:text-charcoal transition-colors">View all</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                  <th className="text-left pb-3 font-medium">Order</th>
                  <th className="text-left pb-3 font-medium">Customer</th>
                  <th className="text-left pb-3 font-medium">Total</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                  <th className="text-right pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_ORDERS.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0">
                    <td className="py-3 font-medium">{order.id}</td>
                    <td className="py-3 text-muted">{order.customer}</td>
                    <td className="py-3">{order.total}</td>
                    <td className="py-3">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${statusColors[order.status] || ""}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-right text-muted">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold">Top Products</h2>
            <a href="/admin/products" className="text-xs text-muted hover:text-charcoal transition-colors">View all</a>
          </div>
          <div className="space-y-4">
            {TOP_PRODUCTS.map((product, i) => (
              <div key={product.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-cream flex items-center justify-center text-[11px] font-semibold text-muted">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-muted">{product.sales} sales</p>
                  </div>
                </div>
                <span className="text-sm font-semibold">{product.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue Chart Placeholder */}
      <div className="bg-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold">Revenue Overview</h2>
          <div className="flex gap-2">
            {["7D", "30D", "90D", "1Y"].map((period) => (
              <button
                key={period}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  period === "30D" ? "bg-charcoal text-cream" : "bg-cream hover:bg-cream-dark"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
        {/* Chart placeholder */}
        <div className="h-64 bg-cream rounded-xl flex items-center justify-center">
          <div className="text-center">
            <TrendingUp size={40} className="mx-auto mb-2 text-muted-light" />
            <p className="text-sm text-muted">Revenue chart will display here</p>
            <p className="text-xs text-muted">Connect Stripe for real analytics</p>
          </div>
        </div>
      </div>
    </div>
  );
}
