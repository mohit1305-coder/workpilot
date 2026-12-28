import { cookies } from "next/headers";
import type { Organization, OrganizationMember, PlatformRole, User } from "@prisma/client";
import { prisma } from "@/server/db/prisma";
import { getSessionTtlDays } from "@/lib/env";
import { generateOpaqueToken, hashToken } from "./tokens";
import { hasOrganizationPermission, type OrgPermission } from "./rbac";

export const SESSION_COOKIE_NAME = "workpilot_session";

export class AuthError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 401) {
    super(message);
    this.name = "AuthError";
    this.statusCode = statusCode;
  }
}

export interface SessionContext {
  sessionId: string;
  user: Pick<
    User,
    "id" | "email" | "name" | "phone" | "platformRole" | "emailVerifiedAt" | "isSuspended"
  >;
  organization: Organization | null;
  membership: OrganizationMember | null;
}

export async function createUserSession(params: {
  userId: string;
  organizationId?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
}): Promise<{ rawToken: string; expiresAt: Date }> {
  const rawToken = generateOpaqueToken(32);
  const tokenHash = hashToken(rawToken);
  const ttlDays = getSessionTtlDays();
  const expiresAt = new Date(Date.now() + ttlDays * 24 * 60 * 60 * 1000);

  await prisma.session.create({
    data: {
      tokenHash,
      userId: params.userId,
      organizationId: params.organizationId ?? null,
      ipAddress: params.ipAddress ?? null,
      userAgent: params.userAgent ?? null,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });

  return { rawToken, expiresAt };
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function revokeCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    const tokenHash = hashToken(rawToken);
    await prisma.session.deleteMany({
      where: { tokenHash },
    });
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentSession(): Promise<SessionContext | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = hashToken(rawToken);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          platformRole: true,
          emailVerifiedAt: true,
          isSuspended: true,
          memberships: {
            include: {
              organization: true,
            },
            orderBy: { createdAt: "asc" },
          },
        },
      },
    },
  });

  if (!session) {
    return null;
  }

  if (session.expiresAt <= new Date() || session.user.isSuspended) {
    await prisma.session.deleteMany({ where: { id: session.id } });
    return null;
  }

  const targetMembership =
    (session.organizationId
      ? session.user.memberships.find(
          (m) => m.organizationId === session.organizationId
        )
      : session.user.memberships[0]) ?? null;

  const organization = targetMembership?.organization ?? null;
  if (organization?.isSuspended) {
    return null;
  }

  return {
    sessionId: session.id,
    user: {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      phone: session.user.phone,
      platformRole: session.user.platformRole,
      emailVerifiedAt: session.user.emailVerifiedAt,
      isSuspended: session.user.isSuspended,
    },
    organization,
    membership: targetMembership
      ? {
          id: targetMembership.id,
          organizationId: targetMembership.organizationId,
          userId: targetMembership.userId,
          role: targetMembership.role,
          createdAt: targetMembership.createdAt,
          updatedAt: targetMembership.updatedAt,
        }
      : null,
  };
}

export async function requireAuth(): Promise<SessionContext> {
  const ctx = await getCurrentSession();
  if (!ctx) {
    throw new AuthError("Authentication required.", 401);
  }
  return ctx;
}

export async function requireOrganizationContext(
  requiredPermission?: OrgPermission
): Promise<
  SessionContext & {
    organization: Organization;
    membership: OrganizationMember;
  }
> {
  const ctx = await requireAuth();
  if (!ctx.organization || !ctx.membership) {
    throw new AuthError("Business onboarding is required before accessing this resource.", 403);
  }

  if (
    requiredPermission &&
    !hasOrganizationPermission(ctx.membership.role, requiredPermission)
  ) {
    throw new AuthError("You do not have permission to perform this action.", 403);
  }

  return {
    ...ctx,
    organization: ctx.organization,
    membership: ctx.membership,
  };
}

export async function requireSuperAdmin(): Promise<
  SessionContext & { user: SessionContext["user"] & { platformRole: PlatformRole } }
> {
  const ctx = await requireAuth();
  if (ctx.user.platformRole !== "SUPER_ADMIN") {
    throw new AuthError("Super Admin privileges are required.", 403);
  }
  return ctx;
}
