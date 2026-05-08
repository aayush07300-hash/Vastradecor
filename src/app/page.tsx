"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import AnimatedSection, { StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import ProductCard from "@/components/ui/ProductCard";
import {
  HERO_BANNERS,
  CATEGORIES,
  PRODUCTS,
  TESTIMONIALS,
  SOCIAL_IMAGES,
  HOMEWARE_TABS,
  getSaleProducts,
  getBestSellers,
} from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

// ─── Hero Section ───────────────────────────────────
function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActiveIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {HERO_BANNERS.map((banner, i) => (
            <div key={banner.id} className="relative flex-[0_0_100%] min-w-0">
              <div className="relative h-[85vh] md:h-[90vh] overflow-hidden">
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover"
                  priority={i === 0}
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                
                <div className="absolute inset-0 flex items-end">
                  <div className="container-main pb-16 md:pb-24 w-full">
                    <AnimatePresence mode="wait">
                      {activeIndex === i && (
                        <motion.div
                          key={banner.id}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                          className="max-w-xl"
                        >
                          {banner.title === "50% OFF" ? (
                            <>
                              <div className="flex items-baseline gap-3 mb-3">
                                <span className="text-7xl md:text-9xl font-semibold text-white leading-none tracking-tighter">
                                  50%
                                </span>
                                <span className="text-4xl md:text-6xl font-semibold text-white leading-none tracking-tight">
                                  OFF
                                </span>
                              </div>
                              <p className="text-white/80 text-base md:text-lg mb-6 max-w-md">
                                {banner.subtitle}
                              </p>
                            </>
                          ) : (
                            <>
                              <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-4 tracking-tight leading-[1.05]">
                                {banner.title}
                              </h1>
                              <p className="text-white/80 text-base md:text-lg mb-6 max-w-md">
                                {banner.subtitle}
                              </p>
                            </>
                          )}
                          <Link href={banner.link} className="btn-primary bg-cream text-charcoal hover:bg-white">
                            {banner.buttonText}
                            <ArrowRight size={16} />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {HERO_BANNERS.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              activeIndex === i ? "w-8 bg-white" : "w-1.5 bg-white/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

// ─── Category Section ───────────────────────────────
function CategorySection() {
  return (
    <section className="py-[var(--spacing-section)]">
      <div className="container-main">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 tracking-tight">
            Shop by Category
          </h2>
        </AnimatedSection>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-7 md:overflow-visible">
          {CATEGORIES.map((cat, i) => (
            <AnimatedSection key={cat.id} delay={i * 0.06}>
              <Link
                href={`/collections/${cat.slug}`}
                className="group block flex-shrink-0 w-[140px] md:w-auto"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden img-zoom mb-3">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 140px, 200px"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
                </div>
                <p className="text-sm font-medium text-center">{cat.title}</p>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Deals Section with Countdown ───────────────────
function DealsSection() {
  const saleProducts = getSaleProducts();
  const [timeLeft, setTimeLeft] = useState({ days: 43, hours: 12, mins: 35, secs: 52 });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 43);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-[var(--spacing-section)] bg-card">
      <div className="container-main">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2">
                The latest deals are here!
              </h2>
              <p className="text-muted">Best deals at best prices.</p>
            </div>
            {/* Countdown */}
            <div className="flex gap-3">
              {[
                { value: timeLeft.days, label: "Days" },
                { value: timeLeft.hours, label: "Hrs" },
                { value: timeLeft.mins, label: "Min" },
                { value: timeLeft.secs, label: "Sec" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center bg-cream rounded-xl w-14 h-16 justify-center"
                >
                  <span className="text-lg font-semibold leading-none">
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] text-muted mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {saleProducts.slice(0, 4).map((product, i) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} index={i} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

// ─── Promotional Banner ─────────────────────────────
function PromoBanner() {
  return (
    <section className="py-[var(--spacing-section)]">
      <div className="container-main">
        <AnimatedSection>
          <div className="relative rounded-3xl overflow-hidden">
            <div className="grid md:grid-cols-2 min-h-[400px] md:min-h-[500px]">
              {/* Left - Image */}
              <div className="relative h-64 md:h-auto">
                <Image
                  src="https://images.unsplash.com/photo-1631947430066-48c30d57b943?w=800&h=600&fit=crop"
                  alt="Pajama Sets"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Right - Content */}
              <div className="bg-charcoal text-cream flex items-center p-10 md:p-16">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-cream/60 mb-4">
                    Limited Time
                  </p>
                  <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4 leading-tight">
                    On selected<br />pajama sets.
                  </h2>
                  <Link
                    href="/collections/specials"
                    className="inline-flex items-center gap-2 text-sm font-medium border-b border-cream/40 pb-1 hover:border-cream transition-colors group"
                  >
                    See all products
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Feature Section: Dream Home ────────────────────
function DreamHomeSection() {
  return (
    <section className="py-[var(--spacing-section)] bg-card">
      <div className="container-main">
        <AnimatedSection>
          <div className="relative rounded-3xl overflow-hidden min-h-[500px] md:min-h-[600px]">
            <Image
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&h=700&fit=crop"
              alt="Dream Home Collection"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container-main">
                <div className="max-w-md">
                  <p className="text-xs tracking-[0.2em] uppercase text-white/60 mb-4">
                    Just Landed
                  </p>
                  <h2 className="text-4xl md:text-6xl font-semibold text-white tracking-tight mb-3 leading-[1.1]">
                    Design your<br />dream home
                  </h2>
                  <p className="text-white/70 mb-6">New products. Available now.</p>
                  <Link href="/collections/homeware" className="btn-primary bg-cream text-charcoal hover:bg-white">
                    Shop Homeware
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Product Row Section ────────────────────────────
function ProductRowSection() {
  const pantsProducts = PRODUCTS.filter(
    (p) => p.category === "Pants"
  ).slice(0, 4);

  return (
    <section className="py-[var(--spacing-section)]">
      <div className="container-main">
        <AnimatedSection>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Shop Pants
            </h2>
            <Link
              href="/collections/all"
              className="text-sm font-medium text-muted hover:text-charcoal transition-colors link-underline"
            >
              Shop All
            </Link>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {pantsProducts.map((product, i) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} index={i} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

// ─── Clearance Section ──────────────────────────────
function ClearanceSection() {
  const womenProducts = PRODUCTS.filter((p) => p.categorySlug === "women").slice(0, 5);

  return (
    <section className="py-[var(--spacing-section)] bg-card">
      <div className="container-main">
        <div className="grid md:grid-cols-[1fr_2.5fr] gap-8">
          {/* Left - CTA */}
          <AnimatedSection direction="left" className="flex flex-col justify-center">
            <span className="badge badge-clearance w-fit mb-4">Clearance</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4 leading-tight">
              For those<br />who shine.
            </h2>
            <Link href="/collections/women" className="btn-secondary w-fit text-sm">
              Shop Women
              <ArrowRight size={16} />
            </Link>
          </AnimatedSection>

          {/* Right - Products scroll */}
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-5 md:overflow-visible">
            {womenProducts.map((product, i) => (
              <div key={product.id} className="flex-shrink-0 w-[160px] md:w-auto">
                <ProductCard product={product} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ───────────────────────────────────
function TestimonialsSection() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 4000, stopOnInteraction: true })]
  );

  return (
    <section className="py-[var(--spacing-section)]">
      <div className="container-main">
        <AnimatedSection className="text-center mb-10">
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="#111111" stroke="none" />
            ))}
          </div>
          <p className="text-muted text-sm">1,000+ reviews</p>
        </AnimatedSection>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] min-w-0"
              >
                <div className="bg-card rounded-2xl p-8 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="#111111" stroke="none" />
                    ))}
                  </div>
                  <h4 className="font-semibold text-sm mb-3">{testimonial.title}</h4>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {testimonial.comment}
                  </p>
                  <p className="text-sm font-medium mt-4 pt-4 border-t border-border">
                    {testimonial.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Homeware Tabs Section ──────────────────────────
function HomewareTabsSection() {
  const [activeTab, setActiveTab] = useState("lamps");

  const homewareProducts = PRODUCTS.filter((p) => p.categorySlug === "homeware");

  return (
    <section className="py-[var(--spacing-section)] bg-card">
      <div className="container-main">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
              Find products the<br />whole family will love.
            </h2>
            <Link
              href="/collections/homeware"
              className="text-sm font-medium text-muted hover:text-charcoal transition-colors link-underline"
            >
              View All Homeware
            </Link>
          </div>
        </AnimatedSection>

        {/* Tabs */}
        <AnimatedSection delay={0.1}>
          <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8 -mx-4 px-4 md:mx-0 md:px-0">
            {HOMEWARE_TABS.map((tab) => (
              <button
                key={tab.slug}
                onClick={() => setActiveTab(tab.slug)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.slug
                    ? "bg-charcoal text-cream"
                    : "bg-cream text-charcoal hover:bg-cream-dark"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {homewareProducts.slice(0, 4).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <ProductCard product={product} index={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Social Gallery ─────────────────────────────────
function SocialGallery() {
  return (
    <section className="py-[var(--spacing-section)]">
      <div className="container-main">
        <AnimatedSection className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2">
            Get social with us
          </h2>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted hover:text-charcoal transition-colors"
          >
            @Topshelf_HQ
          </a>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {SOCIAL_IMAGES.map((img, i) => (
            <StaggerItem key={i}>
              <div className="relative aspect-square rounded-xl overflow-hidden img-zoom cursor-pointer">
                <Image src={img} alt={`Social post ${i + 1}`} fill className="object-cover" sizes="(max-width: 768px) 33vw, 16vw" />
                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

// ─── Main Homepage ──────────────────────────────────
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <DealsSection />
      <PromoBanner />
      <DreamHomeSection />
      <ProductRowSection />
      <ClearanceSection />
      <TestimonialsSection />
      <HomewareTabsSection />
      <SocialGallery />
    </>
  );
}
