"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "Topshelf",
    siteTagline: "Everyday Celebrations",
    contactEmail: "support@topshelf.com",
    contactPhone: "+03 1234 5678",
    address: "111/5 Ivan St, Melbourne 3000",
    freeShippingThreshold: "100",
    taxRate: "10",
    currency: "USD",
  });

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Settings</h1>
        <p className="text-sm text-muted">Manage your store configuration</p>
      </div>

      {/* General */}
      <div className="bg-card rounded-2xl p-6 space-y-4">
        <h2 className="font-semibold">General</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Store Name</label>
            <input type="text" value={settings.siteName} onChange={(e) => setSettings({...settings, siteName: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Tagline</label>
            <input type="text" value={settings.siteTagline} onChange={(e) => setSettings({...settings, siteTagline: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="bg-card rounded-2xl p-6 space-y-4">
        <h2 className="font-semibold">Contact Information</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Email</label>
            <input type="email" value={settings.contactEmail} onChange={(e) => setSettings({...settings, contactEmail: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Phone</label>
            <input type="text" value={settings.contactPhone} onChange={(e) => setSettings({...settings, contactPhone: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-muted mb-1.5">Address</label>
            <input type="text" value={settings.address} onChange={(e) => setSettings({...settings, address: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
          </div>
        </div>
      </div>

      {/* Commerce */}
      <div className="bg-card rounded-2xl p-6 space-y-4">
        <h2 className="font-semibold">Commerce</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Free Shipping Threshold ($)</label>
            <input type="number" value={settings.freeShippingThreshold} onChange={(e) => setSettings({...settings, freeShippingThreshold: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Tax Rate (%)</label>
            <input type="number" value={settings.taxRate} onChange={(e) => setSettings({...settings, taxRate: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Currency</label>
            <select value={settings.currency} onChange={(e) => setSettings({...settings, currency: e.target.value})} className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors">
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="AUD">AUD ($)</option>
            </select>
          </div>
        </div>
      </div>

      <button className="btn-primary text-sm"><Save size={16} /> Save Changes</button>
    </div>
  );
}
