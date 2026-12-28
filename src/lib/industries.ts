import type { AIEmployeeRole, IndustryType, LanguageMode } from "@prisma/client";

export interface IndustryProfile {
  value: IndustryType;
  label: string;
  shortLabel: string;
  badge?: string;
  headline: string;
  description: string;
  defaultRole: AIEmployeeRole;
  defaultEmployeeName: string;
  defaultPersonality: string;
  defaultTone: string;
  sampleServices: Array<{ name: string; durationMin: number; priceInr: string }>;
  sampleFaqs: Array<{ question: string; answer: string }>;
  safetyGuardrails: string[];
}

export const INDUSTRY_PROFILES: IndustryProfile[] = [
  {
    value: "CLINIC_HEALTHCARE",
    label: "Clinics & Healthcare",
    shortLabel: "Clinics",
    badge: "Initial Launch Focus • Noida & Greater Noida",
    headline: "24/7 AI Receptionist for OPD bookings & patient inquiries",
    description:
      "Answers timings, doctor availability, consultation fees, and books appointments while strictly escalating clinical symptoms to medical staff.",
    defaultRole: "RECEPTIONIST",
    defaultEmployeeName: "Aarav — Clinic AI Receptionist",
    defaultPersonality: "Empathetic, calm, punctual, and safety-conscious",
    defaultTone: "warm_professional",
    sampleServices: [
      { name: "General OPD Consultation", durationMin: 20, priceInr: "500" },
      { name: "Follow-up Visit", durationMin: 15, priceInr: "300" },
    ],
    sampleFaqs: [
      {
        question: "What are the clinic consultation timings?",
        answer: "Morning and evening OPD slots are available Monday to Saturday.",
      },
      {
        question: "Can I book an urgent appointment?",
        answer:
          "Yes, urgent requests are flagged directly to our clinic front desk for priority confirmation.",
      },
    ],
    safetyGuardrails: [
      "NEVER diagnose medical conditions, interpret lab reports, or prescribe medications.",
      "Immediately escalate chest pain, breathing distress, high fever, or emergency symptoms to clinic staff.",
      "Always clarify that medical guidance comes only from qualified doctors.",
    ],
  },
  {
    value: "COACHING_EDUCATION",
    label: "Coaching Institutes & Academies",
    shortLabel: "Coaching",
    badge: "Initial Launch Focus • Noida & Greater Noida",
    headline: "AI Admissions Counselor that qualifies students & books demo classes",
    description:
      "Handles JEE/NEET/board batch queries, fee structures, scholarship tests, and books parent counseling calls in Hindi & English.",
    defaultRole: "SALES_ASSISTANT",
    defaultEmployeeName: "Ananya — Admissions Counselor",
    defaultPersonality: "Encouraging, structured, knowledgeable, and persuasive",
    defaultTone: "friendly_structured",
    sampleServices: [
      { name: "Free Academic Counseling & Demo Class", durationMin: 30, priceInr: "0" },
      { name: "Foundation Batch Enrollment Inquiry", durationMin: 30, priceInr: "0" },
    ],
    sampleFaqs: [
      {
        question: "Do you offer weekend and evening batches?",
        answer: "Yes, we run morning, afternoon, and weekend batches for school students.",
      },
      {
        question: "Is a free demo lecture available before joining?",
        answer: "Yes, students can attend one complimentary demo session with faculty.",
      },
    ],
    safetyGuardrails: [
      "Do not guarantee specific exam ranks or unauthorized fee discounts.",
      "Escalate scholarship exceptions and custom installment requests to the centre head.",
    ],
  },
  {
    value: "REAL_ESTATE",
    label: "Real Estate Agencies",
    shortLabel: "Real Estate",
    headline: "Capture property leads & schedule site visits around the clock",
    description:
      "Qualifies buyer/tenant budget, BHK preference, locality, and books site visits with your sales team.",
    defaultRole: "LEAD_GENERATION",
    defaultEmployeeName: "Kabir — Property Advisor",
    defaultPersonality: "Responsive, detail-oriented, and consultative",
    defaultTone: "consultative_professional",
    sampleServices: [
      { name: "Guided Property Site Visit", durationMin: 45, priceInr: "0" },
      { name: "Portfolio Consultation", durationMin: 30, priceInr: "0" },
    ],
    sampleFaqs: [
      {
        question: "Are RERA registration details available?",
        answer: "Yes, verified project documentation is shared during the consultation.",
      },
    ],
    safetyGuardrails: [
      "Do not commit to unapproved discounts or legal title guarantees.",
      "Escalate final negotiation and agreement drafting to the licensed broker.",
    ],
  },
  {
    value: "SALON_SPA",
    label: "Salons & Spas",
    shortLabel: "Salons & Spas",
    headline: "Automated appointment scheduling & package recommendations",
    description:
      "Books haircuts, bridal consultations, and spa sessions without missed phone calls during peak hours.",
    defaultRole: "APPOINTMENT_MANAGER",
    defaultEmployeeName: "Meera — Salon Concierge",
    defaultPersonality: "Polite, attentive, and hospitable",
    defaultTone: "warm_hospitable",
    sampleServices: [
      { name: "Haircut & Styling", durationMin: 45, priceInr: "799" },
      { name: "Skin Consultation", durationMin: 30, priceInr: "499" },
    ],
    sampleFaqs: [
      {
        question: "Do I need a prior appointment on weekends?",
        answer: "Weekend bookings are strongly recommended to avoid waiting time.",
      },
    ],
    safetyGuardrails: [
      "Escalate allergy disclosures or dermatological concerns to senior stylists.",
    ],
  },
  {
    value: "GYM_FITNESS",
    label: "Gyms & Fitness Centres",
    shortLabel: "Gyms & Fitness",
    headline: "Turn Instagram & WhatsApp inquiries into trial workouts",
    description:
      "Answers membership plans, personal training timings, and books complimentary trial sessions.",
    defaultRole: "SALES_ASSISTANT",
    defaultEmployeeName: "Rohan — Fitness Desk AI",
    defaultPersonality: "Energetic, motivating, and clear",
    defaultTone: "upbeat_helpful",
    sampleServices: [
      { name: "Complimentary Trial Session", durationMin: 45, priceInr: "0" },
      { name: "Body Composition Assessment", durationMin: 30, priceInr: "0" },
    ],
    sampleFaqs: [
      {
        question: "What are the gym operating hours?",
        answer: "Open daily from early morning till late evening with trainer support.",
      },
    ],
    safetyGuardrails: [
      "Do not give medical injury clearance; advise consulting a physician for injuries.",
    ],
  },
  {
    value: "SMB_OTHER",
    label: "Small & Medium Businesses",
    shortLabel: "SMBs",
    headline: "Custom AI Employee trained on your services, pricing & SOPs",
    description:
      "Handle inquiries, follow-ups, quotes, and support tickets automatically across English and Hindi.",
    defaultRole: "CUSTOMER_SUPPORT",
    defaultEmployeeName: "Aria — Business AI Desk",
    defaultPersonality: "Reliable, concise, and helpful",
    defaultTone: "warm_professional",
    sampleServices: [
      { name: "Discovery Consultation", durationMin: 30, priceInr: "0" },
    ],
    sampleFaqs: [
      {
        question: "How quickly can your team get back to me?",
        answer: "Our team responds to escalated inquiries within one business hour.",
      },
    ],
    safetyGuardrails: [
      "Only answer from verified business information and escalate unfamiliar requests.",
    ],
  },
];

export const LANGUAGE_LABELS: Record<LanguageMode, string> = {
  BILINGUAL_HINDI_ENGLISH: "Hindi + English (Bilingual / Hinglish)",
  ENGLISH: "English",
  HINDI: "Hindi (हिन्दी)",
};

export function getIndustryProfile(industry: IndustryType): IndustryProfile {
  return (
    INDUSTRY_PROFILES.find((item) => item.value === industry) ??
    INDUSTRY_PROFILES[INDUSTRY_PROFILES.length - 1]
  );
}
