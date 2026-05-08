import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { updateProfileSchema } from "@/lib/validations";
import { authenticateRequest } from "@/lib/auth";

// GET /api/users/me — get current user profile
export async function GET(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const auth = authenticateRequest(req);
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: auth.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
        createdAt: true,
        addresses: true,
        _count: { select: { orders: true, wishlist: true } },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

// PATCH /api/users/me — update current user profile
export async function PATCH(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const auth = authenticateRequest(req);
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    // Rule #3: Zod validation
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Rule #4: Users can only update their own profile
    const updated = await prisma.user.update({
      where: { id: auth.userId },
      data: {
        name: data.name || undefined,
        avatar: data.avatar || undefined,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
