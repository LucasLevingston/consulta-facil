# Modules

Legend: ✅ Implemented | ⚠️ Partial | ❌ Not implemented | 🔍 Unknown

Criteria for status:
- **Implemented**: Component renders real API data, has loading state, has empty state, has error boundary
- **Partial**: Has API hook but missing loading/empty/error handling, or feature is conditionally stubbed
- **Not implemented**: Page exists but renders static/hardcoded content, or no API hook wired
- **Unknown**: View delegates entirely to a sub-component not inspected

---

## Auth Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Login | `/auth/login` | Email/password authentication | PUBLIC | Submit credentials, link to forgot/register/magic-link | `POST /auth/login` | ✅ |
| Register | `/auth/register` | Create new account | PUBLIC | Submit name, email, password, CPF | `POST /auth/register` | ✅ |
| Complete Profile | `/auth/complete-profile` | Fill patient details post-registration | AUTH | Submit address, DOB, phone | `PATCH /users/me` | ✅ |
| Forgot Password | `/auth/forgot-password` | Request reset link via email | PUBLIC | Submit email | `POST /auth/forgot-password` | ✅ |
| Reset Password | `/auth/reset-password` | Set new password via token | PUBLIC | Submit new password | `POST /auth/reset-password` | ✅ |
| Magic Link Request | `/auth/magic-link` | Passwordless login request | PUBLIC | Submit email | `POST /auth/magic-link` | ✅ |
| Magic Link Verify | `/auth/magic-link/verify` | Consume magic link token | PUBLIC | Automatic token exchange on load | `GET /auth/magic-link/verify` | ✅ |
| Google Callback | `/auth/google-callback` | Handle OAuth2 redirect | PUBLIC | Auto-process token from query params | OAuth2 callback | ✅ |

---

## Discovery Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Home / Landing | `/` | Marketing landing page | PUBLIC | CTA to register/login | None | ✅ |
| Professional Profile | `/professionals/[id]` | Public professional detail | PUBLIC / AUTH | Schedule, send message | `GET /professionals/:id`, `POST /conversations` | ✅ |
| Clinics List | `/clinics` | Browse registered clinics with filters | PUBLIC | Filter by name/city, toggle map/list view | `GET /clinics` | ✅ |
| Clinic Detail | `/clinics/[id]` | Clinic info, services, professionals | PUBLIC | View details | `GET /clinics/:id` | 🔍 |
| Clinic Check-in | `/clinics/[id]/checkin` | Patient checks into appointment queue | PATIENT (auth-aware) | Select today's appointment, trigger check-in | `GET /appointments` | ✅ |
| Clinic Queue | `/clinics/[id]/queue` | Live queue board for receptionist/professional | PUBLIC (auth-aware) | View queue by professional | `GET /clinics/:id/queue` | ✅ |
| Laboratories | `/laboratories` | Browse laboratories with filters | PUBLIC / PATIENT | Filter by exam type, schedule exam | `GET /laboratories` | ✅ |

---

## Appointments Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Appointment List | `/dashboard/appointments` | View all appointments (role-filtered) | PATIENT / PROFESSIONAL / ADMIN | Filter, search, cancel | `GET /appointments` | ✅ |
| Create Appointment | `/dashboard/appointments/create` | Book a new appointment | PATIENT / PROFESSIONAL | Select professional, service, date/time, voice booking | `POST /appointments` | ✅ |
| Create Success | `/dashboard/appointments/create/success` | Post-booking confirmation screen | PATIENT | View confirmation | — | ⚠️ |
| Appointment Detail | `/dashboard/appointments/[id]` | Full appointment info, medical record | PATIENT / PROFESSIONAL / ADMIN | View notes, anamnesis, clinical notes, cancel | `GET /appointments/:id` | ✅ |

---

## Patients Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Patients List | `/dashboard/patients` | List all patients | PROFESSIONAL / ADMIN | Search by name, sort, paginate | `GET /patients` | ✅ |
| Patient Detail | `/dashboard/patients/[id]` | Full patient profile + history | PROFESSIONAL / ADMIN | View medical record, schedule | `GET /patients/:id` | ✅ |
| Dependents | `/dashboard/dependents` | Manage linked dependents | PATIENT | Add, edit, delete dependent | `GET/POST/PATCH/DELETE /dependents` | ✅ |

---

## Procedure Requests & Exams Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Procedure Requests | `/dashboard/procedure-requests` | View/manage procedure requests | PATIENT / PROFESSIONAL | Professional creates, patient views and books | `GET /procedure-requests` | ✅ |
| Exams | `/dashboard/exams` | View/manage exam requests | PATIENT / PROFESSIONAL | Filter by status, upload results, review | `GET /exam-requests` | ✅ |

---

## Messaging Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Messages | `/dashboard/messages` | Real-time-style messaging between patient and professional | PATIENT / PROFESSIONAL | Select conversation, send message | `GET /conversations`, `GET/POST /messages` | ✅ |

---

## Financial Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Financial Dashboard | `/dashboard/financial` | Revenue and payment charts | PROFESSIONAL / ADMIN | Filter by period | Derives from `GET /appointments` | ⚠️ |
| Analytics | `/dashboard/analytics` | Detailed performance analytics | PROFESSIONAL | Select period (7d/30d/90d/1y) | `GET /professionals/:id/analytics` | ✅ |
| Payments | `/dashboard/payments` | Payment transaction list | PROFESSIONAL / ADMIN | View, filter | `GET /payments` | 🔍 |

---

## Settings — Billing Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Subscription | `/settings/billing` | View current plan and subscribe | PATIENT / PROFESSIONAL | Select plan, subscribe | `GET /subscriptions/my`, `POST /subscriptions` | ✅ |
| Change Plan | `/settings/billing/change-plan` | Switch to a different plan | PATIENT / PROFESSIONAL | Select new plan | `PATCH /subscriptions/:id` | ✅ |
| Payment Method | `/settings/billing/payment-method` | View payment method info | PATIENT / PROFESSIONAL | Redirect to payment gateway | `GET /subscriptions/my` | ⚠️ |
| Billing History | `/settings/billing/history` | View all billing payments | PATIENT / PROFESSIONAL | View payment table | `GET /billing/payments/user/:id` | ✅ |
| Invoices | `/settings/billing/invoices` | View all invoices | PATIENT / PROFESSIONAL | View invoice table | `GET /billing/invoices/my` | ✅ |
| Wallet | `/settings/wallet` | Wallet balance and transaction history | PATIENT / PROFESSIONAL | View balance, view transactions | `GET /wallets/my`, `GET /wallets/my/transactions` | ✅ |
| Referrals | `/settings/referrals` | Referral code and commission stats | PATIENT / PROFESSIONAL | Share code, regenerate code | `GET /referrals/my/stats`, `POST /referrals/regenerate` | ✅ |
| Coupons | `/settings/coupons` | Coupon usage history | PATIENT / PROFESSIONAL | View used coupons | `GET /coupon-usages/user/:id` | ✅ |

---

## Settings — Profile Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Profile / Settings | `/settings` | Personal info, notification preferences, avatar | ALL | Edit profile, upload avatar | `GET/PATCH /users/me` | ✅ |
| Theme | `/settings/theme` | UI theme selector (light/dark/system) | ALL | Select theme | Local preference | ✅ |
| My Clinic | `/settings/my-clinic` | Create and manage own clinic | PROFESSIONAL | Create/edit clinic, set address, logo | `GET/POST/PATCH /clinics` | ✅ |
| Services | `/settings/services` | Manage offered services/procedures | PROFESSIONAL | Add, edit, delete service | `GET/POST/PATCH/DELETE /services` | ✅ |
| Schedule | `/settings/schedule` | Configure available working hours | PROFESSIONAL | Set hours per day, exceptions | `GET/PATCH /schedule` | 🔍 |

---

## Admin Module

| Page | Route | Objective | User Roles | Key Actions | APIs | Status |
|------|-------|-----------|------------|-------------|------|--------|
| Admin Overview | `/admin` | Pending applications + appointments summary | ADMIN | Approve/reject professional applications | `GET /professionals?status=PENDING` | ✅ |
| Requests | `/admin/requests` | All pending professional applications | ADMIN | Approve / reject | `GET /professionals?status=PENDING` | ✅ |
| Usage | `/admin/usage` | Platform-wide metrics | ADMIN | View KPI cards | `GET /admin/stats` | ✅ |
| Payments | `/admin/payments` | All appointment payments | ADMIN | View, filter | `GET /payments` | 🔍 |
| Analytics Hub | `/admin/analytics` | Navigation to sub-analytics | ADMIN | Navigate | — | ✅ |
| Financial Analytics | `/admin/analytics/financial` | Revenue, payments, fees charts | ADMIN | View KPIs, charts | `GET /admin/analytics/financial` | ✅ |
| Users Analytics | `/admin/analytics/users` | User growth and distribution | ADMIN | View charts | `GET /admin/analytics/users` | ✅ |
| Appointments Analytics | `/admin/analytics/appointments` | Volume, status, modality | ADMIN | View charts | `GET /admin/analytics/appointments` | ✅ |
| Referrals Analytics | `/admin/analytics/referrals` | Referral program performance | ADMIN | View charts | `GET /admin/analytics/referrals` | ✅ |
| Subscriptions Analytics | `/admin/analytics/subscriptions` | Subscription plan distribution | ADMIN | View charts | `GET /admin/analytics/subscriptions` | ✅ |
| Plans | `/admin/billing/plans` | Manage subscription plan catalog | ADMIN | Create, edit, delete plans | `GET/POST/PATCH/DELETE /billing/plans` | ✅ |
| Subscriptions | `/admin/billing/subscriptions` | All active subscriptions | ADMIN | View, cancel | `GET /billing/subscriptions`, `DELETE /billing/subscriptions/:id` | ✅ |
| Billing Payments | `/admin/billing/payments` | All billing payments | ADMIN | View table | `GET /billing/payments` | ✅ |
| Invoices | `/admin/billing/invoices` | All invoices | ADMIN | View table | `GET /billing/invoices` | ✅ |
| Wallets | `/admin/billing/wallets` | All user wallets | ADMIN | View, drill into user | `GET /wallets` | ✅ |
| Wallet Detail | `/admin/billing/wallets/[userId]` | Single user wallet + transactions | ADMIN | View transactions | `GET /wallets/:userId` | ✅ |
| Commissions | `/admin/billing/commissions` | Referral commission log | ADMIN | View table | `GET /billing/commissions` | ✅ |
| Referrals | `/admin/billing/referrals` | Referral program admin | ADMIN | View, manage | `GET /referrals` | ✅ |
| Coupons | `/admin/billing/coupons` | Coupon CRUD | ADMIN | Create, edit, delete coupons | `GET/POST/PATCH/DELETE /billing/coupons` | ✅ |
| Features | `/admin/billing/features` | Billing feature flag catalog | ADMIN | Add, delete feature keys | `GET/POST/DELETE /billing/features` | ✅ |
| System Fees | `/admin/billing/system-fees` | Per-transaction fee configuration | ADMIN | Edit fixed and percentage fees | `GET/PATCH /billing/system-fees` | ✅ |
| Billing Settings | `/admin/billing/settings` | Global billing configuration | ADMIN | Edit settings | `GET/PATCH /billing/settings` | ✅ |
