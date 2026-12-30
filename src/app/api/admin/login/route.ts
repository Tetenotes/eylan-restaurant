import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createAdminSession, ADMIN_COOKIE } from "@/lib/admin-auth";

export const runtime = "nodejs";

function safeCompare(first: string, second: string) {
  const a = Buffer.from(first);
  const b = Buffer.from(second);

  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword || !process.env.ADMIN_SESSION_SECRET) {
      return NextResponse.json(
        { message: "Admin login is not configured." },
        { status: 500 }
      );
    }

    const emailMatches =
      String(email || "").trim().toLowerCase() ===
      adminEmail.trim().toLowerCase();

    const passwordMatches = safeCompare(
      String(password || ""),
      adminPassword
    );

    if (!emailMatches || !passwordMatches) {
      return NextResponse.json(
        { message: "Incorrect email or password." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ success: true });

    response.cookies.set(ADMIN_COOKIE, createAdminSession(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 8 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { message: "Unable to log in. Please try again." },
      { status: 500 }
    );
  }
}