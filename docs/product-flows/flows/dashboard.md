# Dashboard Flow

The dashboard is role-aware: the same URL renders different content and different navigation based on the user's role. There is no single `DashboardView` component; each section is its own view.

## Navigation Structure by Role

```mermaid
flowchart TD
    Auth[Authenticated user] --> SidebarRole{Role detected\nfrom useUserStore}

    SidebarRole -->|PATIENT| PatientSidebar[Patient nav\nMinhas Consultas, Agendar, Solicitações, Exames, Dependentes, Mensagens]
    SidebarRole -->|PROFESSIONAL| ProfSidebar[Professional nav\nConsultas, Pacientes, Procedimentos, Clínica, Financeiro]
    SidebarRole -->|ADMIN| AdminSidebar[Admin nav\nAdministração, Procedimentos, Conta]
    SidebarRole -->|RECEPTIONIST| ReceptionSidebar[Receptionist nav\nPainel de Recepção, Consultas, Pacientes]

    PatientSidebar --> |default.nav + patient.nav| PatientRoutes[/dashboard/appointments\n/dashboard/appointments/create\n/dashboard/procedure-requests\n/dashboard/exams\n/dashboard/dependents\n/dashboard/messages]

    ProfSidebar --> |default.nav + professional.nav + professional-financial.nav| ProfRoutes[/dashboard/appointments\n/dashboard/patients\n/dashboard/financial\n/dashboard/analytics\n/dashboard/payments\n/dashboard/procedure-requests\n/dashboard/exams\n/dashboard/my-clinic\n/dashboard/schedule]

    AdminSidebar --> |default.nav + admin.nav| AdminRoutes[/dashboard/appointments\n/dashboard/patients\n/dashboard/payments\n/admin\n/admin/requests\n/admin/analytics\n/admin/billing/*]
```

## Patient Dashboard

Main views available to `PATIENT` role:

| View | Route | Key Data | Status |
|------|-------|----------|--------|
| Appointment list | `/dashboard/appointments` | Own appointments (paginated) | ✅ |
| Create appointment | `/dashboard/appointments/create` | Form with professional/service/slot selection | ✅ |
| Appointment detail | `/dashboard/appointments/[id]` | Full info, anamnesis, notes | ✅ |
| Procedure requests | `/dashboard/procedure-requests` | Requests from professional | ✅ |
| Exams | `/dashboard/exams` | Exam requests with status tabs | ✅ |
| Dependents | `/dashboard/dependents` | CRUD for dependents | ✅ |
| Messages | `/dashboard/messages` | Conversation list + chat | ✅ |

## Professional Dashboard

Main views available to `PROFESSIONAL` role:

| View | Route | Key Data | Status |
|------|-------|----------|--------|
| Appointment list | `/dashboard/appointments` | Own appointments via professional profile ID | ✅ |
| Create appointment | `/dashboard/appointments/create` | Same form, pre-sets own professional | ✅ |
| Patient list | `/dashboard/patients` | Patients with appointments scheduled | ✅ |
| Patient detail | `/dashboard/patients/[id]` | Patient profile + history | ✅ |
| Financial | `/dashboard/financial` | Revenue derived from appointments list | ⚠️ |
| Analytics | `/dashboard/analytics` | Period-based KPIs and charts | ✅ |
| Payments | `/dashboard/payments` | Payment transactions | 🔍 |
| Messages | `/dashboard/messages` | Same messaging inbox | ✅ |
| Procedure requests | `/dashboard/procedure-requests` | Requests to manage for patients | ✅ |
| Exams | `/dashboard/exams` | Exam requests issued to patients | ✅ |

## Admin Dashboard

Admin has two main areas: the shared `/dashboard/*` routes (with all-data views) and the dedicated `/admin/*` section.

| View | Route | Key Data | Status |
|------|-------|----------|--------|
| All appointments | `/dashboard/appointments` | All platform appointments | ✅ |
| All patients | `/dashboard/patients` | All patients, search | ✅ |
| All payments | `/dashboard/payments` | All payment transactions | 🔍 |
| Admin overview | `/admin` | Pending applications + appointments | ✅ |
| Requests | `/admin/requests` | Pending professional applications | ✅ |
| Usage metrics | `/admin/usage` | Platform KPI stats | ✅ |
| Analytics hub | `/admin/analytics` | Links to all analytics sub-sections | ✅ |
| Full billing admin | `/admin/billing/*` | Plans, subscriptions, fees, wallets, invoices | ✅ |

## Route Protection Note

There is no server-side route guard. All `ADMIN`-only routes (`/admin/*`) use `useEffect` checks:

```typescript
// Pattern used in AdminView, AdminUsageView, AdminRequestsView, AdminPaymentsView:
useEffect(() => {
  if (!isAuthenticated || !can("admin:access")) router.push("/auth");
}, [isAuthenticated, can, router]);
```

This means a non-admin user will briefly see the page content before being redirected.

## Missing Routes

The following navigation entries exist in nav registrations but have no corresponding page file:

| Nav Entry | URL | Status |
|-----------|-----|--------|
| Professionals list | `/professionals` | No `src/app/professionals/page.tsx` found |
| Receptionist panel | `/dashboard/reception` | No page found |
| Dashboard (home) | `/dashboard` | No `src/app/(protected)/dashboard/page.tsx` or `src/app/dashboard/page.tsx` found |
| Services | `/dashboard/services` | No page found under protected dashboard |
| My Clinic | `/dashboard/my-clinic` | No page found (exists under `/settings/my-clinic`) |
| Schedule | `/dashboard/schedule` | No page found (exists under `/settings/schedule`) but nav links to `/dashboard/schedule` |
