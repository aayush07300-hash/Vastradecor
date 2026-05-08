import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { createCategorySchema } from "@/lib/validations";

// GET /api/categories — list all categories
export async function GET(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: { select: { products: true } },
      },
      orderBy: { title: "asc" },
    });

    return NextResponse.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

// POST /api/categories — create category (admin)
export async function POST(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const body = await req.json();

    // Rule #3: Zod validation
    const parsed = createCategorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const existing = await prisma.category.findUnique({ where: { slug: data.slug } });
    if (existing) {
      return NextResponse.json({ error: "Category with this slug already exists" }, { status: 409 });
    }

    const category = await prisma.category.create({
      data: {
        title: data.title,
        slug: data.slug,
        image: data.image,
        description: data.description,
      },
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
