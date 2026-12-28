import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { INDUSTRY_PROFILES } from "@/lib/industries";

export default function SolutionsPage() {
  return (
    <div className="bg-white">
      <section className="wp-navy-surface py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="indigo"
            className="border-indigo-400/30 bg-indigo-500/15 text-indigo-200"
          >
            Industry Solutions
          </Badge>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Purpose-built AI Employees for every high-inquiry business
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Starting with Clinics and Coaching Centres in Noida & Greater Noida, and
            pre-configured across Real Estate, Salons, Gyms, and Indian SMBs.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        {INDUSTRY_PROFILES.map((profile) => (
          <div
            key={profile.value}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-bold text-slate-900">{profile.label}</h2>
                  {profile.badge ? (
                    <Badge variant="success">{profile.badge}</Badge>
                  ) : null}
                </div>
                <p className="mt-1 text-sm font-medium text-indigo-600">
                  {profile.headline}
                </p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                  {profile.description}
                </p>
              </div>
              <Link
                href="/register"
                className="wp-gradient-bg inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white"
              >
                Deploy for {profile.shortLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Pre-Configured Role & Starter Services
                </h3>
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  {profile.defaultEmployeeName}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Personality: {profile.defaultPersonality}
                </p>
                <ul className="mt-3 space-y-2">
                  {profile.sampleServices.map((svc) => (
                    <li
                      key={svc.name}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>
                        {svc.name} ({svc.durationMin} mins
                        {svc.priceInr !== "0" ? ` • ₹${svc.priceInr}` : " • Free"})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-900 uppercase">
                  <ShieldAlert className="h-4 w-4 text-amber-600" />
                  Built-In Operational Guardrails
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-amber-950">
                  {profile.safetyGuardrails.map((rule) => (
                    <li key={rule}>• {rule}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
