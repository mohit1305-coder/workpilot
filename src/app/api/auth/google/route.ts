import { NextResponse } from "next/server";
import { getAppUrl, getIntegrationCapabilities } from "@/lib/env";

export async function GET() {
  const { googleOAuthConfigured } = getIntegrationCapabilities();

  if (!googleOAuthConfigured) {
    return NextResponse.redirect(
      new URL("/login?error=google_not_configured", getAppUrl())
    );
  }

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!,
    redirect_uri: `${getAppUrl()}/api/auth/google/callback`,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
    prompt: "consent",
  });

  return NextResponse.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  );
}
