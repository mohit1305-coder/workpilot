import { NextResponse } from "next/server";
import { AuthError } from "@/server/auth/session";
import { TenantIsolationError } from "@/server/db/tenant";

export function apiError(message: string, status = 400, details?: unknown) {
  return NextResponse.json(
    {
      ok: false,
      error: message,
      ...(details ? { details } : {}),
    },
    { status }
  );
}

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json(
    {
      ok: true,
      data,
    },
    { status }
  );
}

export function handleApiError(error: unknown) {
  if (error instanceof AuthError || error instanceof TenantIsolationError) {
    return apiError(error.message, error.statusCode);
  }

  console.error("Unhandled API error:", error);
  return apiError("An unexpected server error occurred.", 500);
}
