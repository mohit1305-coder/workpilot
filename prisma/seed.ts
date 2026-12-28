import { PrismaClient } from "@prisma/client";
import { PLAN_CATALOG } from "../src/lib/plans";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding WorkPilot plans...");

  for (const plan of PLAN_CATALOG) {
    await prisma.plan.upsert({
      where: { code: plan.code },
      update: {
        name: plan.name,
        description: plan.description,
        priceInrPaise: plan.priceInrPaise,
        priceUsdCents: plan.priceUsdCents,
        maxAiEmployees: plan.maxAiEmployees,
        maxMonthlyConversations: plan.maxMonthlyConversations,
        maxKnowledgeDocs: plan.maxKnowledgeDocs,
        features: plan.features,
        isActive: true,
      },
      create: {
        code: plan.code,
        name: plan.name,
        description: plan.description,
        priceInrPaise: plan.priceInrPaise,
        priceUsdCents: plan.priceUsdCents,
        maxAiEmployees: plan.maxAiEmployees,
        maxMonthlyConversations: plan.maxMonthlyConversations,
        maxKnowledgeDocs: plan.maxKnowledgeDocs,
        features: plan.features,
        isActive: true,
      },
    });
  }

  console.log(`Seeded ${PLAN_CATALOG.length} subscription plans.`);
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
