import { NextResponse } from "next/server";
import { prisma } from "@/server/db/prisma";
import { getIntegrationCapabilities } from "@/lib/env";

export async function GET() {
  let databaseStatus: "connected" | "unavailable" = "unavailable";

  try {
    await prisma.$queryRaw`SELECT 1`;
    databaseStatus = "connected";
  } catch {
    databaseStatus = "unavailable";
  }

  return NextResponse.json({
    ok: true,
    service: "workpilot",
    timestamp: new Date().toISOString(),
    database: databaseStatus,
    integrations: getIntegrationCapabilities(),
  });
}
