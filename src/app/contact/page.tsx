"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-12 md:py-20">
        <AnimatedSection className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">Get in Touch</h1>
          <p className="text-muted max-w-md mx-auto">We&apos;d love to hear from you. Send us a message and we&apos;ll respond within 24 hours.</p>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_1.5fr] gap-8 lg:gap-12">
          {/* Info Cards */}
          <AnimatedSection direction="left" className="space-y-4">
            {[
              { icon: Mail, title: "Email Us", info: "support@topshelf.com", sub: "We reply within 24 hours" },
              { icon: Phone, title: "Call Us", info: "+03 1234 5678", sub: "Mon - Fri, 9AM - 5PM" },
              { icon: MapPin, title: "Visit Us", info: "111/5 Ivan St", sub: "Melbourne 3000, Australia" },
              { icon: Clock, title: "Hours", info: "Monday - Friday", sub: "9:00 AM - 5:00 PM AEST" },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-2xl p-5 flex items-start gap-4">
                <div className="p-2.5 bg-cream rounded-xl"><item.icon size={20} className="text-muted" /></div>
                <div>
                  <p className="text-sm font-semibold mb-0.5">{item.title}</p>
                  <p className="text-sm text-charcoal">{item.info}</p>
                  <p className="text-xs text-muted">{item.sub}</p>
                </div>
              </div>
            ))}
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection direction="right">
            <div className="bg-card rounded-2xl p-8">
              {sent ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={28} className="text-success" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2">Message Sent!</h2>
                  <p className="text-sm text-muted">Thank you for reaching out. We&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">Name</label>
                      <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">Email</label>
                      <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Subject</label>
                    <input type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} required className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Message</label>
                    <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={5} required className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full text-sm">
                    Send Message <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
