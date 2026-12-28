import { describe, it, expect } from "vitest";
import { onboardingSchema } from "@/lib/validators/onboarding";
import { buildDefaultAIEmployeeConfig } from "@/server/onboarding/service";

const SAMPLE_HOURS = [
  { day: "Monday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Tuesday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Wednesday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Thursday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Friday", isOpen: true, openTime: "09:30", closeTime: "19:30" },
  { day: "Saturday", isOpen: true, openTime: "10:00", closeTime: "17:00" },
  { day: "Sunday", isOpen: false, openTime: "10:00", closeTime: "14:00" },
] as const;

describe("Business Onboarding & Default AI Employee Provisioning", () => {
  it("validates complete clinic onboarding payload and enables healthcare safety rules", () => {
    const parsed = onboardingSchema.safeParse({
      businessName: "CarePlus Dental Clinic",
      industry: "CLINIC_HEALTHCARE",
      description:
        "Family dental and general OPD clinic serving Sector 62, Noida with experienced doctors.",
      email: "careplus@clinic.in",
      phone: "+91 98100 12345",
      website: "https://careplus.example.in",
      address: "B-14, Sector 62, Noida, UP",
      operatingHours: [...SAMPLE_HOURS],
      services: [{ name: "Dental Checkup", durationMin: 20, priceInr: "500" }],
      appointmentDurationMin: 20,
      faqs: [
        {
          question: "Are emergency tooth pain visits accepted?",
          answer: "Yes, front desk prioritizes urgent pain visits.",
        },
      ],
      preferredLanguage: "BILINGUAL_HINDI_ENGLISH",
      timezone: "Asia/Kolkata",
    });

    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    const aiConfig = buildDefaultAIEmployeeConfig(parsed.data);
    expect(aiConfig.roleType).toBe("RECEPTIONIST");
    expect(aiConfig.language).toBe("BILINGUAL_HINDI_ENGLISH");
    expect(aiConfig.isDefault).toBe(true);
    expect(aiConfig.systemInstructions).toContain("CarePlus Dental Clinic");
    expect(aiConfig.systemInstructions).toContain("NEVER diagnose medical conditions");
    expect((aiConfig.escalationRules as { nonDiagnosisMode: boolean }).nonDiagnosisMode).toBe(
      true
    );
  });

  it("rejects onboarding with invalid website protocol or missing services", () => {
    const invalid = onboardingSchema.safeParse({
      businessName: "Apex Academy",
      industry: "COACHING_EDUCATION",
      description: "JEE and NEET foundation institute in Greater Noida.",
      email: "info@apex.in",
      phone: "+91 99999 88888",
      website: "ftp://invalid.url",
      address: "Alpha 1, Greater Noida",
      operatingHours: [...SAMPLE_HOURS],
      services: [],
      appointmentDurationMin: 30,
      faqs: [{ question: "Timings?", answer: "Morning and evening." }],
      preferredLanguage: "ENGLISH",
      timezone: "Asia/Kolkata",
    });

    expect(invalid.success).toBe(false);
  });
});
