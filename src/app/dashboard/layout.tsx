import { redirect } from "next/navigation";
import { getCurrentSession } from "@/server/auth/session";
import { getTenantStore } from "@/server/db/tenant";
import { getRoleLabel } from "@/server/auth/rbac";
import { getIndustryProfile } from "@/lib/industries";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getCurrentSession();
  if (!session) {
    redirect("/login");
  }

  if (!session.organization || !session.organization.onboardingCompletedAt) {
    redirect("/onboarding");
  }

  const orgWithSub = await getTenantStore(session.organization.id).getOrganization();
  const planCode = orgWithSub?.subscription?.plan?.code ?? "FREE";
  const industryLabel = getIndustryProfile(session.organization.industry).shortLabel;
  const roleLabel = getRoleLabel(session.user.platformRole, session.membership?.role);

  return (
    <DashboardShell
      organizationName={session.organization.name}
      industryLabel={industryLabel}
      planCode={planCode}
      userName={session.user.name}
      userEmail={session.user.email}
      roleLabel={roleLabel}
      emailVerified={Boolean(session.user.emailVerifiedAt)}
      isSuperAdmin={session.user.platformRole === "SUPER_ADMIN"}
    >
      {children}
    </DashboardShell>
  );
}
