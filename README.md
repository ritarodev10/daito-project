# DAITO Monorepo

Project **DAITO** (daito.day).

## Structure

```
daito/
  apps/
    web/    (Next.js - Marketing - daito.day)
    app/    (Next.js - User Dashboard - app.daito.day)
    admin/  (Next.js - Admin Dashboard - admin.daito.day)
  services/
    api/    (Elysia + Bun - api.daito.day)
  packages/
    shared/ (Types + Zod Schemas + Utils)
    sdk/    (Typed fetch client)
```

## Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Run Development:**
   - Run default stack (App + API):
     ```bash
     pnpm dev
     ```
   - Run everything (Web + App + Admin + API):
     ```bash
     pnpm dev:all
     ```
   - Run specific parts:
     ```bash
     pnpm dev:api   # API only
     pnpm dev:web   # Web only
     pnpm dev:app   # App only
     pnpm dev:admin # Admin only
     ```

## Ports

- `apps/web`: 3000
- `services/api`: 3001
- `apps/app`: 3002
- `apps/admin`: 3003

## Deployment

- **Next.js Apps**: Deploy to Vercel or similar (Node.js runtime).
- **API**: Deploy to a VPS or platform supporting Bun.

## Subdomains

- `daito.day` → `apps/web`
- `app.daito.day` → `apps/app`
- `admin.daito.day` → `apps/admin`
- `api.daito.day` → `services/api`
