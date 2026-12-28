import { prisma } from "@/server/db/prisma";
import { resetPasswordSchema } from "@/lib/validators/auth";
import { hashPassword } from "@/server/auth/password";
import {
  getClientIp,
  hashToken,
  verifySameOriginRequest,
} from "@/server/auth/tokens";
import { checkRateLimit } from "@/server/auth/rate-limit";
import { recordAuditEvent } from "@/server/audit/logger";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

export async function POST(request: Request) {
  try {
    if (!verifySameOriginRequest(request)) {
      return apiError("Invalid request origin.", 403);
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`reset:${ip}`, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return apiError("Too many reset attempts. Please try again later.", 429);
    }

    const body = await request.json().catch(() => null);
    const parsed = resetPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return apiError("Invalid reset request.", 400, parsed.error.flatten().fieldErrors);
    }

    const tokenHash = hashToken(parsed.data.token);
    const record = await prisma.verificationToken.findUnique({
      where: { tokenHash },
    });

    if (
      !record ||
      record.type !== "PASSWORD_RESET" ||
      record.consumedAt ||
      record.expiresAt <= new Date()
    ) {
      return apiError("This password reset link is invalid or has expired.", 400);
    }

    const passwordHash = await hashPassword(parsed.data.password);

    await prisma.$transaction([
      prisma.user.update({
        where: { id: record.userId },
        data: { passwordHash },
      }),
      prisma.verificationToken.update({
        where: { id: record.id },
        data: { consumedAt: new Date() },
      }),
      prisma.session.deleteMany({
        where: { userId: record.userId },
      }),
    ]);

    await recordAuditEvent({
      actorUserId: record.userId,
      action: "user.password_reset_completed",
      resourceType: "User",
      resourceId: record.userId,
      ipAddress: ip,
    });

    return apiSuccess({ reset: true });
  } catch (error) {
    return handleApiError(error);
  }
}
