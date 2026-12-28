export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated: December 2026 • Privacy-by-Design & Indian Data Protection Alignment
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-900">1. Multi-Tenant Data Isolation</h2>
          <p className="mt-2">
            WorkPilot stores business knowledge bases, customer contacts, conversations,
            and appointments inside tenant-isolated records keyed by your organization
            identifier. One business tenant can never query or view another tenant&apos;s
            data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">2. Information We Collect</h2>
          <p className="mt-2">
            We collect account registration details (name, work email, optional phone),
            business onboarding configuration (operating hours, services, FAQs), and
            operational CRM/conversation data submitted by authorized workspace users.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">3. Security & Credential Protection</h2>
          <p className="mt-2">
            Passwords are salted and hashed using scrypt, session tokens are stored as
            cryptographic hashes in HTTP-only cookies, sensitive metadata is redacted in
            audit logs, and third-party API secrets are never exposed to client browsers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">4. Healthcare & Sensitive Inquiries</h2>
          <p className="mt-2">
            Clinic tenants must configure AI employees strictly for administrative support,
            timings, and appointment scheduling—not medical diagnosis or clinical triage.
            Workspace owners remain data fiduciaries for end-customer consent under the
            Digital Personal Data Protection Act (DPDP), India.
          </p>
        </section>
      </div>
    </div>
  );
}
