import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentSession } from "@/server/auth/session";
import { BrandLogo } from "@/components/layout/brand-logo";
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";

export default async function OnboardingPage() {
  const session = await getCurrentSession();
  if (!session) {
    redirect("/login");
  }

  if (session.organization?.onboardingCompletedAt) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/">
            <BrandLogo />
          </Link>
          <span className="text-xs font-medium text-slate-500">
            Signed in as {session.user.email}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Set up your WorkPilot business workspace
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Complete these steps once to initialize your multi-tenant workspace and your
            first AI Employee.
          </p>
        </div>

        <OnboardingWizard
          userEmail={session.user.email}
          userPhone={session.user.phone}
        />
      </main>
    </div>
  );
}
