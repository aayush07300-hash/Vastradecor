import { NextRequest, NextResponse } from "next/server";
import { Prisma, ShippingStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { createOrderSchema } from "@/lib/validations";
import { authenticateRequest } from "@/lib/auth";

// GET /api/orders — list orders (admin: all, user: own)
export async function GET(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const user = authenticateRequest(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const pageLimit = Math.min(Math.max(1, parseInt(searchParams.get("limit") || "20")), 100);
    const status = searchParams.get("status");

    // Rule #4: Role-based access — users see only their own orders
    const where: Prisma.OrderWhereInput = user.role === "ADMIN" ? {} : { userId: user.userId };
    if (status && (Object.values(ShippingStatus) as string[]).includes(status)) {
      where.shippingStatus = status as ShippingStatus;
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageLimit,
        take: pageLimit,
        include: {
          items: {
            include: { product: { select: { title: true, images: true, slug: true } } },
          },
          user: user.role === "ADMIN" ? { select: { name: true, email: true } } : false,
        },
      }),
      prisma.order.count({ where }),
    ]);

    return NextResponse.json({
      orders,
      pagination: { page, limit: pageLimit, total, pages: Math.ceil(total / pageLimit) },
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

// POST /api/orders — create a new order
export async function POST(req: NextRequest) {
  const limit = rateLimit(req, "general");
  if (limit.limited) return limit.response!;

  try {
    const user = authenticateRequest(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    // Rule #3: Zod validation
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { items, shipping, couponCode } = parsed.data;

    // Validate products and calculate totals
    let subtotal = 0;
    const orderItems: Prisma.OrderItemCreateWithoutOrderInput[] = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 400 }
        );
      }

      if (product.inventory < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.title}` },
          { status: 400 }
        );
      }

      const price = product.salePrice || product.price;
      subtotal += price * item.quantity;

      orderItems.push({
        productId: item.productId,
        quantity: item.quantity,
        price,
        size: item.size || null,
        color: item.color || null,
      });
    }

    // Apply coupon if provided
    let discount = 0;
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: couponCode.toUpperCase() },
      });

      if (coupon && coupon.isActive && (!coupon.expiresAt || coupon.expiresAt > new Date())) {
        if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) {
          return NextResponse.json({ error: "Coupon has reached max uses" }, { status: 400 });
        }
        if (subtotal < coupon.minPurchase) {
          return NextResponse.json(
            { error: `Minimum purchase of $${coupon.minPurchase} required` },
            { status: 400 }
          );
        }

        discount = coupon.discountType === "PERCENT"
          ? subtotal * (coupon.discountValue / 100)
          : coupon.discountValue;

        await prisma.coupon.update({
          where: { id: coupon.id },
          data: { usedCount: { increment: 1 } },
        });
      }
    }

    const shippingCost = subtotal >= 100 ? 0 : 9.95;
    const tax = (subtotal - discount) * 0.1;
    const totalPrice = subtotal - discount + shippingCost + tax;

    // Create order using transaction — Rule #5: atomic DB operations
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          userId: user.userId,
          subtotal,
          shipping: shippingCost,
          tax: Math.round(tax * 100) / 100,
          discount: Math.round(discount * 100) / 100,
          totalPrice: Math.round(totalPrice * 100) / 100,
          couponCode: couponCode?.toUpperCase(),
          shipFirstName: shipping.firstName,
          shipLastName: shipping.lastName,
          shipStreet: shipping.street,
          shipApartment: shipping.apartment || "",
          shipCity: shipping.city,
          shipState: shipping.state,
          shipZip: shipping.zip,
          shipCountry: shipping.country,
          shipPhone: shipping.phone,
          items: { create: orderItems },
        },
        include: {
          items: {
            include: { product: { select: { title: true, images: true } } },
          },
        },
      });

      // Decrement inventory atomically
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { inventory: { decrement: item.quantity } },
        });
      }

      return newOrder;
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
