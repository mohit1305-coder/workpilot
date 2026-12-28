"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  Clock,
  HelpCircle,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import {
  INDUSTRY_PROFILES,
  LANGUAGE_LABELS,
  getIndustryProfile,
} from "@/lib/industries";
import type { IndustryType, LanguageMode } from "@prisma/client";

interface DayScheduleState {
  day: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

const DEFAULT_HOURS: DayScheduleState[] = [
  { day: "Monday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Tuesday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Wednesday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Thursday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Friday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Saturday", isOpen: true, openTime: "10:00", closeTime: "17:00" },
  { day: "Sunday", isOpen: false, openTime: "10:00", closeTime: "14:00" },
];

export function OnboardingWizard({
  userEmail,
  userPhone,
}: {
  userEmail: string;
  userPhone?: string | null;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [industry, setIndustry] = React.useState<IndustryType>("CLINIC_HEALTHCARE");
  const initialProfile = getIndustryProfile("CLINIC_HEALTHCARE");

  const [businessName, setBusinessName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [email, setEmail] = React.useState(userEmail);
  const [phone, setPhone] = React.useState(userPhone || "");
  const [website, setWebsite] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [preferredLanguage, setPreferredLanguage] =
    React.useState<LanguageMode>("BILINGUAL_HINDI_ENGLISH");
  const [timezone, setTimezone] = React.useState("Asia/Kolkata");
  const [appointmentDurationMin, setAppointmentDurationMin] = React.useState(20);
  const [operatingHours, setOperatingHours] = React.useState(
    DEFAULT_HOURS.map((d) => ({ ...d }))
  );
  const [services, setServices] = React.useState(
    initialProfile.sampleServices.map((s) => ({ ...s, description: "" }))
  );
  const [faqs, setFaqs] = React.useState(initialProfile.sampleFaqs.map((f) => ({ ...f })));

  function handleIndustryChange(nextIndustry: IndustryType) {
    setIndustry(nextIndustry);
    const profile = getIndustryProfile(nextIndustry);
    setServices(profile.sampleServices.map((s) => ({ ...s, description: "" })));
    setFaqs(profile.sampleFaqs.map((f) => ({ ...f })));
  }

  function validateCurrentStep(): boolean {
    setError(null);
    if (step === 1) {
      if (businessName.trim().length < 2) {
        setError("Enter your business name (at least 2 characters).");
        return false;
      }
      if (description.trim().length < 15) {
        setError("Provide a short business description (at least 15 characters).");
        return false;
      }
      if (!email.includes("@") || phone.trim().length < 8 || address.trim().length < 5) {
        setError("Complete business email, phone number, and address.");
        return false;
      }
    }
    if (step === 2) {
      if (services.length === 0 || services.some((s) => s.name.trim().length < 2)) {
        setError("Each service needs a valid name.");
        return false;
      }
    }
    if (step === 3) {
      if (
        faqs.length === 0 ||
        faqs.some((f) => f.question.trim().length < 5 || f.answer.trim().length < 3)
      ) {
        setError("Please ensure every FAQ has both a question and an answer.");
        return false;
      }
    }
    return true;
  }

  async function handleFinish(e: React.FormEvent) {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          industry,
          description,
          email,
          phone,
          website,
          address,
          operatingHours,
          services,
          appointmentDurationMin,
          faqs,
          preferredLanguage,
          timezone,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to complete onboarding.");
        return;
      }

      toast({
        type: "success",
        title: "Workspace & Default AI Employee Created!",
        description: `${json.data.defaultEmployee.name} is ready in your dashboard.`,
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error while saving onboarding configuration.");
    } finally {
      setLoading(false);
    }
  }

  const activeProfile = getIndustryProfile(industry);

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { num: 1, title: "Business Profile", icon: Building2 },
          { num: 2, title: "Hours & Services", icon: Clock },
          { num: 3, title: "FAQs & AI Setup", icon: Bot },
        ].map((item) => {
          const Icon = item.icon;
          const active = step === item.num;
          const completed = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num < step) setStep(item.num);
              }}
              className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
                active
                  ? "border-indigo-500 bg-indigo-50/70"
                  : completed
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-slate-200 bg-white opacity-70"
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  active
                    ? "wp-gradient-bg text-white"
                    : completed
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-600"
                }`}
              >
                {completed ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500">Step {item.num}</p>
                <p className="truncate text-xs font-semibold text-slate-900 sm:text-sm">
                  {item.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle>
            {step === 1
              ? "Tell WorkPilot about your business"
              : step === 2
                ? "Configure operating hours & bookable services"
                : "Add FAQs & review your default AI Employee"}
          </CardTitle>
          <CardDescription>
            {step === 1
              ? "This creates your tenant-isolated workspace and sets default industry safety policies."
              : step === 2
                ? "Your AI Employee uses these timings and durations when answering or scheduling."
                : "WorkPilot will automatically provision your default AI Employee from these details."}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleFinish} className="space-y-6">
            {error ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            {step === 1 ? (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-name">Business Name</Label>
                    <Input
                      id="ob-name"
                      required
                      placeholder="CarePlus Clinic / Apex Coaching"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-industry">Industry</Label>
                    <Select
                      id="ob-industry"
                      value={industry}
                      onChange={(e) => handleIndustryChange(e.target.value as IndustryType)}
                    >
                      {INDUSTRY_PROFILES.map((ind) => (
                        <option key={ind.value} value={ind.value}>
                          {ind.label}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="ob-desc">Business Description</Label>
                  <Textarea
                    id="ob-desc"
                    required
                    placeholder="Briefly explain what your business offers, key doctors/faculty, and location landmarks..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-email">Business Email</Label>
                    <Input
                      id="ob-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-phone">Business Phone / WhatsApp</Label>
                    <Input
                      id="ob-phone"
                      required
                      placeholder="+91 98100 00000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-website">Website (Optional)</Label>
                    <Input
                      id="ob-website"
                      placeholder="https://yourbusiness.in"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-lang">Preferred Conversation Language</Label>
                    <Select
                      id="ob-lang"
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value as LanguageMode)}
                    >
                      {(Object.keys(LANGUAGE_LABELS) as LanguageMode[]).map((lang) => (
                        <option key={lang} value={lang}>
                          {LANGUAGE_LABELS[lang]}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="ob-address">Business Address</Label>
                    <Input
                      id="ob-address"
                      required
                      placeholder="Sector 62, Noida, Uttar Pradesh"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-tz">Time Zone</Label>
                    <Select
                      id="ob-tz"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                    >
                      <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                      <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                      <option value="Europe/London">Europe/London (GMT/BST)</option>
                      <option value="America/New_York">America/New_York (EST)</option>
                    </Select>
                  </div>
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-slot">Default Appointment Duration (Minutes)</Label>
                    <Select
                      id="ob-slot"
                      value={String(appointmentDurationMin)}
                      onChange={(e) => setAppointmentDurationMin(Number(e.target.value))}
                    >
                      <option value="15">15 minutes</option>
                      <option value="20">20 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="45">45 minutes</option>
                      <option value="60">60 minutes</option>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label className="mb-2 block">Weekly Operating Hours</Label>
                  <div className="space-y-2 rounded-xl border border-slate-200 p-3 sm:p-4">
                    {operatingHours.map((item, idx) => (
                      <div
                        key={item.day}
                        className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                      >
                        <label className="flex w-32 items-center gap-2 text-sm font-medium text-slate-800">
                          <input
                            type="checkbox"
                            checked={item.isOpen}
                            onChange={(e) => {
                              const next = [...operatingHours];
                              next[idx] = { ...item, isOpen: e.target.checked };
                              setOperatingHours(next);
                            }}
                            className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                          />
                          {item.day}
                        </label>
                        {item.isOpen ? (
                          <div className="flex items-center gap-2">
                            <Input
                              type="time"
                              value={item.openTime}
                              onChange={(e) => {
                                const next = [...operatingHours];
                                next[idx] = { ...item, openTime: e.target.value };
                                setOperatingHours(next);
                              }}
                              className="h-9 w-32"
                            />
                            <span className="text-xs text-slate-400">to</span>
                            <Input
                              type="time"
                              value={item.closeTime}
                              onChange={(e) => {
                                const next = [...operatingHours];
                                next[idx] = { ...item, closeTime: e.target.value };
                                setOperatingHours(next);
                              }}
                              className="h-9 w-32"
                            />
                          </div>
                        ) : (
                          <span className="text-xs font-medium text-slate-400">Closed</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <Label>Services / Offerings</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setServices((prev) => [
                          ...prev,
                          { name: "", durationMin: appointmentDurationMin, priceInr: "0", description: "" },
                        ])
                      }
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Service
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {services.map((svc, idx) => (
                      <div
                        key={idx}
                        className="grid gap-2 rounded-xl border border-slate-200 p-3 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-6">
                          <Input
                            placeholder="Service name (e.g., General OPD)"
                            value={svc.name}
                            onChange={(e) => {
                              const next = [...services];
                              next[idx] = { ...svc, name: e.target.value };
                              setServices(next);
                            }}
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <Input
                            type="number"
                            min={5}
                            max={480}
                            placeholder="Mins"
                            value={svc.durationMin}
                            onChange={(e) => {
                              const next = [...services];
                              next[idx] = {
                                ...svc,
                                durationMin: Number(e.target.value) || 30,
                              };
                              setServices(next);
                            }}
                          />
                        </div>
                        <div className="flex gap-2 sm:col-span-3">
                          <Input
                            placeholder="₹ Fee"
                            value={svc.priceInr}
                            onChange={(e) => {
                              const next = [...services];
                              next[idx] = { ...svc, priceInr: e.target.value };
                              setServices(next);
                            }}
                          />
                          {services.length > 1 ? (
                            <button
                              type="button"
                              onClick={() =>
                                setServices((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="rounded-lg border border-slate-200 px-2.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                              aria-label="Remove service"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <Label className="inline-flex items-center gap-1.5">
                      <HelpCircle className="h-4 w-4 text-indigo-600" />
                      Starter Business FAQs
                    </Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setFaqs((prev) => [...prev, { question: "", answer: "" }])
                      }
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add FAQ
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="space-y-2 rounded-xl border border-slate-200 p-3.5"
                      >
                        <div className="flex items-center gap-2">
                          <Input
                            placeholder="Customer question..."
                            value={faq.question}
                            onChange={(e) => {
                              const next = [...faqs];
                              next[idx] = { ...faq, question: e.target.value };
                              setFaqs(next);
                            }}
                          />
                          {faqs.length > 1 ? (
                            <button
                              type="button"
                              onClick={() =>
                                setFaqs((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                              aria-label="Remove FAQ"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          ) : null}
                        </div>
                        <Textarea
                          placeholder="Verified business answer..."
                          value={faq.answer}
                          onChange={(e) => {
                            const next = [...faqs];
                            next[idx] = { ...faq, answer: e.target.value };
                            setFaqs(next);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="wp-gradient-bg flex h-9 w-9 items-center justify-center rounded-xl text-white">
                        <Bot className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          Auto-Provisioned Default AI Employee
                        </p>
                        <p className="text-xs text-slate-600">
                          {activeProfile.defaultEmployeeName}
                        </p>
                      </div>
                    </div>
                    <Badge variant="indigo">Free Plan Included</Badge>
                  </div>
                  <ul className="mt-3 space-y-1 text-xs text-slate-700">
                    {activeProfile.safetyGuardrails.map((rule) => (
                      <li key={rule}>• {rule}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}

            <div className="flex items-center justify-between border-t border-slate-100 pt-5">
              {step > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setError(null);
                    setStep((s) => s - 1);
                  }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <Button
                  type="button"
                  onClick={() => {
                    if (validateCurrentStep()) setStep((s) => s + 1);
                  }}
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" size="lg" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating Workspace...
                    </>
                  ) : (
                    <>
                      Launch Workspace & AI Employee
                      <CheckCircle2 className="h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
