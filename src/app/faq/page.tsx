"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const FAQ_DATA = [
  {
    category: "Orders & Shipping",
    items: [
      { q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business day delivery. Free standard shipping on orders over $100." },
      { q: "Do you ship internationally?", a: "Yes! We ship to 15+ countries worldwide. International shipping typically takes 7-14 business days depending on the destination." },
      { q: "How can I track my order?", a: "Once your order ships, you'll receive a confirmation email with a tracking number. You can also track your order through your account dashboard." },
      { q: "Can I change or cancel my order?", a: "Orders can be modified or cancelled within 1 hour of placement. After that, please contact our support team for assistance." },
    ],
  },
  {
    category: "Returns & Refunds",
    items: [
      { q: "What is your return policy?", a: "We offer free returns within 30 days of purchase. Items must be unworn, unwashed, and have original tags attached." },
      { q: "How do I initiate a return?", a: "Log into your account, go to Order History, and select 'Return Item' next to the product. You'll receive a prepaid return label via email." },
      { q: "When will I receive my refund?", a: "Refunds are processed within 5-7 business days after we receive your returned item. The refund will be credited to your original payment method." },
    ],
  },
  {
    category: "Products & Sizing",
    items: [
      { q: "How do I find my size?", a: "Check our detailed sizing guide available on each product page. We provide measurements in both inches and centimeters for all clothing items." },
      { q: "Are your products sustainably made?", a: "We're committed to sustainability. Many of our products use organic cotton, recycled materials, and are made in factories that meet strict ethical standards." },
      { q: "Do you restock sold-out items?", a: "Popular items are restocked regularly. You can sign up for email notifications on any product page to be alerted when it's back in stock." },
    ],
  },
  {
    category: "Account & Payment",
    items: [
      { q: "What payment methods do you accept?", a: "We accept all major credit cards (Visa, Mastercard, AMEX), PayPal, Apple Pay, and Google Pay." },
      { q: "Is my payment information secure?", a: "Absolutely. We use industry-standard SSL encryption and never store your full payment details. All transactions are processed through Stripe." },
      { q: "How do I reset my password?", a: "Click 'Forgot Password' on the login page. You'll receive an email with a link to create a new password." },
    ],
  },
];

export default function FAQPage() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-12 md:py-20">
        <AnimatedSection className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">Frequently Asked Questions</h1>
          <p className="text-muted max-w-md mx-auto">Find answers to common questions about orders, shipping, returns, and more.</p>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto space-y-10">
          {FAQ_DATA.map((section, sIdx) => (
            <AnimatedSection key={section.category} delay={sIdx * 0.1}>
              <h2 className="text-xs font-semibold tracking-[0.15em] uppercase text-muted mb-4">
                {section.category}
              </h2>
              <div className="bg-card rounded-2xl overflow-hidden">
                {section.items.map((item, i) => {
                  const key = `${sIdx}-${i}`;
                  return (
                    <div key={key} className={i < section.items.length - 1 ? "border-b border-border" : ""}>
                      <button
                        onClick={() => setOpenItem(openItem === key ? null : key)}
                        className="w-full flex items-center justify-between pp-5 px-6 py-5 text-sm font-medium text-left hover:bg-cream/50 transition-colors"
                      >
                        {item.q}
                        <ChevronDown size={16} className={`flex-shrink-0 ml-4 transition-transform ${openItem === key ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {openItem === key && (
                          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                            <p className="px-6 pb-5 text-sm text-muted leading-relaxed">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
