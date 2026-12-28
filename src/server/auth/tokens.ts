import crypto from "crypto";
import { getAuthSecret } from "@/lib/env";

export function generateOpaqueToken(bytes = 32): string {
  return crypto.randomBytes(bytes).toString("hex");
}

export function hashToken(rawToken: string): string {
  const secret = getAuthSecret();
  return crypto
    .createHmac("sha256", secret)
    .update(rawToken)
    .digest("hex");
}

export function verifySameOriginRequest(request: Request): boolean {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin) {
    // Non-browser API clients without Origin header must still pass auth cookie/session checks.
    // Browsers always send Origin on cross-origin POST/PUT/PATCH/DELETE.
    return true;
  }

  try {
    const parsedOrigin = new URL(origin);
    if (host && parsedOrigin.host === host) {
      return true;
    }
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;
    if (appUrl) {
      const parsedApp = new URL(appUrl);
      if (parsedOrigin.host === parsedApp.host) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}
