import type { OrganizationRole, PlatformRole } from "@prisma/client";

export type OrgPermission =
  | "org:read"
  | "org:update"
  | "billing:manage"
  | "team:manage"
  | "ai_employee:write"
  | "knowledge:write"
  | "crm:write"
  | "appointments:write"
  | "workflows:write"
  | "analytics:read";

const ROLE_PERMISSIONS: Record<OrganizationRole, Set<OrgPermission>> = {
  BUSINESS_OWNER: new Set<OrgPermission>([
    "org:read",
    "org:update",
    "billing:manage",
    "team:manage",
    "ai_employee:write",
    "knowledge:write",
    "crm:write",
    "appointments:write",
    "workflows:write",
    "analytics:read",
  ]),
  MANAGER: new Set<OrgPermission>([
    "org:read",
    "ai_employee:write",
    "knowledge:write",
    "crm:write",
    "appointments:write",
    "workflows:write",
    "analytics:read",
  ]),
  EMPLOYEE: new Set<OrgPermission>([
    "org:read",
    "crm:write",
    "appointments:write",
  ]),
};

export function hasOrganizationPermission(
  role: OrganizationRole | null | undefined,
  permission: OrgPermission
): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.has(permission) ?? false;
}

export function isSuperAdminUser(platformRole: PlatformRole | null | undefined): boolean {
  return platformRole === "SUPER_ADMIN";
}

export function getRoleLabel(
  platformRole: PlatformRole,
  orgRole?: OrganizationRole | null
): string {
  if (platformRole === "SUPER_ADMIN") return "Super Admin";
  switch (orgRole) {
    case "BUSINESS_OWNER":
      return "Business Owner";
    case "MANAGER":
      return "Manager";
    case "EMPLOYEE":
      return "Employee";
    default:
      return "Account User";
  }
}
