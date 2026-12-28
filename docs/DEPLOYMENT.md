# WorkPilot Deployment Guide

## Recommended Production Stack
- **Frontend & API**: Vercel (Next.js App Router)
- **PostgreSQL**: Neon PostgreSQL or Supabase PostgreSQL (`pgvector` recommended for Phase 3+)
- **Redis**: Upstash Redis (for Phase 4/5 distributed rate limiting & queues)

## Environment Variables Checklist
Set these securely in Vercel / Docker environment configuration:
1. `DATABASE_URL` — Managed PostgreSQL connection string (`?sslmode=require`)
2. `AUTH_SECRET` — Strong 32+ character cryptographic random secret
3. `NEXT_PUBLIC_APP_URL` — Canonical HTTPS origin (e.g., `https://app.workpilot.in`)
4. Optional integrations when ready:
   - `ANTHROPIC_API_KEY` (Phase 2 AI Chat)
   - `WHATSAPP_*` (Phase 4 WhatsApp Cloud API)
   - `RAZORPAY_*` (Phase 6 Billing)
   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (Optional Google Login)
   - `SMTP_*` (Transactional Email)

## Container Deployment (Docker)
```bash
docker build -t workpilot:latest .
docker run -p 3000:3000 --env-file .env workpilot:latest
```
Run `npx prisma migrate deploy` and `npm run db:seed` against your production database before directing traffic.
