import { Bot, ShieldCheck } from "lucide-react";
import { requireOrganizationContext } from "@/server/auth/session";
import { getTenantStore } from "@/server/db/tenant";
import { hasOrganizationPermission } from "@/server/auth/rbac";
import { LANGUAGE_LABELS } from "@/lib/industries";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmployeeToggleButton } from "@/components/dashboard/employee-toggle-button";

export default async function DashboardEmployeesPage() {
  const ctx = await requireOrganizationContext("org:read");
  const employees = await getTenantStore(ctx.organization.id).listAIEmployees();
  const canEdit = hasOrganizationPermission(ctx.membership.role, "ai_employee:write");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">AI Employees</h1>
        <p className="mt-1 text-sm text-slate-600">
          Your tenant-scoped AI staff. Full custom AI Employee Builder CRUD & live Claude
          testing launch in Phase 2.
        </p>
      </div>

      {employees.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-slate-500">
            No AI Employees provisioned yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {employees.map((emp) => (
            <Card key={emp.id}>
              <CardHeader className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  <div className="wp-gradient-bg flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle>{emp.name}</CardTitle>
                      {emp.isDefault ? <Badge variant="indigo">Default</Badge> : null}
                      <Badge variant={emp.isActive ? "success" : "default"}>
                        {emp.isActive ? "Active" : "Paused"}
                      </Badge>
                    </div>
                    <CardDescription className="mt-1">
                      {emp.roleType} • {LANGUAGE_LABELS[emp.language]} • Personality:{" "}
                      {emp.personality}
                    </CardDescription>
                  </div>
                </div>

                <EmployeeToggleButton
                  employeeId={emp.id}
                  employeeName={emp.name}
                  initialActive={emp.isActive}
                  canEdit={canEdit}
                />
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    System Instructions (Generated from Onboarding)
                  </p>
                  <pre className="mt-2 max-h-64 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-slate-700">
                    {emp.systemInstructions}
                  </pre>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>
                    Scoped strictly to organization <strong>{ctx.organization.name}</strong>
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
