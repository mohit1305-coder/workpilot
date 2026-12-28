import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { getCurrentSession } from "@/server/auth/session";
import { prisma } from "@/server/db/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function SuperAdminPage() {
  const session = await getCurrentSession();
  if (!session) {
    redirect("/login");
  }

  if (session.user.platformRole !== "SUPER_ADMIN") {
    redirect("/dashboard");
  }

  const [orgCount, userCount, recentOrgs] = await Promise.all([
    prisma.organization.count(),
    prisma.user.count(),
    prisma.organization.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      include: {
        subscription: { include: { plan: true } },
      },
    }),
  ]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="wp-gradient-bg flex h-10 w-10 items-center justify-center rounded-xl text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              WorkPilot Super Admin Console
            </h1>
            <p className="text-xs text-slate-500">
              Protected platform-level view (Full Admin controls expand in Phase 6).
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardDescription>Total Organizations</CardDescription>
              <CardTitle className="text-3xl">{orgCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Registered Users</CardDescription>
              <CardTitle className="text-3xl">{userCount}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Workspaces</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentOrgs.length === 0 ? (
              <p className="text-sm text-slate-500">No tenant workspaces created yet.</p>
            ) : (
              recentOrgs.map((org) => (
                <div
                  key={org.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{org.name}</p>
                    <p className="text-xs text-slate-500">
                      {org.industry} • {org.email}
                    </p>
                  </div>
                  <Badge variant="indigo">
                    {org.subscription?.plan.code ?? "FREE"}
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
