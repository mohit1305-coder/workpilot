# WorkPilot — Phased Implementation Checklist

## Phase 1: Foundation, Architecture, Auth, Public Site & Business Onboarding (Completed)
- [x] Requirements analysis, architecture blueprint, 19-model schema design, risk register
- [x] Next.js App Router + TypeScript + Tailwind CSS + Lucide + Vitest initialization
- [x] Docker Compose (PostgreSQL 17 pgvector + Redis 7) + `.env.example` + production `Dockerfile`
- [x] Normalized Prisma multi-tenant schema (all 19 domain models + auth security models)
- [x] Plan seed (`FREE`, `STARTER`, `PRO`, `BUSINESS`) & Super Admin bootstrap support
- [x] Authentication system (register, login, logout, email verification, password reset, optional Google OAuth hook, scrypt hashing, HTTP-only DB session cookies, CSRF origin guard, rate limiting)
- [x] Server-side RBAC (`SUPER_ADMIN`, `BUSINESS_OWNER`, `MANAGER`, `EMPLOYEE`) & tenant isolation layer
- [x] Public website (Home, Features, Solutions, Pricing, About, Contact, Login, Register, Forgot Password, Privacy Policy, Terms & Conditions)
- [x] Business onboarding wizard (13 business fields + automatic default AI Employee provisioning)
- [x] Tenant dashboard foundation shell (responsive sidebar, onboarding guard, quick overview with real DB state)
- [x] Automated unit, auth, RBAC, route-guard, and tenant isolation test suite + build/lint/typecheck verification

## Phase 2: Dashboard, AI Employee Builder & Anthropic Chat Engine
- [ ] AI Employee CRUD, activation/deactivation, personality/capabilities/escalation rules editor
- [ ] Real Anthropic Claude API integration (`@anthropic-ai/sdk`) + OpenAI-compatible provider abstraction
- [ ] Streaming conversation engine (Hindi, English, Hinglish), memory retention, token usage tracking, test playground

## Phase 3: Knowledge Base (RAG) & Customer CRM
- [ ] Document upload (PDF, DOCX, TXT, FAQs, policies, pricing) with strict validation
- [ ] Text extraction, chunking, embeddings provider abstraction, semantic retrieval, source citations
- [ ] Full CRM module (contacts, lead stages, tags, notes, search/filter, CSV export, conversation viewer)

## Phase 4: Appointments, WhatsApp Business Cloud API & Human Handoff
- [ ] Appointment booking, calendar view, slot conflict prevention via PostgreSQL transactions
- [ ] Meta WhatsApp Cloud API webhooks, signature verification, idempotent processing, templates, Sandbox simulator
- [ ] Human takeover & escalation alerts

## Phase 5: Automation Workflows, Voice AI & Analytics
- [ ] Trigger -> Condition -> Action workflow builder, background queue, retries, execution logs
- [ ] Voice AI telephony/STT/TTS abstraction + Hindi/English call summary & clearly labelled Mock Call test console
- [ ] Real DB-backed Recharts analytics dashboard

## Phase 6: Razorpay Billing & Super Admin Panel
- [ ] Razorpay order/subscription flow, server-side webhook verification, usage limit enforcement
- [ ] Separate Super Admin console (`/admin`) for tenant management, suspension, plan editing, usage & audit logs

## Phase 7: Hardening, Security & Production Launch
- [ ] Full integration & security test coverage, performance profiling, deployment guide & launch checklist
