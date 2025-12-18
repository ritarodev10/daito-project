# DAITO (daito.day) — System Blueprint (VPS + Supabase + n8n + QStash)

## What DAITO is
A **planner OS** with:
- Multiple planners (Personal / Work / etc.)
- Calendar + tasks + notes
- Printable exports (PDF/PNG) as a feature
- WhatsApp 2-way automation (via provider + n8n)
- In-dashboard assistant chat (separate from WhatsApp)
- Admin CMS builder for templates
- Premium access + affiliate tiers + wallet automation

---

## Subdomains
- **daito.day** → Marketing site
- **app.daito.day** → User dashboard
  - Planner UI
  - Dashboard Chat (interactive)
  - WhatsApp Viewer (read-only)
- **admin.daito.day** → Admin dashboard
  - Template CMS builder
  - Users, entitlements
  - Affiliate + wallet ops
- **api.daito.day** → Central API (Elysia)
- **n8n.daito.day** (optional) → n8n UI (protected)

---

## Stack (Final)

### Frontend
- **Next.js (App Router)**
  - apps/web (marketing)
  - apps/app (user)
  - apps/admin (admin)

### Backend
- **Elysia API** (standalone service) → `api.daito.day`

### Database & Auth
- **Supabase Postgres** (DB)
- **Supabase Auth** (JWT)

### Files
- **UploadThing** (template assets, export outputs, uploads)

### Payments
- **Xendit** (webhooks → API updates entitlements)

### Automation
- **WhatsApp provider** → **n8n** (webhooks + orchestration)
- **Upstash QStash** (HTTP jobs: delay/cron/retries → calls API job endpoints)

### Email
- **Resend** (transactional email)
- Custom mailbox for human email addresses (support@, hello@)

### Observability
- **Sentry** (errors)
- **Pino** (structured logs)
- **UptimeRobot** (uptime monitoring)

---

## Monorepo (Recommended)
One repo: `daito`
- `/apps/web` → daito.day
- `/apps/app` → app.daito.day
- `/apps/admin` → admin.daito.day
- `/services/api` → api.daito.day
- `/packages/shared` → shared types/schemas/utils
- `/packages/sdk` → typed API client (used by app/admin/mobile/n8n)

---

## Core System Rule
**All business truth lives in the central API + DB.**
- Web apps, mobile app, and n8n all call **api.daito.day**.
- No duplicated business logic inside each Next.js app.

---

## Conversation Model
- WhatsApp is a **provider channel** handled by n8n.
- In dashboard, WhatsApp is **read-only** (viewer tab).
- Dashboard chat is a **separate conversation thread** (interactive) and **never sends to WhatsApp**.
- Grouping is **per contact** (one group for each WhatsApp contact).

---

## Main Flows

### 1) Planner updates (App)
1. User logs in on `app.daito.day` (Supabase Auth)
2. App calls `api.daito.day` with JWT
3. API reads/writes planner data in Supabase

### 2) WhatsApp 2-way (Provider → n8n → API)
1. WhatsApp provider sends webhook to n8n
2. n8n fetches context from API and runs AI logic
3. n8n calls API actions (create/move/complete tasks/events)
4. n8n replies back to provider
5. Messages are logged (via API or service credentials)

### 3) Dashboard chat (Separate)
1. User sends message in dashboard chat
2. App calls API (or API delegates to n8n AI)
3. API returns assistant reply and optional proposed actions

### 4) Exports (QStash background jobs)
1. User requests export in app
2. API creates export job record
3. API publishes a QStash job → calls `POST /jobs/render-export`
4. API job endpoint renders file → uploads to UploadThing → updates status
5. App shows “ready” file; optional email/WhatsApp notification

### 5) Scheduled reminders / daily summaries (QStash)
1. API schedules jobs via QStash (cron/delay)
2. QStash calls `POST /jobs/send-reminder`
3. API triggers n8n webhook to send WhatsApp message (and/or Resend email)

### 6) Payments & entitlements (Xendit)
1. User pays via Xendit
2. Xendit webhook → API verifies and updates:
   - order status
   - entitlements/premium
   - affiliate attribution and ledger

### 7) Affiliate + wallet automation (Jobs)
1. API records commission entries on successful purchase
2. Payout request → API schedules QStash job `POST /jobs/process-payout`
3. API performs checks and executes payout flow, logs result

---

## Job Endpoints (QStash → API)
Typical internal job routes on `api.daito.day`:
- `POST /jobs/render-export`
- `POST /jobs/send-reminder`
- `POST /jobs/process-payout`
- `POST /jobs/reconcile-affiliate` (optional)
- `POST /jobs/cleanup` (optional)

Job endpoints are server-to-server and must verify QStash signature.

---

## Deployment (Not decided yet)
This blueprint assumes you’ll deploy on a VPS or similar, but the system layout stays the same even if you move to managed platforms later.

At minimum you need:
- Host for Next.js apps (web/app/admin)
- Host for API (Elysia)
- Optional host for n8n
- Managed services: Supabase, UploadThing, Upstash QStash, Resend, Xendit
