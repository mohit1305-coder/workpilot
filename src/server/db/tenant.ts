import { prisma } from "./prisma";

export class TenantIsolationError extends Error {
  public readonly statusCode = 403;

  constructor(message = "Cross-tenant resource access denied.") {
    super(message);
    this.name = "TenantIsolationError";
  }
}

export function assertTenantAccess(
  actorOrganizationId: string | null | undefined,
  resourceOrganizationId: string | null | undefined
): asserts actorOrganizationId is string {
  if (!actorOrganizationId || !resourceOrganizationId) {
    throw new TenantIsolationError("Missing organization context.");
  }
  if (actorOrganizationId !== resourceOrganizationId) {
    throw new TenantIsolationError();
  }
}

export function scopeWhereByTenant<T extends Record<string, unknown>>(
  organizationId: string,
  extraWhere?: T
): T & { organizationId: string } {
  if (!organizationId) {
    throw new TenantIsolationError("Organization ID is required for tenant queries.");
  }
  return {
    ...(extraWhere ?? ({} as T)),
    organizationId,
  };
}

/**
 * Tenant-scoped database helpers ensure every query binds explicitly
 * to the caller's verified organizationId.
 */
export function getTenantStore(organizationId: string) {
  if (!organizationId) {
    throw new TenantIsolationError("Cannot instantiate tenant store without organizationId.");
  }

  return {
    organizationId,
    getOrganization() {
      return prisma.organization.findUnique({
        where: { id: organizationId },
        include: {
          subscription: { include: { plan: true } },
        },
      });
    },
    listAIEmployees() {
      return prisma.aIEmployee.findMany({
        where: { organizationId },
        orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
      });
    },
    findAIEmployeeById(aiEmployeeId: string) {
      return prisma.aIEmployee.findFirst({
        where: { id: aiEmployeeId, organizationId },
      });
    },
    listCustomers(limit = 50) {
      return prisma.customer.findMany({
        where: { organizationId },
        orderBy: { createdAt: "desc" },
        take: limit,
      });
    },
    countDashboardEntities() {
      return Promise.all([
        prisma.aIEmployee.count({ where: { organizationId } }),
        prisma.customer.count({ where: { organizationId } }),
        prisma.conversation.count({ where: { organizationId } }),
        prisma.appointment.count({ where: { organizationId } }),
        prisma.knowledgeDocument.count({ where: { organizationId } }),
      ]);
    },
  };
}
