import type { PlanCode } from "@prisma/client";

export interface PlanDefinition {
  code: PlanCode;
  name: string;
  tagline: string;
  description: string;
  priceInrPaise: number;
  priceUsdCents: number;
  maxAiEmployees: number;
  maxMonthlyConversations: number;
  maxKnowledgeDocs: number;
  highlighted?: boolean;
  features: string[];
}

export const PLAN_CATALOG: PlanDefinition[] = [
  {
    code: "FREE",
    name: "Free",
    tagline: "Test WorkPilot for your clinic or centre",
    description:
      "Start with 1 AI employee and basic web chat to experience 24/7 automated responses.",
    priceInrPaise: 0,
    priceUsdCents: 0,
    maxAiEmployees: 1,
    maxMonthlyConversations: 100,
    maxKnowledgeDocs: 2,
    features: [
      "1 AI Employee (Receptionist)",
      "100 monthly conversations",
      "Website chat test console",
      "English & Hindi support",
      "Basic dashboard overview",
    ],
  },
  {
    code: "STARTER",
    name: "Starter",
    tagline: "Built for solo clinics & coaching tutors",
    description:
      "Capture and qualify leads automatically with CRM storage and starter follow-up workflows.",
    priceInrPaise: 149900,
    priceUsdCents: 1900,
    maxAiEmployees: 2,
    maxMonthlyConversations: 1000,
    maxKnowledgeDocs: 10,
    features: [
      "Up to 2 AI Employees",
      "1,000 monthly conversations",
      "Built-in CRM & lead pipeline",
      "Appointment slot scheduling",
      "Starter follow-up automations",
    ],
  },
  {
    code: "PRO",
    name: "Pro",
    tagline: "Full WhatsApp & RAG operations engine",
    description:
      "Connect WhatsApp Business Cloud API, upload PDF knowledge bases, and track real analytics.",
    priceInrPaise: 399900,
    priceUsdCents: 4900,
    maxAiEmployees: 5,
    maxMonthlyConversations: 5000,
    maxKnowledgeDocs: 50,
    highlighted: true,
    features: [
      "Up to 5 AI Employees",
      "5,000 monthly conversations",
      "WhatsApp Business Cloud API",
      "PDF/DOCX Knowledge Base (RAG)",
      "Multi-step automation workflows",
      "Full business analytics & human handoff",
    ],
  },
  {
    code: "BUSINESS",
    name: "Business",
    tagline: "Multi-branch clinics, institutes & teams",
    description:
      "Scale across branches with Voice AI architecture, granular RBAC, and dedicated priority.",
    priceInrPaise: 999900,
    priceUsdCents: 12900,
    maxAiEmployees: 20,
    maxMonthlyConversations: 25000,
    maxKnowledgeDocs: 250,
    features: [
      "Up to 20 AI Employees",
      "25,000 monthly conversations",
      "Voice AI employee capabilities",
      "Role-based team permissions (Owner/Manager/Employee)",
      "Custom escalation & audit logs",
      "Priority onboarding support",
    ],
  },
];

export function formatInrFromPaise(paise: number): string {
  if (paise === 0) return "₹0";
  const rupees = Math.round(paise / 100);
  return `₹${rupees.toLocaleString("en-IN")}`;
}
