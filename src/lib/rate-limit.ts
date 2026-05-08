import { NextRequest, NextResponse } from "next/server";

// ─── Rule #2: Rate Limiting ─────────────────────────
// In-memory store (use Redis/Upstash in production for multi-instance)
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

interface RateLimitConfig {
  windowMs: number;    // Time window in milliseconds
  maxRequests: number; // Max requests per window
}

const RATE_LIMITS: Record<string, RateLimitConfig> = {
  auth: { windowMs: 15 * 60 * 1000, maxRequests: 5 },      // 5 req / 15 min
  general: { windowMs: 60 * 1000, maxRequests: 60 },         // 60 req / min
  upload: { windowMs: 60 * 1000, maxRequests: 5 },           // 5 req / min
};

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function rateLimit(
  req: NextRequest,
  type: keyof typeof RATE_LIMITS = "general"
): { limited: boolean; response?: NextResponse } {
  const config = RATE_LIMITS[type];
  const ip = getClientIp(req);
  const key = `${type}:${ip}`;
  const now = Date.now();

  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + config.windowMs });
    return { limited: false };
  }

  entry.count++;

  if (entry.count > config.maxRequests) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    return {
      limited: true,
      response: NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": retryAfter.toString() },
        }
      ),
    };
  }

  return { limited: false };
}

// Periodic cleanup of expired entries (every 5 minutes)
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateLimitStore.entries()) {
      if (now > entry.resetAt) {
        rateLimitStore.delete(key);
      }
    }
  }, 5 * 60 * 1000);
}
