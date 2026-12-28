# WorkPilot API Documentation (Phase 1)

All endpoints enforce JSON payloads, Zod validation, same-origin checks on mutations, and server-side authentication where protected.

## Health
- `GET /api/health` — Returns service status, database connectivity (`connected` | `unavailable`), and configured integration capabilities.

## Authentication (`/api/auth/*`)
- `POST /api/auth/register` — Register a new user, generate email verification token, issue HTTP-only `workpilot_session` cookie.
- `POST /api/auth/login` — Authenticate credentials, enforce suspension checks, issue session cookie, return `nextPath` (`/onboarding` or `/dashboard`).
- `POST /api/auth/logout` — Revoke session record in PostgreSQL and clear cookie.
- `GET /api/auth/me` — Return active authenticated user, membership role, and organization summary.
- `POST /api/auth/verify-email` — Consume verification token and mark `emailVerifiedAt`.
- `POST /api/auth/forgot-password` — Generate single-use password reset token without leaking email existence.
- `POST /api/auth/reset-password` — Reset password using valid token and revoke existing sessions.
- `GET /api/auth/google` — Redirects to Google OAuth when `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` are configured; otherwise redirects safely to `/login?error=google_not_configured`.

## Onboarding & Workspace
- `GET /api/onboarding` — Check current user onboarding status (requires auth).
- `POST /api/onboarding` — Create `Organization`, `OrganizationMember` (`BUSINESS_OWNER`), `Subscription` (`FREE`), `Integration` sandbox states, and auto-provision default `AIEmployee` transactionally.
- `PATCH /api/ai-employees/:id/toggle` — Activate or pause an AI Employee (requires `ai_employee:write` permission and tenant ownership verification).

## Public Lead / Demo Inquiries
- `POST /api/contact` — Rate-limited demo request submission recorded in `AuditLog`.
