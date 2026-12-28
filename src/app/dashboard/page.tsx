import Link from "next/link";
import {
  Bot,
  Calendar,
  CheckCircle2,
  Database,
  MessageSquare,
  ShieldAlert,
  Users,
} from "lucide-react";
import { requireOrganizationContext } from "@/server/auth/session";
import { getTenantStore } from "@/server/db/tenant";
import { hasOrganizationPermission } from "@/server/auth/rbac";
import { LANGUAGE_LABELS, getIndustryProfile } from "@/lib/industries";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmployeeToggleButton } from "@/components/dashboard/employee-toggle-button";

export default async function DashboardOverviewPage() {
  const ctx = await requireOrganizationContext("org:read");
  const store = getTenantStore(ctx.organization.id);

  const [orgDetails, aiEmployees, counts] = await Promise.all([
    store.getOrganization(),
    store.listAIEmployees(),
    store.countDashboardEntities(),
  ]);

  const [aiCount, customerCount, conversationCount, appointmentCount, docCount] = counts;
  const canEditEmployee = hasOrganizationPermission(
    ctx.membership.role,
    "ai_employee:write"
  );
  const industryProfile = getIndustryProfile(ctx.organization.industry);
  const defaultEmployee = aiEmployees[0] ?? null;

  const stats = [
    { label: "AI Employees", value: aiCount, icon: Bot, note: "Active digital staff" },
    { label: "Customers", value: customerCount, icon: Users, note: "Captured CRM contacts" },
    { label: "Conversations", value: conversationCount, icon: MessageSquare, note: "Tracked threads" },
    { label: "Appointments", value: appointmentCount, icon: Calendar, note: "Booked slots" },
    { label: "Knowledge Docs", value: docCount, icon: Database, note: "Indexed files" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="indigo">Phase 1 Foundation Active</Badge>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome to {ctx.organization.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {industryProfile.label} •{" "}
            {LANGUAGE_LABELS[ctx.organization.preferredLanguage]} •{" "}
            {ctx.organization.timezone}
          </p>
        </div>

        <Link
          href="/dashboard/settings"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          View Business Profile
        </Link>
      </div>

      {/* Real Database Counts (Zero fabricated numbers) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="border-slate-200/90">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">{item.label}</span>
                  <Icon className="h-4 w-4 text-indigo-600" />
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900">{item.value}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{item.note}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Auto-Provisioned Default AI Employee */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>Your Default AI Employee</CardTitle>
              <CardDescription>
                Automatically created from your business onboarding profile.
              </CardDescription>
            </div>
            {defaultEmployee ? (
              <Badge variant={defaultEmployee.isActive ? "success" : "default"}>
                {defaultEmployee.isActive ? "Active" : "Paused"}
              </Badge>
            ) : null}
          </CardHeader>

          <CardContent className="space-y-4">
            {defaultEmployee ? (
              <>
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="wp-gradient-bg flex h-10 w-10 items-center justify-center rounded-xl text-white">
                        <Bot className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {defaultEmployee.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          Role: {defaultEmployee.roleType} • Tone: {defaultEmployee.tone}
                        </p>
                      </div>
                    </div>

                    <EmployeeToggleButton
                      employeeId={defaultEmployee.id}
                      employeeName={defaultEmployee.name}
                      initialActive={defaultEmployee.isActive}
                      canEdit={canEditEmployee}
                    />
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {defaultEmployee.jobDescription}
                  </p>
                </div>

                {ctx.organization.industry === "CLINIC_HEALTHCARE" ? (
                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>
                      <strong>Healthcare Safety Policy Active:</strong> This AI employee
                      will not diagnose symptoms or prescribe treatment and escalates
                      urgent clinical messages directly to staff.
                    </span>
                  </div>
                ) : null}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-500">
                    Plan Limit: {aiCount} / {orgDetails?.subscription?.plan.maxAiEmployees ?? 1} AI
                    Employees
                  </span>
                  <Link
                    href="/dashboard/employees"
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Inspect Instructions & Guardrails →
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-500">
                No AI employee found yet for this organization.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Honest Integration & Phase Status */}
        <Card id="phase-roadmap" className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Integrations & Build Roadmap</CardTitle>
            <CardDescription>
              Live connection status—sandbox modes are explicitly labelled.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
              <span className="font-medium text-slate-800">Multi-Tenant Auth & Onboarding</span>
              <Badge variant="success">
                <CheckCircle2 className="h-3 w-3" />
                Live (Phase 1)
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
              <span className="font-medium text-slate-800">Anthropic Claude Chat Engine</span>
              <Badge variant="outline">Phase 2</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
              <span className="font-medium text-slate-800">Knowledge Base (RAG) & CRM</span>
              <Badge variant="outline">Phase 3</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
              <span className="font-medium text-slate-800">WhatsApp Cloud API</span>
              <Badge variant="warning">Sandbox • Phase 4</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
              <span className="font-medium text-slate-800">Voice AI & Automations</span>
              <Badge variant="warning">Mock Mode • Phase 5</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
              <span className="font-medium text-slate-800">Razorpay Subscriptions</span>
              <Badge variant="outline">Test Mode • Phase 6</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
