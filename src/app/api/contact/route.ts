import { contactInquirySchema } from "@/lib/validators/auth";
import { checkRateLimit } from "@/server/auth/rate-limit";
import { getClientIp, verifySameOriginRequest } from "@/server/auth/tokens";
import { recordAuditEvent } from "@/server/audit/logger";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

export async function POST(request: Request) {
  try {
    if (!verifySameOriginRequest(request)) {
      return apiError("Invalid request origin.", 403);
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return apiError("Too many inquiries submitted. Please try again shortly.", 429);
    }

    const body = await request.json().catch(() => null);
    const parsed = contactInquirySchema.safeParse(body);
    if (!parsed.success) {
      return apiError("Please check your form details.", 400, parsed.error.flatten().fieldErrors);
    }

    await recordAuditEvent({
      action: "public.demo_inquiry_submitted",
      resourceType: "ContactInquiry",
      metadata: {
        businessName: parsed.data.businessName,
        industry: parsed.data.industry,
        city: parsed.data.city,
        // Avoid storing unnecessary sensitive notes verbatim in general logs if not needed
        hasMessage: Boolean(parsed.data.message),
      },
      ipAddress: ip,
    });

    return apiSuccess(
      {
        received: true,
        message:
          "Thank you! Your WorkPilot demo inquiry has been logged for our Noida & India onboarding team.",
      },
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
