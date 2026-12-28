import { z } from "zod";
import { prisma } from "@/server/db/prisma";
import { requireOrganizationContext } from "@/server/auth/session";
import { getClientIp, verifySameOriginRequest } from "@/server/auth/tokens";
import { assertTenantAccess } from "@/server/db/tenant";
import { recordAuditEvent } from "@/server/audit/logger";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

const toggleSchema = z.object({
  isActive: z.boolean(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!verifySameOriginRequest(request)) {
      return apiError("Invalid request origin.", 403);
    }

    const session = await requireOrganizationContext("ai_employee:write");
    const { id } = await context.params;

    const body = await request.json().catch(() => null);
    const parsed = toggleSchema.safeParse(body);
    if (!parsed.success) {
      return apiError("Invalid status payload.", 400);
    }

    const existing = await prisma.aIEmployee.findUnique({ where: { id } });
    if (!existing) {
      return apiError("AI Employee not found.", 404);
    }

    assertTenantAccess(session.organization.id, existing.organizationId);

    const updated = await prisma.aIEmployee.update({
      where: { id: existing.id },
      data: { isActive: parsed.data.isActive },
    });

    await recordAuditEvent({
      organizationId: session.organization.id,
      actorUserId: session.user.id,
      action: parsed.data.isActive ? "ai_employee.activated" : "ai_employee.paused",
      resourceType: "AIEmployee",
      resourceId: existing.id,
      ipAddress: getClientIp(request),
    });

    return apiSuccess({ aiEmployee: updated });
  } catch (error) {
    return handleApiError(error);
  }
}
