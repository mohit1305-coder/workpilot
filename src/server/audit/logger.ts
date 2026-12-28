import { prisma } from "@/server/db/prisma";
import type { Prisma } from "@prisma/client";

const SENSITIVE_KEY_PATTERN =
  /(password|secret|token|authorization|cookie|api[-_]?key|otp|credential)/i;

export function redactSensitiveData(value: unknown, depth = 0): unknown {
  if (depth > 5 || value === null || value === undefined) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => redactSensitiveData(item, depth + 1));
  }

  if (typeof value === "object") {
    const output: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        output[key] = "[REDACTED]";
      } else {
        output[key] = redactSensitiveData(entry, depth + 1);
      }
    }
    return output;
  }

  return value;
}

export interface AuditEventInput {
  organizationId?: string | null;
  actorUserId?: string | null;
  action: string;
  resourceType: string;
  resourceId?: string | null;
  metadata?: Record<string, unknown>;
  ipAddress?: string | null;
}

export async function recordAuditEvent(event: AuditEventInput): Promise<void> {
  try {
    const redactedMetadata = event.metadata
      ? (redactSensitiveData(event.metadata) as Prisma.InputJsonValue)
      : undefined;

    await prisma.auditLog.create({
      data: {
        organizationId: event.organizationId ?? null,
        actorUserId: event.actorUserId ?? null,
        action: event.action,
        resourceType: event.resourceType,
        resourceId: event.resourceId ?? null,
        metadata: redactedMetadata,
        ipAddress: event.ipAddress ?? null,
      },
    });
  } catch (error) {
    console.error("Failed to write audit log:", error);
  }
}
