# Application Route Map

## Route Protection Model

There is **no Next.js middleware** file (`src/middleware.ts` does not exist). Route protection is enforced entirely on the client side using `useEffect` redirects inside view components. This means unauthenticated users receive a brief flash of protected content before being redirected.

## Route Tree

```
/                                  PUBLIC — Landing page
/auth/
  login                            PUBLIC — Email/password login
  register                         PUBLIC — Account creation
  complete-profile                 AUTH REQUIRED (client-side) — Post-registration profile setup
  forgot-password                  PUBLIC — Request password reset email
  reset-password                   PUBLIC — Set new password via token
  magic-link                       PUBLIC — Request passwordless link
  magic-link/verify                PUBLIC — Consume magic link token
  google-callback                  PUBLIC — OAuth2 Google callback handler

/professionals/[id]                PUBLIC — Professional public profile
/clinics/                          PUBLIC — Clinic directory
/clinics/[id]                      PUBLIC — Clinic detail
/clinics/[id]/checkin              PUBLIC (auth-aware) — Patient check-in page
/clinics/[id]/queue                PUBLIC (auth-aware) — Live clinic queue board
/laboratories/                     PUBLIC — Laboratory directory (supports ?examId= for booking)

/dashboard/
  appointments                     PATIENT / PROFESSIONAL / ADMIN — Appointment list
  appointments/create              PATIENT / PROFESSIONAL — Create appointment
  appointments/create/success      PATIENT — Post-booking confirmation
  appointments/[id]                PATIENT / PROFESSIONAL / ADMIN — Appointment detail + medical record
  patients                         PROFESSIONAL / ADMIN — Patient list
  patients/[id]                    PROFESSIONAL / ADMIN — Patient detail + history
  procedure-requests               PATIENT / PROFESSIONAL / ADMIN — Procedure request list
  financial                        PROFESSIONAL / ADMIN — Revenue and payment chart
  analytics                        PROFESSIONAL — Analytics dashboard (revenue, ratings)
  payments                         PROFESSIONAL / ADMIN — Payment transaction list
  messages                         PATIENT / PROFESSIONAL — Messaging inbox
  exams                            PATIENT / PROFESSIONAL — Exam request list
  dependents                       PATIENT — Dependent management
  profile                          ADMIN — Profile page (admin nav only)

/settings/
  (root)                           PATIENT / PROFESSIONAL — Profile & notification preferences
  theme                            ALL — UI theme selector
  schedule                         PROFESSIONAL — Working hours configuration
  my-clinic                        PROFESSIONAL — Clinic creation / edit
  services                         PROFESSIONAL — Service/procedure catalog
  wallet                           PATIENT / PROFESSIONAL — Wallet balance + transactions
  referrals                        PATIENT / PROFESSIONAL — Referral code + stats
  coupons                          PATIENT / PROFESSIONAL — Coupon usage history
  billing                          PATIENT / PROFESSIONAL — Current plan + subscription
  billing/change-plan              PATIENT / PROFESSIONAL — Change subscription plan
  billing/payment-method           PATIENT / PROFESSIONAL — Payment method info
  billing/history                  PATIENT / PROFESSIONAL — Billing payment history
  billing/invoices                 PATIENT / PROFESSIONAL — Invoice list
  billing/clinic                   PROFESSIONAL / ADMIN — Clinic plan (settings link only; no page found)

/admin/
  (root)                           ADMIN — Admin overview + pending applications + appointments
  requests                         ADMIN — Pending professional applications
  usage                            ADMIN — Platform usage metrics
  payments                         ADMIN — All appointment payments
  analytics/                       ADMIN — Analytics hub
    financial                      ADMIN — Financial analytics dashboard
    users                          ADMIN — User growth analytics
    appointments                   ADMIN — Appointment volume analytics
    referrals                      ADMIN — Referral program analytics
    subscriptions                  ADMIN — Subscription distribution analytics
  billing/
    plans                          ADMIN — Manage subscription plans
    subscriptions                  ADMIN — All active subscriptions
    payments                       ADMIN — All billing payments
    invoices                       ADMIN — All invoices
    wallets                        ADMIN — All user wallets
    wallets/[userId]               ADMIN — Single user wallet detail
    commissions                    ADMIN — Referral commissions
    referrals                      ADMIN — Referral program management
    coupons                        ADMIN — Coupon management
    features                       ADMIN — Billing feature flags
    system-fees                    ADMIN — Platform transaction fees
    settings                       ADMIN — Billing global settings
```

## Role-Based Route Flowchart

```mermaid
flowchart TD
    Start([User visits app]) --> IsAuth{Authenticated?}

    IsAuth -->|No| PublicRoutes[Public Routes\n/ /auth/* /professionals/* /clinics/* /laboratories/*]
    IsAuth -->|Yes| GetRole{User Role}

    GetRole -->|PATIENT| PatientRoutes
    GetRole -->|PROFESSIONAL| ProfessionalRoutes
    GetRole -->|ADMIN| AdminRoutes
    GetRole -->|RECEPTIONIST| ReceptionistRoutes

    subgraph PatientRoutes[Patient Routes]
        P1[/dashboard/appointments\nSchedule & view appointments]
        P2[/dashboard/appointments/create\nBook new appointment]
        P3[/dashboard/procedure-requests\nView procedure requests]
        P4[/dashboard/messages\nPatient-professional messaging]
        P5[/dashboard/exams\nExam requests]
        P6[/dashboard/dependents\nManage dependents]
        P7[/settings/*\nProfile, billing, wallet, referrals]
    end

    subgraph ProfessionalRoutes[Professional Routes]
        PR1[/dashboard/appointments\nAll own appointments]
        PR2[/dashboard/patients\nPatient list]
        PR3[/dashboard/financial\nRevenue dashboard]
        PR4[/dashboard/analytics\nPerformance analytics]
        PR5[/dashboard/payments\nPayment list]
        PR6[/dashboard/procedure-requests\nManage procedure requests]
        PR7[/dashboard/exams\nManage exam requests]
        PR8[/settings/my-clinic\nClinic management]
        PR9[/settings/schedule\nWorking hours]
        PR10[/settings/services\nService catalog]
    end

    subgraph AdminRoutes[Admin Routes]
        A1[/admin/*\nFull admin panel]
        A2[/dashboard/appointments\nAll appointments]
        A3[/dashboard/patients\nAll patients]
        A4[/dashboard/payments\nAll payments]
    end

    subgraph ReceptionistRoutes[Receptionist Routes]
        R1[/dashboard/appointments\nView appointments]
        R2[/dashboard/patients\nView patients]
        R3[Clinic queue access\nCheck-in management]
    end
```
