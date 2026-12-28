"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Does WorkPilot support both Hindi and English conversations?",
    a: "Yes. During onboarding you can choose English, Hindi, or Bilingual (Hindi + English / Hinglish) so your AI employee greets and assists Indian customers naturally in the language they message in.",
  },
  {
    q: "How does WorkPilot keep medical clinics safe from wrong AI advice?",
    a: "Every healthcare workspace runs with strict non-diagnosis guardrails. Your AI receptionist answers clinic hours, consultation fees, and books appointments, while immediately escalating medical symptoms, lab interpretations, or urgent requests to human clinic staff.",
  },
  {
    q: "Do I need WhatsApp Business API and Razorpay keys to start?",
    a: "No. You can register free, complete business onboarding, and deploy your default AI employee right away. Unconfigured channels transparently run in Sandbox Mode until you connect live Meta Cloud API or Razorpay credentials.",
  },
  {
    q: "How is my business data isolated from other companies on WorkPilot?",
    a: "WorkPilot enforces strict multi-tenant architecture at both database and API layers. Every document, conversation, lead, and appointment is scoped to your organization ID and verified against your authenticated session role.",
  },
  {
    q: "Can human staff take over a conversation at any time?",
    a: "Yes. AI employees follow explicit escalation rules for complex, urgent, or VIP inquiries and support instant human handoff without losing the customer conversation history.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="p-5 sm:p-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-semibold text-slate-900 sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-slate-400 transition-transform",
                  isOpen && "rotate-180 text-indigo-600"
                )}
              />
            </button>
            {isOpen ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.a}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
