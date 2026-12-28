import Link from "next/link";
import { Building2, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="wp-navy-surface py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="indigo"
            className="border-indigo-400/30 bg-indigo-500/15 text-indigo-200"
          >
            About WorkPilot
          </Badge>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Giving every Indian SMB an always-on digital workforce
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            WorkPilot bridges the gap between basic chatbots and real front-desk team
            members—combining memory, business documents, and safe action execution.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-6">
            <MapPin className="h-6 w-6 text-indigo-600" />
            <h2 className="mt-4 text-lg font-bold text-slate-900">
              Focused Launch Strategy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Instead of chasing every sector blindly, WorkPilot starts deeply with
              clinics and coaching centres in Noida and Greater Noida before expanding
              nationwide and globally.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <Sparkles className="h-6 w-6 text-indigo-600" />
            <h2 className="mt-4 text-lg font-bold text-slate-900">
              Action-First AI Employees
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every AI employee carries scoped knowledge, bilingual Hindi + English fluency,
              and authorized actions such as lead capture, appointment booking, and
              human handoff.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <ShieldCheck className="h-6 w-6 text-indigo-600" />
            <h2 className="mt-4 text-lg font-bold text-slate-900">
              Safety & Multi-Tenant Trust
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Built with strict tenant isolation, PII-aware audit logging, and domain
              guardrails like non-diagnosis escalation for healthcare clinics.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="wp-gradient-bg flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Pilot with WorkPilot in Noida / Greater Noida
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Running a clinic, dental studio, or coaching institute? Try our Free workspace
                or schedule a personalized setup call.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="wp-gradient-bg shrink-0 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
          >
            Book a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
