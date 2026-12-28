import { prisma } from "@/server/db/prisma";
import { forgotPasswordSchema } from "@/lib/validators/auth";
import {
  generateOpaqueToken,
  getClientIp,
  hashToken,
  verifySameOriginRequest,
} from "@/server/auth/tokens";
import { checkRateLimit } from "@/server/auth/rate-limit";
import { dispatchPasswordResetEmail } from "@/server/auth/email";
import { recordAuditEvent } from "@/server/audit/logger";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

export async function POST(request: Request) {
  try {
    if (!verifySameOriginRequest(request)) {
      return apiError("Invalid request origin.", 403);
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`forgot:${ip}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return apiError("Too many requests. Please wait before trying again.", 429);
    }

    const body = await request.json().catch(() => null);
    const parsed = forgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return apiError("Enter a valid email address.", 400);
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: { id: true, email: true, name: true, isSuspended: true },
    });

    let previewUrl: string | undefined;

    if (user && !user.isSuspended) {
      const rawToken = generateOpaqueToken(32);
      const tokenHash = hashToken(rawToken);
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

      await prisma.verificationToken.create({
        data: {
          userId: user.id,
          email: user.email,
          tokenHash,
          type: "PASSWORD_RESET",
          expiresAt,
        },
      });

      const emailResult = await dispatchPasswordResetEmail({
        toEmail: user.email,
        name: user.name,
        rawToken,
      });

      if (emailResult.previewUrl) {
        previewUrl = emailResult.previewUrl;
      }

      await recordAuditEvent({
        actorUserId: user.id,
        action: "user.password_reset_requested",
        resourceType: "User",
        resourceId: user.id,
        ipAddress: ip,
      });
    }

    // Generic message avoids account enumeration.
    return apiSuccess({
      message:
        "If an account exists for that email, password reset instructions have been prepared.",
      ...(process.env.NODE_ENV !== "production" && previewUrl ? { previewUrl } : {}),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
