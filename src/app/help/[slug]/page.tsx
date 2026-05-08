"use client";

import { useParams } from "next/navigation";
import AnimatedSection from "@/components/ui/AnimatedSection";

const HELP_CONTENT: Record<string, { title: string; content: string[] }> = {
  privacy: {
    title: "Privacy Policy",
    content: [
      "At Topshelf, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.",
      "Information We Collect: We collect personal information you provide directly to us, such as your name, email address, postal address, phone number, and payment information when you create an account, make a purchase, or contact us.",
      "How We Use Your Information: We use the information we collect to process your orders, communicate with you about your purchases, send you marketing communications (with your consent), improve our website and services, and comply with legal obligations.",
      "Information Sharing: We do not sell, trade, or otherwise transfer your personal information to third parties except as described in this policy. We may share your information with service providers who assist us in operating our website, processing payments, and fulfilling orders.",
      "Data Security: We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
      "Cookies: Our website uses cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect some functionality.",
      "Your Rights: You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time by clicking the unsubscribe link in our emails.",
      "Contact Us: If you have any questions about this Privacy Policy, please contact us at privacy@topshelf.com.",
    ],
  },
  terms: {
    title: "Terms of Service",
    content: [
      "Welcome to Topshelf. By accessing and using our website, you agree to be bound by these Terms of Service.",
      "Account Registration: You must provide accurate and complete information when creating an account. You are responsible for maintaining the security of your account and password.",
      "Orders and Pricing: All prices are listed in USD and are subject to change without notice. We reserve the right to refuse or cancel any order for any reason, including pricing errors.",
      "Payment: We accept major credit cards, PayPal, and other payment methods as displayed at checkout. Payment is processed securely through our payment provider, Stripe.",
      "Intellectual Property: All content on this website, including text, images, logos, and designs, is the property of Topshelf and is protected by copyright and trademark laws.",
      "Limitation of Liability: Topshelf shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or products.",
      "Governing Law: These terms shall be governed by and construed in accordance with the laws of the State of Victoria, Australia.",
      "Changes to Terms: We reserve the right to update these terms at any time. Continued use of the website constitutes acceptance of the revised terms.",
    ],
  },
  shipping: {
    title: "Shipping Information",
    content: [
      "Standard Shipping: 3-5 business days. Free on orders over $100, otherwise $9.95.",
      "Express Shipping: 1-2 business days. $14.95 flat rate.",
      "International Shipping: 7-14 business days. Rates calculated at checkout based on destination and order weight.",
      "Order Processing: Orders are processed within 1-2 business days. You will receive a confirmation email with tracking information once your order ships.",
      "Tracking: All orders include tracking. You can track your package through the link provided in your shipping confirmation email or through your account dashboard.",
      "Delivery: Packages are delivered by our trusted carrier partners. Please ensure your shipping address is correct and complete to avoid delivery issues.",
      "PO Boxes: We can ship to PO Boxes via standard shipping only. Express shipping requires a physical street address.",
      "Missing Packages: If your package appears delivered but you haven't received it, please wait 48 hours and check with neighbors. If still missing, contact us and we'll investigate.",
    ],
  },
  returns: {
    title: "Returns & Refund Policy",
    content: [
      "Return Window: We accept returns within 30 days of delivery for a full refund.",
      "Condition: Items must be unworn, unwashed, and in original condition with all tags attached. Items that show signs of wear, washing, or alteration cannot be accepted.",
      "How to Return: Log into your account, navigate to your order history, and select 'Return Item.' You'll receive a prepaid return label via email.",
      "Refund Processing: Refunds are processed within 5-7 business days after we receive and inspect your returned item. The refund will be credited to your original payment method.",
      "Exchanges: We don't offer direct exchanges. Please return the unwanted item and place a new order for the desired item.",
      "Sale Items: Items purchased on sale or clearance are final sale and cannot be returned unless defective.",
      "Defective Items: If you receive a defective or damaged item, please contact us within 48 hours of delivery with photos. We'll arrange a replacement or full refund.",
      "Return Shipping: Return shipping is free for domestic orders. International return shipping costs are the responsibility of the customer.",
    ],
  },
  "sizing-guide": {
    title: "Sizing Guide",
    content: [
      "How to Measure: For the most accurate fit, take your measurements over lightweight clothing using a soft measuring tape.",
      "Chest: Measure around the fullest part of your chest, keeping the tape level under your arms and across your back.",
      "Waist: Measure around your natural waistline, the narrowest part of your torso, keeping the tape comfortably snug.",
      "Hips: Stand with feet together and measure around the fullest part of your hips and buttocks.",
      "Inseam: Measure from the crotch seam to the bottom of the leg, along the inside of your leg.",
      "Women's Sizes: XS (0-2, Bust 32-33\"), S (4-6, Bust 34-35\"), M (8-10, Bust 36-37\"), L (12-14, Bust 38-40\"), XL (16-18, Bust 41-43\")",
      "Men's Sizes: S (Chest 35-37\"), M (Chest 38-40\"), L (Chest 41-43\"), XL (Chest 44-46\"), XXL (Chest 47-49\")",
      "Fit Tips: If you're between sizes, we recommend sizing up for a more relaxed fit or sizing down for a more fitted look. Check individual product pages for specific fit recommendations.",
    ],
  },
};

export default function HelpPage() {
  const params = useParams();
  const slug = params.slug as string;
  const page = HELP_CONTENT[slug];

  if (!page) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <p className="text-lg text-muted">Page not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-main py-12 md:py-20">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">{page.title}</h1>
            <div className="bg-card rounded-2xl p-8 md:p-12 space-y-6">
              {page.content.map((paragraph, i) => (
                <p key={i} className="text-sm text-muted leading-relaxed">
                  {paragraph.includes(":") ? (
                    <>
                      <strong className="text-charcoal">{paragraph.split(":")[0]}:</strong>
                      {paragraph.substring(paragraph.indexOf(":") + 1)}
                    </>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </div>
            <p className="text-xs text-muted mt-6 text-center">Last updated: January 2026</p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
