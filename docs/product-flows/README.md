# Consulta Facil — Product & UX Documentation

Issue: #265 | Generated: 2026-12-07

## Index

| File | Description |
|------|-------------|
| [application-map.md](application-map.md) | Full route map with role-based protection, Mermaid flowchart |
| [modules.md](modules.md) | All modules: route, objective, roles, APIs, implementation status |
| [user-roles.md](user-roles.md) | Role definitions, permissions, and access hierarchy |
| [permissions-matrix.md](permissions-matrix.md) | Feature × Role matrix |
| [ux-audit.md](ux-audit.md) | UX/product findings: CRITICAL / HIGH / MEDIUM / LOW |
| [improvement-backlog.md](improvement-backlog.md) | Prioritized backlog from audit: P0–P3 |

### Flow Files

| File | Module |
|------|--------|
| [flows/auth.md](flows/auth.md) | Login, register, magic link, forgot password, complete profile |
| [flows/appointments.md](flows/appointments.md) | Schedule, view, cancel, complete, medical record |
| [flows/professionals.md](flows/professionals.md) | Browse, profile, nearby search |
| [flows/clinics.md](flows/clinics.md) | Browse, clinic detail, check-in, queue |
| [flows/dashboard.md](flows/dashboard.md) | Patient, professional, and admin dashboards |
| [flows/billing.md](flows/billing.md) | Plans, subscriptions, payments, wallet, invoices |
| [flows/settings.md](flows/settings.md) | Profile, services, working hours, referrals, coupons |
| [flows/admin.md](flows/admin.md) | Requests, analytics, billing administration |

## Tech Stack Summary

- **Frontend**: Next.js 14, TypeScript strict, App Router, TanStack Query, Zustand, react-hook-form + Zod
- **API client**: Orval-generated from OpenAPI spec (`src/lib/api/generated/`)
- **Auth**: JWT stored in localStorage, Zustand stores (`useAuthStore`, `useUserStore`)
- **Middleware**: No Next.js middleware file found — route protection is performed client-side via `useEffect` redirects in view components
- **Roles**: `PATIENT`, `PROFESSIONAL`, `ADMIN`, `RECEPTIONIST`
- **Permissions**: ABAC via `PERMISSIONS` constant in `src/lib/constants/permissions.ts`
