import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...\n");

  // ─── Clean existing data ───────────────────────────
  await prisma.wishlist.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.banner.deleteMany();
  await prisma.address.deleteMany();
  await prisma.user.deleteMany();

  console.log("✓ Cleared existing data");

  // ─── Users ─────────────────────────────────────────
  const adminPassword = await bcrypt.hash("admin123", 12);
  const userPassword = await bcrypt.hash("password123", 12);

  const admin = await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@topshelf.com",
      passwordHash: adminPassword,
      role: "ADMIN",
      provider: "email",
    },
  });

  const user = await prisma.user.create({
    data: {
      name: "John Doe",
      email: "john@example.com",
      passwordHash: userPassword,
      role: "USER",
      provider: "email",
    },
  });

  console.log("✓ Created users (admin@topshelf.com / admin123)");

  // ─── Categories ────────────────────────────────────
  const categories = await Promise.all([
    prisma.category.create({ data: { title: "Tops", slug: "tops", image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&h=700&fit=crop", description: "Premium tops collection" } }),
    prisma.category.create({ data: { title: "Pants", slug: "pants", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=700&fit=crop", description: "Tailored pants for every occasion" } }),
    prisma.category.create({ data: { title: "Outerwear", slug: "outerwear", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=700&fit=crop", description: "Layer up in style" } }),
    prisma.category.create({ data: { title: "Dresses", slug: "dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=700&fit=crop", description: "Elegant dresses" } }),
    prisma.category.create({ data: { title: "Pajamas", slug: "pajamas", image: "https://images.unsplash.com/photo-1631947430066-48c30d57b943?w=600&h=700&fit=crop", description: "Comfortable loungewear" } }),
    prisma.category.create({ data: { title: "Homeware", slug: "homeware", image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=600&h=700&fit=crop", description: "Beautiful home essentials" } }),
  ]);

  const catMap: Record<string, string> = {};
  categories.forEach((c) => (catMap[c.slug] = c.id));

  console.log("✓ Created 6 categories");

  // ─── Products ──────────────────────────────────────
  const products = [
    {
      title: "Slim Fit Chinos", slug: "men-slim-fit-chinos",
      description: "Tailored slim-fit chinos crafted from premium stretch cotton. Features a modern slim silhouette with a comfortable mid-rise waist.",
      price: 79, inventory: 45, categoryId: catMap.pants,
      images: ["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&h=1000&fit=crop", "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&h=1000&fit=crop"],
      tags: ["pants", "men", "chinos"], isFeatured: true, isBestSeller: true,
      variants: [
        { size: "S", color: "Khaki", colorHex: "#C3B091", inventory: 10 },
        { size: "M", color: "Khaki", colorHex: "#C3B091", inventory: 15 },
        { size: "L", color: "Khaki", colorHex: "#C3B091", inventory: 10 },
        { size: "XL", color: "Khaki", colorHex: "#C3B091", inventory: 10 },
      ],
    },
    {
      title: "Classic Denim Jeans", slug: "men-classic-denim-jeans",
      description: "Timeless straight-leg denim jeans in premium Japanese selvedge denim. Classic 5-pocket design with button fly.",
      price: 89, inventory: 30, categoryId: catMap.pants,
      images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=1000&fit=crop", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&h=1000&fit=crop"],
      tags: ["pants", "men", "denim"], isFeatured: true, isBestSeller: true,
      variants: [
        { size: "30", color: "Indigo", colorHex: "#3F5277", inventory: 10 },
        { size: "32", color: "Indigo", colorHex: "#3F5277", inventory: 10 },
        { size: "34", color: "Indigo", colorHex: "#3F5277", inventory: 10 },
      ],
    },
    {
      title: "Oxford Button-Down Shirt", slug: "men-oxford-button-down",
      description: "Classic Oxford button-down shirt in premium brushed cotton. Features a relaxed fit and button-down collar.",
      price: 65, inventory: 55, categoryId: catMap.tops,
      images: ["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&h=1000&fit=crop", "https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=800&h=1000&fit=crop"],
      tags: ["tops", "men", "shirt"], isNew: true,
      variants: [
        { size: "S", color: "White", colorHex: "#FAFAF8", inventory: 15 },
        { size: "M", color: "White", colorHex: "#FAFAF8", inventory: 20 },
        { size: "L", color: "White", colorHex: "#FAFAF8", inventory: 20 },
      ],
    },
    {
      title: "Merino Wool Sweater", slug: "men-merino-wool-sweater",
      description: "Luxuriously soft crew neck sweater in 100% Australian merino wool. Lightweight yet warm.",
      price: 119, salePrice: 89, inventory: 20, categoryId: catMap.outerwear,
      images: ["https://images.unsplash.com/photo-1638718212828-e38bfc7ca6c4?w=800&h=1000&fit=crop", "https://images.unsplash.com/photo-1614975059251-992f11792571?w=800&h=1000&fit=crop"],
      tags: ["outerwear", "men", "sweater"], isFeatured: true, isOnSale: true,
      variants: [
        { size: "M", color: "Oatmeal", colorHex: "#D4C5A9", inventory: 10 },
        { size: "L", color: "Oatmeal", colorHex: "#D4C5A9", inventory: 10 },
      ],
    },
    {
      title: "Silk Slip Dress", slug: "women-silk-slip-dress",
      description: "Minimalist silk slip dress with adjustable spaghetti straps. Bias cut for a flattering drape.",
      price: 149, salePrice: 109, inventory: 12, categoryId: catMap.dresses,
      images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1000&fit=crop", "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=1000&fit=crop"],
      tags: ["dresses", "women", "silk"], isFeatured: true, isOnSale: true,
      variants: [
        { size: "S", color: "Champagne", colorHex: "#F7E7CE", inventory: 4 },
        { size: "M", color: "Champagne", colorHex: "#F7E7CE", inventory: 4 },
        { size: "L", color: "Black", colorHex: "#111111", inventory: 4 },
      ],
    },
    {
      title: "Silk Pajama Set", slug: "silk-pajama-set",
      description: "Luxurious silk pajama set featuring a relaxed-fit button-down top and matching drawstring pants.",
      price: 159, salePrice: 119, inventory: 15, categoryId: catMap.pajamas,
      images: ["https://images.unsplash.com/photo-1631947430066-48c30d57b943?w=800&h=1000&fit=crop", "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&h=1000&fit=crop"],
      tags: ["pajamas", "specials", "silk"], isFeatured: true, isOnSale: true,
      variants: [
        { size: "S", color: "Ivory", colorHex: "#FFFFF0", inventory: 5 },
        { size: "M", color: "Ivory", colorHex: "#FFFFF0", inventory: 5 },
        { size: "L", color: "Ivory", colorHex: "#FFFFF0", inventory: 5 },
      ],
    },
    {
      title: "Woven Rattan Chair", slug: "home-woven-rattan-chair",
      description: "Handwoven rattan accent chair with a natural wood frame. A statement piece that brings warmth and texture.",
      price: 299, inventory: 8, categoryId: catMap.homeware,
      images: ["https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&h=1000&fit=crop", "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&h=1000&fit=crop"],
      tags: ["chairs", "homeware", "rattan"], isFeatured: true,
    },
    {
      title: "Ceramic Vase Set", slug: "home-ceramic-vase-set",
      description: "Set of three ceramic vases in varying heights and organic shapes. Matte bisque finish in neutral cream tones.",
      price: 49, inventory: 35, categoryId: catMap.homeware,
      images: ["https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&h=1000&fit=crop", "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&h=1000&fit=crop"],
      tags: ["vase", "homeware", "ceramic"], isBestSeller: true,
    },
  ];

  for (const prod of products) {
    const { variants, ...productData } = prod;
    await prisma.product.create({
      data: {
        ...productData,
        variants: variants
          ? { create: variants }
          : undefined,
      },
    });
  }

  console.log(`✓ Created ${products.length} products with variants`);

  // ─── Coupons ───────────────────────────────────────
  await prisma.coupon.createMany({
    data: [
      { code: "WELCOME10", discountType: "PERCENT", discountValue: 10, maxUses: 1000, expiresAt: new Date("2026-12-31") },
      { code: "SUMMER25", discountType: "PERCENT", discountValue: 25, minPurchase: 50, maxUses: 500, expiresAt: new Date("2026-08-31") },
      { code: "FLAT20", discountType: "FIXED", discountValue: 20, minPurchase: 100, maxUses: 200, expiresAt: new Date("2026-06-30") },
    ],
  });

  console.log("✓ Created 3 coupons");

  // ─── Banners ───────────────────────────────────────
  await prisma.banner.createMany({
    data: [
      { title: "Everyday Celebrations", subtitle: "Whether you're hosting a dinner party or a quiet night in.", image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&h=900&fit=crop", link: "/collections/all", position: 0 },
      { title: "50% OFF", subtitle: "On your cart when you spend over $250. Limited time applies*", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&h=900&fit=crop", link: "/collections/homeware", position: 1 },
      { title: "New Arrivals", subtitle: "Fresh styles just landed. Be the first to shop.", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&h=900&fit=crop", link: "/collections/specials", position: 2 },
    ],
  });

  console.log("✓ Created 3 banners");

  // ─── Reviews ───────────────────────────────────────
  const allProducts = await prisma.product.findMany({ take: 5 });
  const reviewTexts = [
    "Excellent quality! Exactly what I was looking for.",
    "Great value for money. Will buy again.",
    "Beautiful piece, fits perfectly.",
    "Love the material and the design. Very comfortable.",
    "Fast shipping and great product quality.",
  ];

  for (const product of allProducts) {
    for (let i = 0; i < 3; i++) {
      await prisma.review.create({
        data: {
          productId: product.id,
          userId: user.id,
          rating: 4 + Math.round(Math.random()),
          title: ["Great purchase", "Love it", "Highly recommend"][i],
          comment: reviewTexts[Math.floor(Math.random() * reviewTexts.length)],
        },
      });
    }
  }

  console.log("✓ Created reviews");

  console.log("\n✅ Seed complete!\n");
  console.log("Admin login: admin@topshelf.com / admin123");
  console.log("User login:  john@example.com / password123\n");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
