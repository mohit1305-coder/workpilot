import { getCurrentSession } from "@/server/auth/session";
import { apiSuccess, handleApiError } from "@/server/http";

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return apiSuccess({ authenticated: false, user: null, organization: null });
    }

    return apiSuccess({
      authenticated: true,
      user: session.user,
      organization: session.organization
        ? {
            id: session.organization.id,
            name: session.organization.name,
            slug: session.organization.slug,
            industry: session.organization.industry,
            preferredLanguage: session.organization.preferredLanguage,
            onboardingCompletedAt: session.organization.onboardingCompletedAt,
          }
        : null,
      membershipRole: session.membership?.role ?? null,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
