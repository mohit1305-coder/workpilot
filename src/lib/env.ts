export function getAuthSecret(): string {
  const configured = process.env.AUTH_SECRET?.trim();
  if (configured && configured.length >= 32) {
    return configured;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "AUTH_SECRET must be configured with at least 32 characters in production."
    );
  }
  return "workpilot-local-development-secret-key-change-me-32chars";
}

export function getAppUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "") || "http://localhost:3000";
}

export function getSessionTtlDays(): number {
  const parsed = Number(process.env.SESSION_TTL_DAYS || "7");
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > 30) {
    return 7;
  }
  return parsed;
}

export function getIntegrationCapabilities() {
  return {
    googleOAuthConfigured: Boolean(
      process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim()
    ),
    smtpConfigured: Boolean(
      process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim()
    ),
    anthropicConfigured: Boolean(process.env.ANTHROPIC_API_KEY?.trim()),
    whatsappConfigured: Boolean(
      process.env.WHATSAPP_ACCESS_TOKEN?.trim() &&
        process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()
    ),
    razorpayConfigured: Boolean(
      process.env.RAZORPAY_KEY_ID?.trim() && process.env.RAZORPAY_KEY_SECRET?.trim()
    ),
  };
}
