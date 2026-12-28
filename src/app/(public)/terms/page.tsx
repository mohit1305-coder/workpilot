export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
        Terms and Conditions
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated: December 2026 • WorkPilot SaaS Platform Terms
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-900">1. Platform Usage & Account Roles</h2>
          <p className="mt-2">
            WorkPilot provides multi-tenant software tools enabling businesses to configure
            AI employees, manage customer inquiries, and schedule appointments. Workspace
            owners are responsible for managing role assignments (Business Owner, Manager,
            Employee) and authorized messaging templates.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">2. AI Guardrails & Domain Disclaimers</h2>
          <p className="mt-2">
            AI employees assist with administrative communication and workflow automation
            based on business-provided knowledge. WorkPilot is not a licensed healthcare,
            legal, or financial advisor. Healthcare businesses must preserve non-diagnosis
            escalation policies and verify urgent patient matters with qualified staff.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">3. Messaging & Compliance</h2>
          <p className="mt-2">
            When connecting WhatsApp Business Cloud API or telephony providers, tenants
            must comply with opt-in rules, template policies, and applicable Indian telecom
            and messaging regulations.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">4. Subscriptions & Sandbox Modes</h2>
          <p className="mt-2">
            Plan quotas apply per billing period. Paid subscriptions activate only upon
            server-side payment verification. Unconfigured third-party integrations operate
            explicitly in Sandbox/Mock mode for safe testing.
          </p>
        </section>
      </div>
    </div>
  );
}
