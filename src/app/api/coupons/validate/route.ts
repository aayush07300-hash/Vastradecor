import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { validateCouponSchema } from "@/lib/validations";

// POST /api/coupons/validate — validate a coupon code
export async function POST(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const body = await req.json();

    // Rule #3: Zod validation
    const parsed = validateCouponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { code, subtotal } = parsed.data;

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!coupon) {
      return NextResponse.json({ error: "Invalid coupon code" }, { status: 404 });
    }

    if (!coupon.isActive) {
      return NextResponse.json({ error: "This coupon is no longer active" }, { status: 400 });
    }

    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      return NextResponse.json({ error: "This coupon has expired" }, { status: 400 });
    }

    if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json({ error: "This coupon has reached its usage limit" }, { status: 400 });
    }

    if (subtotal && subtotal < coupon.minPurchase) {
      return NextResponse.json(
        { error: `Minimum purchase of $${coupon.minPurchase} required` },
        { status: 400 }
      );
    }

    const discount = coupon.discountType === "PERCENT"
      ? (subtotal || 0) * (coupon.discountValue / 100)
      : coupon.discountValue;

    return NextResponse.json({
      valid: true,
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discount: Math.round(discount * 100) / 100,
    });
  } catch (error) {
    console.error("Error validating coupon:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
