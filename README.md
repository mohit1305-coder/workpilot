# WorkPilot — Multi-Tenant AI Employee SaaS Platform

> **Your AI Employees. Working 24/7.**
> Automate customer conversations, capture leads, book appointments, and grow your business with intelligent AI employees in Hindi and English.

## Current Build Status: Phase 1 Complete Foundation

WorkPilot is architected as a modular, production-oriented Next.js + TypeScript + PostgreSQL + Prisma SaaS platform targeting Indian SMBs first (launch focus: clinics and coaching centres in Noida & Greater Noida) with global multi-timezone readiness.

### Implemented in Phase 1
- **Multi-Tenant Database Schema (`prisma/schema.prisma`)**: All 19 normalized domain models (`User`, `Organization`, `OrganizationMember`, `Plan`, `Subscription`, `AIEmployee`, `Customer`, `Lead`, `Conversation`, `Message`, `KnowledgeDocument`, `DocumentChunk`, `Appointment`, `Integration`, `AutomationWorkflow`, `WorkflowExecution`, `UsageRecord`, `Payment`, `AuditLog`) plus `Session` and `VerificationToken`.
- **Authentication & RBAC (`src/server/auth/*`)**: Scrypt salted password hashing, HTTP-only DB session cookies, email verification, password reset flow, optional Google OAuth entry point, rate limiting, CSRF same-origin enforcement, and role permissions (`SUPER_ADMIN`, `BUSINESS_OWNER`, `MANAGER`, `EMPLOYEE`).
- **Tenant Isolation & Audit Trail (`src/server/db/tenant.ts`, `src/server/audit/logger.ts`)**: Server-enforced `organizationId` scoping and automatic redaction of credentials/tokens in audit logs.
- **Public Marketing Website (`src/app/(public)/*`)**: Home, Features, Solutions, Pricing, About Us, Contact / Book Demo, Login, Register, Forgot/Reset Password, Email Verification, Privacy Policy, and Terms & Conditions.
- **Business Onboarding & Default AI Employee (`src/app/onboarding/*`, `src/server/onboarding/service.ts`)**: Collects all 13 business profile fields and automatically provisions an industry-tailored default AI Employee with strict safety rules (including non-diagnosis enforcement for clinics).
- **Dashboard Foundation Shell (`src/app/dashboard/*`)**: Real database counts, default AI Employee activation toggle, business profile summary, and transparent integration status.

## Quick Local Setup

### 1. Prerequisites
- Node.js 20+ (tested on Node 26)
- Docker Desktop (recommended for PostgreSQL + Redis) or managed PostgreSQL (e.g., Neon)

### 2. Configure Environment
```powershell
Copy-Item .env.example .env
```
Update `AUTH_SECRET` (at least 32 random characters) and `DATABASE_URL` in `.env`.

### 3. Start PostgreSQL & Redis (Docker)
```powershell
docker compose up -d
```

### 4. Initialize Database & Seed Plans
```powershell
npm install
npx prisma generate
npx prisma db push
npm run db:seed
```

### 5. Run Development Server & Tests
```powershell
npm run dev
npm run test
npm run typecheck
npm run lint
```

Open [http://localhost:3000](http://localhost:3000).

## Documentation
- [Architecture & Phased Plan](docs/ARCHITECTURE.md)
- [Implementation Checklist](docs/IMPLEMENTATION_CHECKLIST.md)
- [API Reference](docs/API.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
