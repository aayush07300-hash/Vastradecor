"use client";

import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <Image src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&h=900&fit=crop" alt="About Topshelf" fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-semibold text-white tracking-tight mb-3">Our Story</h1>
            <p className="text-white/80 text-lg max-w-lg mx-auto">Celebrating everyday moments with quality, style, and purpose.</p>
          </AnimatedSection>
        </div>
      </div>

      <div className="container-main py-16 md:py-24">
        <div className="max-w-3xl mx-auto space-y-16">
          <AnimatedSection>
            <h2 className="text-3xl font-semibold tracking-tight mb-6">Built for everyday living</h2>
            <p className="text-muted leading-relaxed text-lg">Topshelf was born from a simple belief: everyone deserves quality products that don&apos;t break the bank. We curate collections of clothing, homeware, and everyday essentials that blend modern design with lasting quality — all at prices that feel right.</p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { number: "50K+", label: "Happy Customers" },
                { number: "1,200+", label: "Products" },
                { number: "15", label: "Countries Shipped To" },
              ].map((stat) => (
                <div key={stat.label} className="text-center bg-card rounded-2xl p-8">
                  <p className="text-4xl font-semibold tracking-tight mb-1">{stat.number}</p>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop" alt="Quality materials" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight mb-4">Quality without compromise</h3>
                <p className="text-muted leading-relaxed mb-4">Every product in our collection goes through rigorous quality testing. We partner with ethical manufacturers who share our commitment to craftsmanship and sustainability.</p>
                <p className="text-muted leading-relaxed">From organic cotton basics to handcrafted homeware, we believe the everyday things in life should be made to last — and feel good while doing it.</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="bg-charcoal text-cream rounded-3xl p-10 md:p-14 text-center">
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">Our Mission</h3>
              <p className="text-cream/70 text-lg leading-relaxed max-w-xl mx-auto">To make premium quality accessible to everyone. We believe that great design and sustainable practices shouldn&apos;t come with a luxury price tag.</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
