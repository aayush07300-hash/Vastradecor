import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { createProductSchema, updateProductSchema } from "@/lib/validations";

// GET /api/products — list all products with optional filters
export async function GET(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search")?.slice(0, 200); // Cap search length
    const sort = searchParams.get("sort") || "newest";
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const rawLimit = parseInt(searchParams.get("limit") || "24");
    const pageLimit = Math.min(Math.max(1, rawLimit), 100); // Cap at 100
    const onSale = searchParams.get("onSale");
    const isFeatured = searchParams.get("featured");

    // Build where clause — Rule #5: ORM-only, no string concat
    const where: Prisma.ProductWhereInput = { isPublished: true };

    if (category && category !== "all") {
      where.category = { slug: category };
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    if (onSale === "true") where.isOnSale = true;
    if (isFeatured === "true") where.isFeatured = true;

    // Build orderBy — whitelist allowed sort values
    const sortOptions: Record<string, Prisma.ProductOrderByWithRelationInput> = {
      "price-asc": { price: "asc" },
      "price-desc": { price: "desc" },
      "newest": { createdAt: "desc" },
    };
    const orderBy = sortOptions[sort] || sortOptions.newest;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * pageLimit,
        take: pageLimit,
        include: {
          category: true,
          variants: true,
          _count: { select: { reviews: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit: pageLimit,
        total,
        pages: Math.ceil(total / pageLimit),
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products — create a new product (admin only)
export async function POST(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const body = await req.json();

    // Rule #3: Zod validation
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Check for duplicate slug
    const existing = await prisma.product.findUnique({ where: { slug: data.slug } });
    if (existing) {
      return NextResponse.json(
        { error: "A product with this slug already exists" },
        { status: 409 }
      );
    }

    const product = await prisma.product.create({
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        price: data.price,
        salePrice: data.salePrice || null,
        inventory: data.inventory,
        images: data.images,
        categoryId: data.categoryId,
        tags: data.tags,
        isFeatured: data.isFeatured,
        isBestSeller: data.isBestSeller,
        isOnSale: data.isOnSale,
        isClearance: data.isClearance,
        isNew: data.isNew,
        variants: data.sizes || data.colors
          ? {
              create: (data.sizes || []).flatMap((size: string) =>
                (data.colors || [{ name: "Default", hex: "#000000" }]).map(
                  (color) => ({
                    size,
                    color: color.name,
                    colorHex: color.hex,
                    inventory: Math.floor(data.inventory / ((data.sizes?.length || 1) * (data.colors?.length || 1))),
                  })
                )
              ),
            }
          : undefined,
      },
      include: { category: true, variants: true },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
