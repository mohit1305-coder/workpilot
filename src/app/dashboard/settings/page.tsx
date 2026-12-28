import { requireOrganizationContext } from "@/server/auth/session";
import { LANGUAGE_LABELS, getIndustryProfile } from "@/lib/industries";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DayHour {
  day: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

interface ServiceItem {
  name: string;
  durationMin: number;
  priceInr?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

export default async function DashboardSettingsPage() {
  const ctx = await requireOrganizationContext("org:read");
  const org = ctx.organization;
  const industry = getIndustryProfile(org.industry);
  const hours = Array.isArray(org.operatingHours)
    ? (org.operatingHours as unknown as DayHour[])
    : [];
  const services = Array.isArray(org.services)
    ? (org.services as unknown as ServiceItem[])
    : [];
  const faqs = Array.isArray(org.faqs) ? (org.faqs as unknown as FaqItem[]) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Business Profile & Onboarding Data
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Verified business details powering your WorkPilot AI Employees.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Organization Details</CardTitle>
            <CardDescription>Slug: {org.slug}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Business Name</span>
              <span className="font-medium text-slate-900">{org.name}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Industry</span>
              <Badge variant="indigo">{industry.label}</Badge>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Language</span>
              <span className="font-medium text-slate-900">
                {LANGUAGE_LABELS[org.preferredLanguage]}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Time Zone</span>
              <span className="font-medium text-slate-900">{org.timezone}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Appointment Slot</span>
              <span className="font-medium text-slate-900">
                {org.appointmentDurationMin} mins
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Email & Phone</span>
              <span className="text-right font-medium text-slate-900">
                {org.email} • {org.phone}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Address</span>
              <p className="mt-1 font-medium text-slate-900">{org.address || "—"}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Operating Hours</CardTitle>
            <CardDescription>Weekly schedule used for bookings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {hours.map((h) => (
              <div
                key={h.day}
                className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0"
              >
                <span className="font-medium text-slate-800">{h.day}</span>
                {h.isOpen ? (
                  <span className="text-slate-600">
                    {h.openTime} – {h.closeTime}
                  </span>
                ) : (
                  <Badge variant="default">Closed</Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Configured Services ({services.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-sm">
            {services.map((s, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3"
              >
                <span className="font-medium text-slate-900">{s.name}</span>
                <span className="text-xs text-slate-600">
                  {s.durationMin}m {s.priceInr ? `• ₹${s.priceInr}` : ""}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Starter FAQs ({faqs.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {faqs.map((f, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 p-3">
                <p className="font-semibold text-slate-900">Q: {f.question}</p>
                <p className="mt-1 text-xs text-slate-600">A: {f.answer}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
