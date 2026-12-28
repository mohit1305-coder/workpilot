import Link from "next/link";
import {
  Bot,
  CalendarCheck,
  Database,
  Globe2,
  Lock,
  MessageCircle,
  Mic,
  ShieldCheck,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const FEATURE_GROUPS = [
  {
    icon: Bot,
    title: "AI Employee Builder",
    phase: "Core Platform",
    description:
      "Define custom names, roles, personalities, system instructions, working hours, authorized actions, and human escalation rules for each AI employee.",
  },
  {
    icon: Globe2,
    title: "Hindi & English Bilingual Engine",
    phase: "Core Platform",
    description:
      "Seamless support for English, Devanagari Hindi, and Hinglish code-mixed inquiries tailored for Indian customers.",
  },
  {
    icon: Database,
    title: "Knowledge Base & RAG Retrieval",
    phase: "Phase 3 Module",
    description:
      "Upload PDFs, DOCX, TXT files, pricing lists, and policies so responses stay grounded in verified business facts with citations.",
  },
  {
    icon: Users,
    title: "Integrated Lead CRM",
    phase: "Phase 3 Module",
    description:
      "Automatic customer record creation, lead stages (New -> Qualified -> Converted), tags, notes, and CSV exports.",
  },
  {
    icon: CalendarCheck,
    title: "Conflict-Free Appointment Engine",
    phase: "Phase 4 Module",
    description:
      "Real-time availability checking against operating hours with database-level double-booking protection and reminders.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Business Cloud API",
    phase: "Phase 4 Module",
    description:
      "Webhook signature verification, idempotent message handling, template notifications, and Sandbox testing when unconfigured.",
  },
  {
    icon: Workflow,
    title: "Visual Automation Workflows",
    phase: "Phase 5 Module",
    description:
      "Trigger welcome messages, lead qualification, owner alerts, and follow-up schedules with reliable background retries.",
  },
  {
    icon: Mic,
    title: "Voice AI Employee Architecture",
    phase: "Phase 5 Module",
    description:
      "Configurable STT/TTS/telephony abstraction for Hindi & English phone workflows plus mock test console.",
  },
  {
    icon: TrendingUp,
    title: "Real-Time Business Analytics",
    phase: "Phase 5 Module",
    description:
      "Measure conversations, qualified leads, appointment conversions, AI token usage, and human handoff ratios from live database records.",
  },
  {
    icon: Lock,
    title: "Multi-Tenant Security & RBAC",
    phase: "Phase 1 Built-In",
    description:
      "Strict organization isolation, scrypt password hashing, HTTP-only DB sessions, audit logging, and 4 role levels.",
  },
  {
    icon: ShieldCheck,
    title: "Healthcare & Industry Guardrails",
    phase: "Phase 1 Built-In",
    description:
      "Clinics enforce strict non-diagnosis policies so medical concerns are immediately escalated to qualified human staff.",
  },
  {
    icon: Zap,
    title: "Razorpay Subscription Billing",
    phase: "Phase 6 Module",
    description:
      "INR subscription tiers with server-side webhook verification and real usage metering.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      <section className="wp-navy-surface py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="indigo"
            className="border-indigo-400/30 bg-indigo-500/15 text-indigo-200"
          >
            Platform Architecture & Features
          </Badge>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Everything an SMB needs to run AI Employees reliably
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Designed like a modern enterprise SaaS—combining conversational AI, business
            knowledge retrieval, CRM, appointments, and strict tenant security.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_GROUPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant="outline">{item.phase}</Badge>
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-8 text-center">
          <h3 className="text-xl font-bold text-slate-900">
            Start configuring your first AI Employee today
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Register free, complete the guided onboarding flow, and inspect your default
            AI Receptionist right inside the WorkPilot dashboard.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/register"
              className="wp-gradient-bg rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            >
              Start Free
            </Link>
            <Link
              href="/pricing"
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
