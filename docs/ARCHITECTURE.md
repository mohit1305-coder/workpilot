# WorkPilot — System Architecture & Phased Plan

> **Tagline:** Your AI Employees. Working 24/7.
> **Target Market:** India first (launch wedge: Clinics & Coaching Centres in Noida / Greater Noida), global expansion ready.
> **Languages:** English, Hindi, and bilingual code-mixed support (Hinglish).

See the complete multi-tenant architecture, 19-model normalized database schema, modular project layout, external API matrix, and risk register below.

## 1. Architecture Overview

WorkPilot uses a modular Next.js App Router + TypeScript architecture backed by PostgreSQL + Prisma ORM:
- **Public Layer (`src/app/(public)`)**: SSR marketing pages, pricing, solutions, contact, legal pages, and auth views.
- **Tenant Layer (`src/app/(dashboard)`)**: Onboarding wizard, AI Employee workspace, and operational modules (Phases 2–6).
- **Platform Admin Layer (`src/app/(admin)`)**: Super Admin console strictly gated by `User.platformRole === 'SUPER_ADMIN'`.
- **Server Domain Services (`src/server/*`)**:
  - `auth/`: Scrypt password hashing, DB-backed HTTP-only sessions, email verification & password reset tokens, optional Google OAuth, CSRF origin enforcement, and RBAC guards.
  - `db/`: Prisma client singleton and `tenantScope(organizationId)` helpers ensuring every tenant query is strictly isolated.
  - `onboarding/`: Transactional organization provisioning + automatic default AI Employee creation + Free subscription assignment.
  - `audit/`: Structured `AuditLog` writer with sensitive field redaction.
  - `ai/`, `rag/`, `whatsapp/`, `voice/`, `automation/`, `billing/`: Clean provider abstractions built across Phases 2–6.

## 2. Database Models (Section 18 Complete Coverage)
1. `User`
2. `Organization`
3. `OrganizationMember`
4. `Plan`
5. `Subscription`
6. `AIEmployee`
7. `Customer`
8. `Lead`
9. `Conversation`
10. `Message`
11. `KnowledgeDocument`
12. `DocumentChunk`
13. `Appointment`
14. `Integration`
15. `AutomationWorkflow`
16. `WorkflowExecution`
17. `UsageRecord`
18. `Payment`
19. `AuditLog`
Plus auth security models: `Session`, `VerificationToken`.

## 3. Execution Phases
- **Phase 1 (Current):** Project initialization, architecture, full Prisma schema, authentication & RBAC, all 11 public pages, business onboarding & default AI employee setup, docs & tests.
- **Phase 2:** Dashboard workspace, AI Employee Builder CRUD, streaming Anthropic Claude AI Chat Engine, conversation history.
- **Phase 3:** Knowledge Base document ingestion (PDF/DOCX/TXT), RAG embeddings & semantic retrieval, CRM & lead pipeline.
- **Phase 4:** Transactional appointment booking & calendar, WhatsApp Business Cloud API + Sandbox Mode, human handoff.
- **Phase 5:** Automation workflow builder & retry queue, Voice AI architecture & Mock Call tester, Recharts analytics dashboard.
- **Phase 6:** Razorpay subscription billing & webhook verification, usage limit enforcement, Super Admin panel.
- **Phase 7:** Full security/load testing, performance hardening, Docker & Vercel deployment readiness.
