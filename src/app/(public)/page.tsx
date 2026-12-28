import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Database,
  Globe2,
  Headphones,
  MessageSquareText,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PricingGrid } from "@/components/marketing/pricing-grid";
import { FaqSection } from "@/components/marketing/faq-section";
import { INDUSTRY_PROFILES } from "@/lib/industries";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Onboard Your Business in 3 Minutes",
    description:
      "Add operating hours, services, slot duration, FAQs, and choose English, Hindi, or Hinglish.",
  },
  {
    step: "02",
    title: "Configure Your AI Employee & Guardrails",
    description:
      "WorkPilot provisions an AI Receptionist or Sales Assistant with your business memory, tone, and human escalation rules.",
  },
  {
    step: "03",
    title: "Automate Inquiries, Leads & Bookings 24/7",
    description:
      "Customers get instant answers while your team keeps full CRM history, confirmed appointments, and human takeover.",
  },
];

const CORE_CAPABILITIES = [
  {
    icon: Bot,
    title: "Specialized AI Employees",
    description:
      "Create Receptionists, Sales Assistants, Appointment Managers, and Support Agents with distinct roles and memory.",
  },
  {
    icon: Globe2,
    title: "Hindi & English Native",
    description:
      "Serve customers comfortably across English, Devanagari Hindi, and natural Hinglish conversations.",
  },
  {
    icon: Database,
    title: "Business Knowledge RAG",
    description:
      "Ground replies in your uploaded brochures, fees, and policies—never invent unverified answers.",
  },
  {
    icon: CalendarCheck,
    title: "Conflict-Free Appointments",
    description:
      "Check real business hours and prevent double bookings with transactional slot enforcement.",
  },
  {
    icon: ShieldAlert,
    title: "Authorized Actions & Safety",
    description:
      "Clinics automatically enforce non-diagnosis rules and escalate clinical urgency directly to doctors or staff.",
  },
  {
    icon: Workflow,
    title: "Automations & Human Handoff",
    description:
      "Qualify leads, trigger follow-up workflows, and pass nuanced threads smoothly to human managers.",
  },
];

const SAMPLE_SCENARIOS = [
  {
    badge: "Sample Scenario • Healthcare Clinic",
    name: "CareLine Dental & OPD Clinic (Sample)",
    location: "Sector 62, Noida (Illustrative)",
    quote:
      "Patients messaging after 9 PM get instant OPD fee details and book morning slots—while tooth-pain emergencies trigger immediate front-desk escalation without giving medical advice.",
    role: "AI Receptionist + Urgent Escalation",
  },
  {
    badge: "Sample Scenario • Coaching Institute",
    name: "Shiksha JEE/NEET Academy (Sample)",
    location: "Alpha I, Greater Noida (Illustrative)",
    quote:
      "Parents inquiring in Hindi about weekend foundation batches get syllabus answers and book a Saturday demo class directly into the counselor calendar.",
    role: "AI Admissions Counselor",
  },
  {
    badge: "Sample Scenario • Salon & Wellness",
    name: "Aura Studio & Spa (Sample)",
    location: "Noida Extension (Illustrative)",
    quote:
      "Weekend walk-in queries turn into confirmed bookings with automated pre-visit reminders, cutting missed phone inquiries during busy hours.",
    role: "AI Appointment Manager",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="wp-navy-surface wp-grid-pattern relative overflow-hidden text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Badge
                variant="indigo"
                className="mb-6 border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-indigo-200"
              >
                <Sparkles className="h-3.5 w-3.5" />
                India-First Multi-Tenant AI Workforce • Hindi & English
              </Badge>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Your AI Employees.{" "}
                <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-sky-300 bg-clip-text text-transparent">
                  Working 24/7.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Automate customer conversations, capture leads, book appointments and grow
                your business with intelligent AI employees.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/register"
                  className="wp-gradient-bg inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold text-white shadow-lg shadow-indigo-600/30 transition-opacity hover:opacity-95"
                >
                  Start Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 text-base font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800"
                >
                  Book a Demo
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Free plan to start
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Hindi & English support
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Noida & Greater Noida clinic/coaching ready
                </span>
              </div>
            </div>

            {/* Interactive Preview Card (Clearly Labelled Product Preview) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="wp-gradient-bg flex h-10 w-10 items-center justify-center rounded-xl text-white">
                      <Bot className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Aarav • AI Receptionist
                      </p>
                      <p className="text-xs text-emerald-400">
                        Active • Bilingual (Hindi + English)
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                    Product Preview
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-xs sm:text-sm">
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-indigo-600/90 px-3.5 py-2.5 text-white">
                    Namaste! Kal subah 11 AM Dr. Mehta ke saath OPD appointment milega?
                  </div>
                  <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-slate-200">
                    Namaste! Kal 11:00 AM slot available hai (Consultation fee ₹500).
                    Confirm karne ke liye kripya apna naam aur phone number share karein.
                  </div>
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                    <span className="font-semibold">Safety Policy Active:</span> Clinical
                    symptoms automatically escalate to clinic staff—never diagnosed by AI.
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-800 pt-4 text-center">
                  <div className="rounded-lg bg-slate-800/60 p-2">
                    <MessageSquareText className="mx-auto h-4 w-4 text-indigo-300" />
                    <p className="mt-1 text-[11px] text-slate-300">24/7 Replies</p>
                  </div>
                  <div className="rounded-lg bg-slate-800/60 p-2">
                    <CalendarCheck className="mx-auto h-4 w-4 text-violet-300" />
                    <p className="mt-1 text-[11px] text-slate-300">Slot Booking</p>
                  </div>
                  <div className="rounded-lg bg-slate-800/60 p-2">
                    <UserCheck className="mx-auto h-4 w-4 text-sky-300" />
                    <p className="mt-1 text-[11px] text-slate-300">Human Handoff</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW WORKPILOT WORKS */}
      <section className="border-b border-slate-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="indigo">How WorkPilot Works</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From business signup to your first AI Employee in minutes
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built for real daily operations—not generic chatbot widgets.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-shadow hover:shadow-md"
              >
                <span className="wp-gradient-text text-sm font-extrabold tracking-wider">
                  STEP {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI EMPLOYEE FEATURES */}
      <section className="bg-slate-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Badge variant="indigo">Platform Capabilities</Badge>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                AI Employees with memory, knowledge & authorized actions
              </h2>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Explore all features
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_CAPABILITIES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES SERVED */}
      <section className="border-y border-slate-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="indigo">Industries Served</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Tailored playbooks for high-touch Indian SMBs
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Launching first with clinics and coaching centres in Noida & Greater Noida,
              with ready configurations across six core verticals.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_PROFILES.map((industry) => (
              <div
                key={industry.value}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-200"
              >
                <div>
                  {industry.badge ? (
                    <Badge variant="success" className="mb-3">
                      {industry.badge}
                    </Badge>
                  ) : null}
                  <h3 className="text-lg font-bold text-slate-900">{industry.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {industry.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs font-medium text-indigo-600">
                    Default AI Role: {industry.defaultEmployeeName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section className="bg-slate-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Badge variant="indigo">Transparent INR Pricing</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Start free, upgrade as your AI team scales
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Every new workspace starts on the Free plan with 1 AI Employee—no credit
              card required.
            </p>
          </div>
          <PricingGrid />
        </div>
      </section>

      {/* CLEARLY LABELLED SAMPLE TESTIMONIALS / ILLUSTRATIVE SCENARIOS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="warning">Sample Content • Illustrative Scenarios</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How local businesses deploy WorkPilot
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Note: Below are clearly labelled sample workflow examples illustrating how
              pilot businesses use WorkPilot (not fabricated customer reviews).
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SAMPLE_SCENARIOS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <div>
                  <Badge variant="outline" className="mb-3 bg-white">
                    {item.badge}
                  </Badge>
                  <p className="text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-200/80 pt-4">
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.location} • {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="border-t border-slate-100 bg-slate-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Badge variant="indigo">FAQ</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Common questions from business owners
            </h2>
          </div>
          <FaqSection />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="wp-navy-surface py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to hire your first AI Employee?
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Launch your workspace in minutes or schedule a walkthrough with our team.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <Link
              href="/register"
              className="wp-gradient-bg inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white"
            >
              Start Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 text-sm font-semibold text-slate-100 hover:bg-slate-800"
            >
              <Headphones className="h-4 w-4" />
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
