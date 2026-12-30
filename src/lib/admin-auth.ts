import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE = "eylan_admin_session";

function safeCompare(first: string, second: string) {
  const a = Buffer.from(first);
  const b = Buffer.from(second);

  return a.length === b.length && timingSafeEqual(a, b);
}

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }

  return secret;
}

export function createAdminSession() {
  const payload = Buffer.from(
    JSON.stringify({
      expiresAt: Date.now() + 8 * 60 * 60 * 1000,
    })
  ).toString("base64url");

  const signature = createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export function isAdminAuthenticated(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE)?.value;

  if (!token) return false;

  const [payload, signature] = token.split(".");

  if (!payload || !signature) return false;

  const expectedSignature = createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  if (!safeCompare(signature, expectedSignature)) return false;

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );

    return (
      typeof session.expiresAt === "number" &&
      session.expiresAt > Date.now()
    );
  } catch {
    return false;
  }
}