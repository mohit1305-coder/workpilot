import type { Prisma } from "@prisma/client";
import { prisma } from "@/server/db/prisma";
import { getIndustryProfile } from "@/lib/industries";
import { PLAN_CATALOG } from "@/lib/plans";
import { slugify } from "@/lib/utils";
import type { OnboardingInput } from "@/lib/validators/onboarding";

export function buildDefaultAIEmployeeConfig(input: OnboardingInput) {
  const profile = getIndustryProfile(input.industry);
  const serviceList = input.services
    .map((s) => `- ${s.name} (${s.durationMin} mins${s.priceInr ? `, ₹${s.priceInr}` : ""})`)
    .join("\n");

  const faqSummary = input.faqs
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n\n");

  const guardrailText = profile.safetyGuardrails.map((g) => `- ${g}`).join("\n");

  const systemInstructions = [
    `You are ${profile.defaultEmployeeName} working for ${input.businessName}.`,
    `Business Description: ${input.description}`,
    `Preferred Language Mode: ${input.preferredLanguage}. Respond naturally in the customer's language (English, Hindi, or Hinglish).`,
    `Appointment Slot Duration: ${input.appointmentDurationMin} minutes (${input.timezone}).`,
    `Authorized Services:\n${serviceList}`,
    `Verified FAQs:\n${faqSummary}`,
    `Strict Guardrails:\n${guardrailText}`,
    `- Never invent pricing, timings, or policies not present in the verified business knowledge base.`,
    `- If uncertain or if a customer requests human assistance, escalate clearly to ${input.businessName} staff.`,
  ].join("\n\n");

  return {
    name: profile.defaultEmployeeName.split("—")[0].trim(),
    roleType: profile.defaultRole,
    personality: profile.defaultPersonality,
    jobDescription: profile.headline,
    systemInstructions,
    language: input.preferredLanguage,
    tone: profile.defaultTone,
    workingHours: input.operatingHours as unknown as Prisma.InputJsonValue,
    capabilities: [
      "answer_business_faqs",
      "capture_qualify_leads",
      "book_appointments",
      "escalate_to_human",
    ] as Prisma.InputJsonValue,
    escalationRules: {
      escalateOnUnknown: true,
      escalateOnUrgentRequest: true,
      nonDiagnosisMode: input.industry === "CLINIC_HEALTHCARE",
      guardrails: profile.safetyGuardrails,
    } as Prisma.InputJsonValue,
    isActive: true,
    isDefault: true,
  };
}

async function ensureFreePlanExists(tx: Prisma.TransactionClient) {
  const existing = await tx.plan.findUnique({ where: { code: "FREE" } });
  if (existing) return existing;

  const freeDef = PLAN_CATALOG.find((p) => p.code === "FREE")!;
  return tx.plan.create({
    data: {
      code: freeDef.code,
      name: freeDef.name,
      description: freeDef.description,
      priceInrPaise: freeDef.priceInrPaise,
      priceUsdCents: freeDef.priceUsdCents,
      maxAiEmployees: freeDef.maxAiEmployees,
      maxMonthlyConversations: freeDef.maxMonthlyConversations,
      maxKnowledgeDocs: freeDef.maxKnowledgeDocs,
      features: freeDef.features,
      isActive: true,
    },
  });
}

async function generateUniqueSlug(
  tx: Prisma.TransactionClient,
  businessName: string
): Promise<string> {
  const base = slugify(businessName);
  const existing = await tx.organization.findUnique({ where: { slug: base } });
  if (!existing) return base;

  for (let i = 2; i <= 50; i += 1) {
    const candidate = `${base}-${i}`;
    const found = await tx.organization.findUnique({ where: { slug: candidate } });
    if (!found) return candidate;
  }

  return `${base}-${Date.now().toString(36)}`;
}

export async function completeBusinessOnboarding(params: {
  userId: string;
  sessionId?: string;
  input: OnboardingInput;
  ipAddress?: string | null;
}) {
  const { userId, sessionId, input, ipAddress } = params;

  return prisma.$transaction(async (tx) => {
    const existingMembership = await tx.organizationMember.findFirst({
      where: { userId },
      include: { organization: true },
    });

    if (existingMembership?.organization.onboardingCompletedAt) {
      throw new Error("ONBOARDING_ALREADY_COMPLETED");
    }

    const freePlan = await ensureFreePlanExists(tx);
    const slug = await generateUniqueSlug(tx, input.businessName);
    const now = new Date();
    const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const organization = await tx.organization.create({
      data: {
        name: input.businessName,
        slug,
        industry: input.industry,
        description: input.description,
        email: input.email,
        phone: input.phone,
        website: input.website || null,
        address: input.address,
        operatingHours: input.operatingHours as unknown as Prisma.InputJsonValue,
        services: input.services as unknown as Prisma.InputJsonValue,
        faqs: input.faqs as unknown as Prisma.InputJsonValue,
        appointmentDurationMin: input.appointmentDurationMin,
        preferredLanguage: input.preferredLanguage,
        timezone: input.timezone,
        onboardingCompletedAt: now,
      },
    });

    await tx.organizationMember.create({
      data: {
        organizationId: organization.id,
        userId,
        role: "BUSINESS_OWNER",
      },
    });

    await tx.subscription.create({
      data: {
        organizationId: organization.id,
        planId: freePlan.id,
        status: "ACTIVE",
        provider: "NONE",
        currentPeriodStart: now,
        currentPeriodEnd: periodEnd,
      },
    });

    const aiConfig = buildDefaultAIEmployeeConfig(input);
    const defaultEmployee = await tx.aIEmployee.create({
      data: {
        organizationId: organization.id,
        ...aiConfig,
      },
    });

    await tx.integration.createMany({
      data: [
        {
          organizationId: organization.id,
          type: "WHATSAPP",
          status: "SANDBOX",
          displayLabel: "WhatsApp Business Cloud API (Sandbox Mode)",
          config: { mode: "sandbox" },
        },
        {
          organizationId: organization.id,
          type: "VOICE",
          status: "SANDBOX",
          displayLabel: "Voice AI Telephony (Mock Test Mode)",
          config: { mode: "mock" },
        },
        {
          organizationId: organization.id,
          type: "RAZORPAY",
          status: "DISCONNECTED",
          displayLabel: "Razorpay Billing",
          config: { mode: "test" },
        },
      ],
    });

    if (sessionId) {
      await tx.session.update({
        where: { id: sessionId },
        data: { organizationId: organization.id },
      });
    }

    await tx.auditLog.create({
      data: {
        organizationId: organization.id,
        actorUserId: userId,
        action: "organization.onboarded",
        resourceType: "Organization",
        resourceId: organization.id,
        metadata: {
          industry: input.industry,
          preferredLanguage: input.preferredLanguage,
          defaultEmployeeId: defaultEmployee.id,
        },
        ipAddress: ipAddress ?? null,
      },
    });

    return { organization, defaultEmployee };
  });
}
