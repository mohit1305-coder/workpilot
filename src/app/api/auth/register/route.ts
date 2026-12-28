import { prisma } from "@/server/db/prisma";
import { registerSchema } from "@/lib/validators/auth";
import { hashPassword } from "@/server/auth/password";
import {
  generateOpaqueToken,
  getClientIp,
  hashToken,
  verifySameOriginRequest,
} from "@/server/auth/tokens";
import { checkRateLimit } from "@/server/auth/rate-limit";
import { createUserSession } from "@/server/auth/session";
import { dispatchVerificationEmail } from "@/server/auth/email";
import { recordAuditEvent } from "@/server/audit/logger";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

export async function POST(request: Request) {
  try {
    if (!verifySameOriginRequest(request)) {
      return apiError("Invalid request origin.", 403);
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`register:${ip}`, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return apiError("Too many registration attempts. Please try again later.", 429);
    }

    const body = await request.json().catch(() => null);
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return apiError("Validation failed.", 400, parsed.error.flatten().fieldErrors);
    }

    const { name, email, phone, password } = parsed.data;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return apiError("An account with this email already exists.", 409);
    }

    const passwordHash = await hashPassword(password);
    const rawVerifyToken = generateOpaqueToken(32);
    const verifyTokenHash = hashToken(rawVerifyToken);
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const user = await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          name,
          email,
          phone: phone || null,
          passwordHash,
          platformRole: "USER",
        },
        select: {
          id: true,
          name: true,
          email: true,
          platformRole: true,
          emailVerifiedAt: true,
        },
      });

      await tx.verificationToken.create({
        data: {
          userId: created.id,
          email: created.email,
          tokenHash: verifyTokenHash,
          type: "EMAIL_VERIFY",
          expiresAt,
        },
      });

      return created;
    });

    await createUserSession({
      userId: user.id,
      ipAddress: ip,
      userAgent: request.headers.get("user-agent"),
    });

    const emailResult = await dispatchVerificationEmail({
      toEmail: user.email,
      name: user.name,
      rawToken: rawVerifyToken,
    });

    await recordAuditEvent({
      actorUserId: user.id,
      action: "user.registered",
      resourceType: "User",
      resourceId: user.id,
      ipAddress: ip,
    });

    return apiSuccess(
      {
        user,
        onboardingCompleted: false,
        verificationDispatch: emailResult,
        nextPath: "/onboarding",
      },
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
