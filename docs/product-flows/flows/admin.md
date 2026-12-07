# Admin Flow

## Admin Entry Points

There are two entry points for administrative work:

1. **`/admin`** — the original admin overview (uses `AdminView`, which checks permissions client-side)
2. **`/admin/requests`, `/admin/usage`, `/admin/analytics/*`, `/admin/billing/*`** — dedicated admin sub-sections

All admin routes use client-side permission checks (`useEffect` + `can("admin:access")`). There is no server-side middleware.

## Admin Overview

```mermaid
flowchart TD
    AdminHome[/admin\nAdminView] --> AuthCheck{isAuthenticated AND admin:access?}
    AuthCheck -->|No| Redirect[router.push /auth]
    AuthCheck -->|Yes| LoadContent

    LoadContent --> PendingApps[PendingApplications component\nGET /professionals?status=PENDING]
    LoadContent --> AdminAppointments[AppointmentsDashboard\nuseProfessionalAppointments with admin's userId]

    PendingApps --> ApproveReject[Approve / Reject buttons per application]
    ApproveReject --> |Approve| PatchProfessional[PATCH /professionals/:id/approve]
    ApproveReject --> |Reject| DeleteProfessional[DELETE /professionals/:id or PATCH /status=REJECTED]
```

## Professional Applications

```mermaid
flowchart TD
    RequestsPage[/admin/requests\nAdminRequestsView] --> PermCheck{admin:access?}
    PermCheck -->|No| RedirectDash[router.push /dashboard]
    PermCheck -->|Yes| LoadApps[usePendingApplications\nGET /professionals?status=PENDING&page=0&size=100]
    LoadApps --> AppList[List of PendingApplicationCard]
    AppList --> EmptyState[No pending applications message]
    AppList --> ApplicationCards[Cards with professional info + action buttons]
    ApplicationCards --> ApproveAction[Approve → updates professional status + sets user role to PROFESSIONAL]
    ApplicationCards --> RejectAction[Reject → marks application rejected]
```

## Usage Metrics

```mermaid
flowchart TD
    UsagePage[/admin/usage\nAdminUsageView] --> PermCheck{admin:access?}
    PermCheck -->|No| Redirect[router.push /dashboard]
    PermCheck -->|Yes| UsageContent[UsageStatsContent\nGET /admin/stats]
    UsageContent --> StatCards[Grid of KPI stat cards\ntotal users, professionals, appointments, revenue, etc.]
```

## Analytics

```mermaid
flowchart TD
    AnalyticsHub[/admin/analytics] --> HubCards[Navigation cards to sub-sections]

    HubCards --> FinancialA[/admin/analytics/financial\nRevenue line chart, status bar chart, payment type donut]
    HubCards --> UsersA[/admin/analytics/users\nUser growth, role distribution]
    HubCards --> AppointmentsA[/admin/analytics/appointments\nVolume, status breakdown, modality]
    HubCards --> ReferralsA[/admin/analytics/referrals\nReferral program performance]
    HubCards --> SubscriptionsA[/admin/analytics/subscriptions\nPlan distribution, MRR]

    FinancialA --> FinancialData[useFinancialAnalytics\nGET /admin/analytics/financial]
```

## Billing Administration

```mermaid
flowchart TD
    BillingAdmin[/admin/billing/*] --> PlansSection[Plans\nCRUD on subscription plan catalog]
    BillingAdmin --> SubsSection[Subscriptions\nView all, cancel]
    BillingAdmin --> PaymentsSection[Payments\nAll billing payments table]
    BillingAdmin --> InvoicesSection[Invoices\nAll invoices table]
    BillingAdmin --> WalletsSection[Wallets\nAll user wallets list → drill to detail]
    BillingAdmin --> CommissionsSection[Commissions\nReferral commission log]
    BillingAdmin --> ReferralsSection[Referrals\nReferral program management]
    BillingAdmin --> CouponsSection[Coupons\nCreate, edit, delete coupons]
    BillingAdmin --> FeaturesSection[Features\nBilling feature flag catalog]
    BillingAdmin --> SystemFeesSection[System Fees\nInline edit of fixed/percentage fees per transaction type]
    BillingAdmin --> SettingsSection[Settings\nGlobal billing config]
```

## Admin Actions Table

| Action | Route | API | Notes |
|--------|-------|-----|-------|
| View pending applications | `/admin` / `/admin/requests` | `GET /professionals?status=PENDING` | Also shown on main admin page |
| Approve professional | `/admin/requests` | `PATCH /professionals/:id` | Changes user role |
| Reject professional | `/admin/requests` | `PATCH /professionals/:id` or `DELETE` | Removes application |
| View usage stats | `/admin/usage` | `GET /admin/stats` | KPI cards |
| View financial analytics | `/admin/analytics/financial` | `GET /admin/analytics/financial` | Charts |
| View user analytics | `/admin/analytics/users` | `GET /admin/analytics/users` | Charts |
| View appointment analytics | `/admin/analytics/appointments` | `GET /admin/analytics/appointments` | Charts |
| View referral analytics | `/admin/analytics/referrals` | `GET /admin/analytics/referrals` | Charts |
| View subscription analytics | `/admin/analytics/subscriptions` | `GET /admin/analytics/subscriptions` | Charts |
| Manage plans | `/admin/billing/plans` | `GET/POST/PATCH/DELETE /billing/plans` | Full CRUD |
| Cancel subscription | `/admin/billing/subscriptions` | `DELETE /billing/subscriptions/:id` | With toast feedback |
| Edit system fee | `/admin/billing/system-fees` | `PATCH /billing/system-fees/:id` | Inline editing |
| Manage coupons | `/admin/billing/coupons` | `GET/POST/PATCH/DELETE /billing/coupons` | Full CRUD |
| Add/remove features | `/admin/billing/features` | `GET/POST/DELETE /billing/features` | Key + name |
| View all wallets | `/admin/billing/wallets` | `GET /wallets` | Table with userId links |
| View wallet detail | `/admin/billing/wallets/[userId]` | `GET /wallets/:userId` | Transactions included |
| View commissions | `/admin/billing/commissions` | `GET /billing/commissions` | Referral commission log |
