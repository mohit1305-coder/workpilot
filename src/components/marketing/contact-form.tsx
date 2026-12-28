"use client";

import * as React from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export function ContactForm() {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    industry: "CLINIC_HEALTHCARE",
    city: "Noida",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to submit inquiry.");
        return;
      }

      setSubmitted(true);
      toast({
        type: "success",
        title: "Demo inquiry received",
        description: "Our onboarding team will reach out within 1 business day.",
      });
    } catch {
      setError("Network error while sending inquiry.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          Demo Request Logged
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Thank you, {form.name}. Your inquiry for{" "}
          <span className="font-medium text-slate-900">{form.businessName}</span> has
          been recorded. You can also create your workspace immediately via Free Trial.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setSubmitted(false);
            setForm((prev) => ({ ...prev, message: "" }));
          }}
        >
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">Your Name</Label>
          <Input
            id="contact-name"
            required
            placeholder="Dr. Rohan Sharma"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-email">Work Email</Label>
          <Input
            id="contact-email"
            type="email"
            required
            placeholder="owner@clinic.in"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-phone">Phone / WhatsApp Number</Label>
          <Input
            id="contact-phone"
            required
            placeholder="+91 98100 00000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-business">Business Name</Label>
          <Input
            id="contact-business"
            required
            placeholder="CarePlus Clinic / Apex Academy"
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-industry">Industry</Label>
          <Select
            id="contact-industry"
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
          >
            <option value="CLINIC_HEALTHCARE">Clinic / Healthcare</option>
            <option value="COACHING_EDUCATION">Coaching Institute</option>
            <option value="REAL_ESTATE">Real Estate Agency</option>
            <option value="SALON_SPA">Salon & Spa</option>
            <option value="GYM_FITNESS">Gym & Fitness Centre</option>
            <option value="SMB_OTHER">Other SMB</option>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-city">City</Label>
          <Input
            id="contact-city"
            required
            placeholder="Noida / Greater Noida"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message">What should your AI Employee automate?</Label>
        <Textarea
          id="contact-message"
          required
          placeholder="Tell us about your daily inquiries, appointment volume, and preferred languages..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Inquiry...
          </>
        ) : (
          "Book a Live Demo"
        )}
      </Button>
    </form>
  );
}
