import { onboardingSchema } from "@/lib/validators/onboarding";
import { requireAuth } from "@/server/auth/session";
import { getClientIp, verifySameOriginRequest } from "@/server/auth/tokens";
import { completeBusinessOnboarding } from "@/server/onboarding/service";
import { apiError, apiSuccess, handleApiError } from "@/server/http";

export async function GET() {
  try {
    const session = await requireAuth();
    return apiSuccess({
      onboardingCompleted: Boolean(session.organization?.onboardingCompletedAt),
      organization: session.organization,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    if (!verifySameOriginRequest(request)) {
      return apiError("Invalid request origin.", 403);
    }

    const session = await requireAuth();
    const body = await request.json().catch(() => null);
    const parsed = onboardingSchema.safeParse(body);

    if (!parsed.success) {
      return apiError(
        "Please complete all required onboarding fields.",
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    try {
      const result = await completeBusinessOnboarding({
        userId: session.user.id,
        sessionId: session.sessionId,
        input: parsed.data,
        ipAddress: getClientIp(request),
      });

      return apiSuccess(
        {
          organization: result.organization,
          defaultEmployee: result.defaultEmployee,
          nextPath: "/dashboard",
        },
        201
      );
    } catch (err) {
      if (err instanceof Error && err.message === "ONBOARDING_ALREADY_COMPLETED") {
        return apiError("Business onboarding has already been completed.", 409);
      }
      throw err;
    }
  } catch (error) {
    return handleApiError(error);
  }
}
