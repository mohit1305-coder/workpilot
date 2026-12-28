import { getCurrentSession, revokeCurrentSession } from "@/server/auth/session";
import { getClientIp, verifySameOriginRequest } from "@/server/auth/tokens";
import { recordAuditEvent } from "@/server/audit/logger";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

export async function POST(request: Request) {
  try {
    if (!verifySameOriginRequest(request)) {
      return apiError("Invalid request origin.", 403);
    }

    const session = await getCurrentSession();
    await revokeCurrentSession();

    if (session) {
      await recordAuditEvent({
        organizationId: session.organization?.id ?? null,
        actorUserId: session.user.id,
        action: "user.logout",
        resourceType: "Session",
        resourceId: session.sessionId,
        ipAddress: getClientIp(request),
      });
    }

    return apiSuccess({ loggedOut: true });
  } catch (error) {
    return handleApiError(error);
  }
}
