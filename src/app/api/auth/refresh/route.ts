import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { verifyRefreshToken, generateAccessToken } from "@/lib/auth";

// POST /api/auth/refresh — refresh access token
export async function POST(req: NextRequest) {
  // Rule #2: Rate limiting on auth endpoints
  const limit = rateLimit(req, "auth");
  if (limit.limited) return limit.response!;

  try {
    // Rule #4: Refresh token from httpOnly cookie only (not from body/headers)
    const refreshToken = req.cookies.get("refresh_token")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { error: "No refresh token" },
        { status: 401 }
      );
    }

    const payload = verifyRefreshToken(refreshToken);
    if (!payload) {
      return NextResponse.json(
        { error: "Invalid or expired refresh token" },
        { status: 401 }
      );
    }

    const accessToken = generateAccessToken({
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    });

    return NextResponse.json({ accessToken });
  } catch (error) {
    console.error("Token refresh error:", error);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
