import { z } from "zod";

// ─── Rule #3: Input Validation Schemas ──────────────

// ── Auth ─────────────────────────────────────────────
export const registerSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address").max(254),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password too long"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address").max(254),
  password: z.string().min(1, "Password is required").max(128),
});

// ── Products ─────────────────────────────────────────
export const createProductSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens only"),
  description: z.string().trim().min(1).max(5000),
  price: z.number().positive().max(999999),
  salePrice: z.number().positive().max(999999).nullable().optional(),
  inventory: z.number().int().min(0).max(999999).default(0),
  images: z.array(z.string().url()).max(10).default([]),
  categoryId: z.string().min(1),
  tags: z.array(z.string().max(50)).max(20).default([]),
  sizes: z.array(z.string().max(10)).max(20).optional(),
  colors: z
    .array(
      z.object({
        name: z.string().max(50),
        hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
      })
    )
    .max(20)
    .optional(),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isOnSale: z.boolean().default(false),
  isClearance: z.boolean().default(false),
  isNew: z.boolean().default(false),
});

export const updateProductSchema = createProductSchema.partial();

// ── Categories ───────────────────────────────────────
export const createCategorySchema = z.object({
  title: z.string().trim().min(1).max(100),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  image: z.string().url().optional(),
  description: z.string().trim().max(500).optional(),
});

// ── Orders ───────────────────────────────────────────
export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1).max(99),
        size: z.string().max(10).optional(),
        color: z.string().max(50).optional(),
      })
    )
    .min(1, "Cart cannot be empty")
    .max(50),
  shipping: z.object({
    firstName: z.string().trim().min(1).max(50),
    lastName: z.string().trim().min(1).max(50),
    street: z.string().trim().min(1).max(200),
    apartment: z.string().trim().max(100).optional(),
    city: z.string().trim().min(1).max(100),
    state: z.string().trim().min(1).max(100),
    zip: z.string().trim().min(1).max(20),
    country: z.string().trim().min(1).max(100),
    phone: z.string().trim().min(1).max(20),
  }),
  couponCode: z.string().trim().max(50).optional(),
});

// ── Coupons ──────────────────────────────────────────
export const createCouponSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1)
    .max(50)
    .regex(/^[A-Z0-9]+$/, "Code must be uppercase alphanumeric"),
  discountType: z.enum(["PERCENT", "FIXED"]),
  discountValue: z.number().positive().max(100000),
  minPurchase: z.number().min(0).default(0),
  maxUses: z.number().int().min(0).default(0),
  expiresAt: z.string().datetime().optional(),
});

export const validateCouponSchema = z.object({
  code: z.string().trim().min(1).max(50),
  subtotal: z.number().min(0).optional(),
});

// ── User Profile ─────────────────────────────────────
export const updateProfileSchema = z.object({
  name: z.string().trim().min(1).max(100).optional(),
  avatar: z.string().url().optional(),
});

// ── Contact Form ─────────────────────────────────────
export const contactFormSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().email().max(254),
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(5000),
});
