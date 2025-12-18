## AI IDE (Cursor) Prompt — Monorepo Scaffold (pnpm + Bun, run all or separately)

Copy/paste this prompt into your AI IDE to generate the repo scaffold.

### Prompt

You are an expert full-stack architect. Create a production-ready monorepo scaffold for a project named **DAITO** (domain: daito.day).

## Goal
Generate the full repo structure, configs, and minimal runnable code for:
- Next.js apps:
  - `apps/web` (marketing) → will later map to `daito.day`
  - `apps/app` (user dashboard) → `app.daito.day`
  - `apps/admin` (admin dashboard) → `admin.daito.day`
- Elysia API:
  - `services/api` → `api.daito.day`
- Shared packages:
  - `packages/shared` (TypeScript types + zod schemas + utilities)
  - `packages/sdk` (typed fetch client for calling the API; used by web/app/admin and later mobile + n8n)

## Stack decisions
- Next.js runs on **Node.js**.
- API runs on **Bun** (Elysia).
- Use **Supabase** for DB/Auth later, but DO NOT create DB tables/migrations in this scaffold.
- Use **UploadThing** later for storage; include only env placeholders.
- Automation: n8n + Upstash QStash exist later; include only placeholders and a clean “job endpoint pattern” in the API.

## Package manager + orchestration
- Use **pnpm workspaces** for the monorepo.
- Use **Turborepo** for running/building packages and caching.
- The API package (`services/api`) uses **Bun** commands.

## Repo layout (must match)
```
daito/
  apps/
    web/
    app/
    admin/
  services/
    api/
  packages/
    shared/
    sdk/
```

## Requirements
1) Root workspace setup:
   - `pnpm-workspace.yaml`
   - root `package.json` scripts:
     - `dev` (runs the common default stack: app + api)
     - `dev:all` (runs web + app + admin + api)
     - `dev:web`, `dev:app`, `dev:admin`, `dev:api`
     - `dev:app-api`, `dev:admin-api`
     - `build`, `lint`, `format`
   - Use `turbo` filters so we can run things separately without heavy load.

2) TypeScript everywhere with shared config:
   - `tsconfig.base.json` at root
   - each package extends base

3) ESLint + Prettier at root, consistent for all workspaces.

4) Minimal Next.js apps:
   - Use a **`src/` folder** structure in each Next.js app (`apps/web`, `apps/app`, `apps/admin`).
   - each boots with a simple homepage
   - `apps/app` and `apps/admin` have a basic layout + placeholder navigation
   - `apps/app` should call the API `GET /health` via `@daito/sdk` and display status.

5) API (Elysia + Bun):
   - `GET /health` returns `{ ok: true }`
   - `GET /v1/version` returns version info
   - Placeholder route groups:
     - `/v1/planner/*`
     - `/v1/conversations/*`
     - `/v1/exports/*`
     - `/v1/billing/*`
     - `/v1/affiliate/*`
     - `/jobs/*` (for QStash callbacks; include signature-verification placeholder function)
   - Use request validation via zod schemas imported from `@daito/shared`.

6) `@daito/shared`:
   - Export base types: Planner, Task, Event, Note, Message, Conversation
   - Export zod schemas for at least 2 example requests (e.g., CreateTask, SendDashboardChatMessage)

7) `@daito/sdk`:
   - Provide `createClient({ baseUrl, getToken })`
   - Methods:
     - `health()`
     - `createTask(...)` (typed via shared schemas)

8) Environment:
   - `.env.example` at root + per app/service as needed
   - Placeholders:
     - `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (never used in frontend)
     - `RESEND_API_KEY`
     - `XENDIT_API_KEY`, `XENDIT_WEBHOOK_SECRET`
     - `UPLOADTHING_SECRET`, `UPLOADTHING_APP_ID`
     - `UPSTASH_QSTASH_TOKEN`, `QSTASH_CURRENT_SIGNING_KEY`

9) Documentation:
   - Root `README.md` explaining:
     - what each app/service is
     - how to run default dev (`pnpm dev`)
     - how to run everything (`pnpm dev:all`)
     - how to run only what you need (app+api, admin+api, api only)
     - how subdomains map
     - where QStash/n8n fit (high level)

## Output format
- Create or modify actual files.
- Ensure everything runs with:
  - `pnpm install`
  - `pnpm dev` (starts app + api)
  - `pnpm dev:all` (starts web + app + admin + api)
- Keep code minimal but clean and consistent.

Start by generating the repo tree and then writing the necessary files.

