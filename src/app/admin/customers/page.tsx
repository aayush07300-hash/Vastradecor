"use client";

import { Search, Mail } from "lucide-react";

const MOCK_CUSTOMERS = [
  { name: "Sarah Johnson", email: "sarah@email.com", orders: 12, spent: "$2,340", joined: "Jan 2025" },
  { name: "Mike Chen", email: "mike@email.com", orders: 8, spent: "$1,120", joined: "Mar 2025" },
  { name: "Emily Davis", email: "emily@email.com", orders: 15, spent: "$3,890", joined: "Nov 2024" },
  { name: "James Wilson", email: "james@email.com", orders: 5, spent: "$445", joined: "Jun 2025" },
  { name: "Anna Lee", email: "anna@email.com", orders: 22, spent: "$5,670", joined: "Sep 2024" },
  { name: "Tom Brown", email: "tom@email.com", orders: 3, spent: "$267", joined: "Dec 2025" },
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Customers</h1>
        <p className="text-sm text-muted">{MOCK_CUSTOMERS.length} registered customers</p>
      </div>

      <div className="bg-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                <th className="text-left px-6 py-4 font-medium">Customer</th>
                <th className="text-left px-4 py-4 font-medium">Orders</th>
                <th className="text-left px-4 py-4 font-medium">Total Spent</th>
                <th className="text-right px-6 py-4 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_CUSTOMERS.map((customer) => (
                <tr key={customer.email} className="border-b border-border last:border-0 hover:bg-cream/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-charcoal text-cream rounded-full flex items-center justify-center text-xs font-semibold">{customer.name.charAt(0)}</div>
                      <div><p className="font-medium">{customer.name}</p><p className="text-xs text-muted">{customer.email}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-4">{customer.orders}</td>
                  <td className="px-4 py-4 font-medium">{customer.spent}</td>
                  <td className="px-6 py-4 text-right text-muted">{customer.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
