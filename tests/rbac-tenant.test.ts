import { describe, it, expect } from "vitest";
import { hasOrganizationPermission, isSuperAdminUser } from "@/server/auth/rbac";
import {
  TenantIsolationError,
  assertTenantAccess,
  scopeWhereByTenant,
} from "@/server/db/tenant";
import { redactSensitiveData } from "@/server/audit/logger";

describe("RBAC & Multi-Tenant Isolation", () => {
  it("enforces strict role permission boundaries", () => {
    expect(hasOrganizationPermission("BUSINESS_OWNER", "billing:manage")).toBe(true);
    expect(hasOrganizationPermission("BUSINESS_OWNER", "team:manage")).toBe(true);

    expect(hasOrganizationPermission("MANAGER", "ai_employee:write")).toBe(true);
    expect(hasOrganizationPermission("MANAGER", "billing:manage")).toBe(false);
    expect(hasOrganizationPermission("MANAGER", "team:manage")).toBe(false);

    expect(hasOrganizationPermission("EMPLOYEE", "crm:write")).toBe(true);
    expect(hasOrganizationPermission("EMPLOYEE", "ai_employee:write")).toBe(false);
    expect(hasOrganizationPermission("EMPLOYEE", "billing:manage")).toBe(false);

    expect(isSuperAdminUser("SUPER_ADMIN")).toBe(true);
    expect(isSuperAdminUser("USER")).toBe(false);
  });

  it("blocks cross-tenant resource access", () => {
    expect(() => assertTenantAccess("org_a", "org_a")).not.toThrow();
    expect(() => assertTenantAccess("org_a", "org_b")).toThrow(TenantIsolationError);
    expect(() => assertTenantAccess(null, "org_b")).toThrow(TenantIsolationError);
  });

  it("injects organizationId into tenant-scoped query clauses", () => {
    const scoped = scopeWhereByTenant("org_clinic_1", { isActive: true });
    expect(scoped).toEqual({ isActive: true, organizationId: "org_clinic_1" });
    expect(() => scopeWhereByTenant("", { isActive: true })).toThrow(
      TenantIsolationError
    );
  });

  it("redacts sensitive credentials and secrets before audit logging", () => {
    const sanitized = redactSensitiveData({
      businessName: "CarePlus Clinic",
      password: "super-secret-password",
      nested: {
        apiKey: "sk-ant-12345",
        whatsappToken: "EAAB-token",
        safeField: "Noida",
      },
    }) as Record<string, unknown>;

    expect(sanitized.businessName).toBe("CarePlus Clinic");
    expect(sanitized.password).toBe("[REDACTED]");
    expect((sanitized.nested as Record<string, unknown>).apiKey).toBe("[REDACTED]");
    expect((sanitized.nested as Record<string, unknown>).whatsappToken).toBe(
      "[REDACTED]"
    );
    expect((sanitized.nested as Record<string, unknown>).safeField).toBe("Noida");
  });
});
