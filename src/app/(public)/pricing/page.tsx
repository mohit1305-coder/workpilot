import { Badge } from "@/components/ui/badge";
import { PricingGrid } from "@/components/marketing/pricing-grid";
import { FaqSection } from "@/components/marketing/faq-section";

export default function PricingPage() {
  return (
    <div className="bg-white">
      <section className="wp-navy-surface py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="indigo"
            className="border-indigo-400/30 bg-indigo-500/15 text-indigo-200"
          >
            Plans & Pricing
          </Badge>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Simple, predictable pricing in INR
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Start on the Free tier with 1 AI Employee. Upgrade seamlessly via Razorpay as
            your clinic, institute, or business grows.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <PricingGrid />
        <p className="mt-6 text-center text-xs text-slate-500">
          All paid subscriptions use server-verified Razorpay billing (Test Mode until
          live Razorpay credentials are enabled). GST applicable as per Indian tax rules.
        </p>
      </section>

      <section className="border-t border-slate-100 bg-slate-50/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            Billing & Plan FAQs
          </h2>
          <FaqSection />
        </div>
      </section>
    </div>
  );
}
