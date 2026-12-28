import { prisma } from "@/server/db/prisma";
import { loginSchema } from "@/lib/validators/auth";
import { verifyPassword } from "@/server/auth/password";
import { getClientIp, verifySameOriginRequest } from "@/server/auth/tokens";
import { checkRateLimit } from "@/server/auth/rate-limit";
import { createUserSession } from "@/server/auth/session";
import { recordAuditEvent } from "@/server/audit/logger";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

export async function POST(request: Request) {
  try {
    if (!verifySameOriginRequest(request)) {
      return apiError("Invalid request origin.", 403);
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`login:${ip}`, 15, 15 * 60 * 1000);
    if (!rate.allowed) {
      return apiError("Too many login attempts. Please wait and try again.", 429);
    }

    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return apiError("Invalid email or password format.", 400);
    }

    const { email, password } = parsed.data;
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        memberships: {
          include: { organization: true },
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!user || !user.passwordHash) {
      return apiError("Invalid email or password.", 401);
    }

    if (user.isSuspended) {
      return apiError("Your account has been suspended. Contact support.", 403);
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return apiError("Invalid email or password.", 401);
    }

    const primaryMembership = user.memberships[0] ?? null;
    if (primaryMembership?.organization.isSuspended) {
      return apiError("Your workspace has been suspended. Contact support.", 403);
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    await createUserSession({
      userId: user.id,
      organizationId: primaryMembership?.organizationId ?? null,
      ipAddress: ip,
      userAgent: request.headers.get("user-agent"),
    });

    await recordAuditEvent({
      organizationId: primaryMembership?.organizationId ?? null,
      actorUserId: user.id,
      action: "user.login",
      resourceType: "User",
      resourceId: user.id,
      ipAddress: ip,
    });

    const onboardingCompleted = Boolean(
      primaryMembership?.organization.onboardingCompletedAt
    );

    const nextPath =
      user.platformRole === "SUPER_ADMIN" && !primaryMembership
        ? "/admin"
        : onboardingCompleted
          ? "/dashboard"
          : "/onboarding";

    return apiSuccess({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        platformRole: user.platformRole,
        emailVerifiedAt: user.emailVerifiedAt,
      },
      organization: primaryMembership
        ? {
            id: primaryMembership.organization.id,
            name: primaryMembership.organization.name,
            slug: primaryMembership.organization.slug,
            role: primaryMembership.role,
          }
        : null,
      onboardingCompleted,
      nextPath,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
