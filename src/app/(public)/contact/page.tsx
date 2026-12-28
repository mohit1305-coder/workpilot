import { Clock, Globe2, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/marketing/contact-form";

export default function ContactPage() {
  return (
    <div className="bg-slate-50/70">
      <section className="wp-navy-surface py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Badge
            variant="indigo"
            className="border-indigo-400/30 bg-indigo-500/15 text-indigo-200"
          >
            Contact & Live Demo
          </Badge>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Book a WorkPilot walkthrough for your business
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Tell us about your clinic, coaching academy, or SMB workflow and we will help
            configure your first AI employee.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900">
                Onboarding & Pilot Support
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Priority setup assistance available for clinics and coaching centres in
                Noida, Greater Noida, and Delhi NCR.
              </p>

              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>Noida & Greater Noida Launch Hub, Uttar Pradesh, India</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>hello@workpilot.local</span>
                </div>
                <div className="flex items-start gap-3">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>Hindi & English onboarding consultations</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>Mon–Sat, 10:00 AM – 7:00 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="mb-5 text-xl font-bold text-slate-900">Request a Demo</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
