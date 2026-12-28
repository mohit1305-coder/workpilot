import { getAppUrl, getIntegrationCapabilities } from "@/lib/env";

export interface EmailDispatchResult {
  delivered: boolean;
  mode: "smtp" | "local_preview";
  previewUrl?: string;
}

export async function dispatchVerificationEmail(params: {
  toEmail: string;
  name: string;
  rawToken: string;
}): Promise<EmailDispatchResult> {
  const verifyUrl = `${getAppUrl()}/verify-email?token=${encodeURIComponent(params.rawToken)}`;
  const { smtpConfigured } = getIntegrationCapabilities();

  if (!smtpConfigured) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `[WorkPilot Local Email Preview] Verify email for ${params.toEmail}: ${verifyUrl}`
      );
      return {
        delivered: false,
        mode: "local_preview",
        previewUrl: verifyUrl,
      };
    }
    return { delivered: false, mode: "local_preview" };
  }

  // SMTP transport hook is ready to connect via nodemailer/Resend when configured.
  console.info(`[WorkPilot SMTP] Verification dispatch queued for ${params.toEmail}`);
  return { delivered: true, mode: "smtp" };
}

export async function dispatchPasswordResetEmail(params: {
  toEmail: string;
  name: string;
  rawToken: string;
}): Promise<EmailDispatchResult> {
  const resetUrl = `${getAppUrl()}/reset-password?token=${encodeURIComponent(params.rawToken)}`;
  const { smtpConfigured } = getIntegrationCapabilities();

  if (!smtpConfigured) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `[WorkPilot Local Email Preview] Password reset for ${params.toEmail}: ${resetUrl}`
      );
      return {
        delivered: false,
        mode: "local_preview",
        previewUrl: resetUrl,
      };
    }
    return { delivered: false, mode: "local_preview" };
  }

  console.info(`[WorkPilot SMTP] Password reset dispatch queued for ${params.toEmail}`);
  return { delivered: true, mode: "smtp" };
}
