import { z } from "zod";
import { prisma } from "@/server/db/prisma";
import { getClientIp, hashToken } from "@/server/auth/tokens";
import { recordAuditEvent } from "@/server/audit/logger";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

const verifySchema = z.object({
  token: z.string().trim().min(16, "Verification token is invalid."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return apiError("Invalid verification token.", 400);
    }

    const tokenHash = hashToken(parsed.data.token);
    const record = await prisma.verificationToken.findUnique({
      where: { tokenHash },
    });

    if (
      !record ||
      record.type !== "EMAIL_VERIFY" ||
      record.consumedAt ||
      record.expiresAt <= new Date()
    ) {
      return apiError("This verification link is invalid or has expired.", 400);
    }

    await prisma.$transaction([
      prisma.user.update({
        where: { id: record.userId },
        data: { emailVerifiedAt: new Date() },
      }),
      prisma.verificationToken.update({
        where: { id: record.id },
        data: { consumedAt: new Date() },
      }),
    ]);

    await recordAuditEvent({
      actorUserId: record.userId,
      action: "user.email_verified",
      resourceType: "User",
      resourceId: record.userId,
      ipAddress: getClientIp(request),
    });

    return apiSuccess({ verified: true });
  } catch (error) {
    return handleApiError(error);
  }
}
