# Permissions Matrix

Legend: Yes = full access | partial = access with ownership constraint | No = access denied

## Route Access

| Route / Feature | PATIENT | PROFESSIONAL | ADMIN | RECEPTIONIST |
|----------------|---------|--------------|-------|--------------|
| Landing page `/` | Yes | Yes | Yes | Yes |
| Auth pages `/auth/*` | Yes | Yes | Yes | Yes |
| Professional public profile | Yes | Yes | Yes | Yes |
| Clinic directory `/clinics` | Yes | Yes | Yes | Yes |
| Clinic detail `/clinics/[id]` | Yes | Yes | Yes | Yes |
| Clinic check-in | Yes | Yes | Yes | Yes |
| Clinic queue | Yes | Yes | Yes | Yes |
| Laboratories | Yes | Yes | Yes | Yes |
| Appointment list | Yes (own) | Yes (own) | Yes (all) | Yes (view) |
| Create appointment | Yes | Yes | No | No |
| Appointment detail | Yes (own) | Yes (own) | Yes | No |
| Patients list | No | Yes (own) | Yes (all) | Yes (view) |
| Patient detail | No | Yes | Yes | Yes |
| Procedure requests | Yes (view) | Yes (manage) | Yes (manage) | No |
| Exams | Yes (upload/review) | Yes (create/manage) | Yes | No |
| Dependents | Yes | No | No | No |
| Messages | Yes | Yes | No | No |
| Financial dashboard | No | Yes | Yes | No |
| Analytics | No | Yes | No | No |
| Payment list | No | Yes (own) | Yes (all) | No |

## Settings Access

| Settings Section | PATIENT | PROFESSIONAL | ADMIN | RECEPTIONIST |
|-----------------|---------|--------------|-------|--------------|
| Profile / Meu perfil | Yes | Yes | Yes | Yes |
| Theme | Yes | Yes | Yes | Yes |
| Working Hours (Schedule) | No | Yes | No | No |
| My Clinic | No | Yes | No | No |
| Services | No | Yes | No | No |
| Wallet | Yes | Yes | No | No |
| Referrals | Yes | Yes | No | No |
| Coupons | Yes | Yes | No | No |
| Subscription (Billing) | Yes | Yes | No | No |
| Change Plan | Yes | Yes | No | No |
| Payment Method | Yes | Yes | No | No |
| Billing History | Yes | Yes | No | No |
| Invoices | Yes | Yes | No | No |
| Clinic Plan (`billing/clinic`) | No | Yes | Yes | No |

## Admin Panel Access

| Admin Section | PATIENT | PROFESSIONAL | ADMIN | RECEPTIONIST |
|--------------|---------|--------------|-------|--------------|
| Admin overview `/admin` | No | No | Yes | No |
| Requests (applications) | No | No | Yes | No |
| Usage metrics | No | No | Yes | No |
| Admin payments | No | No | Yes | No |
| Analytics hub | No | No | Yes | No |
| Financial analytics | No | No | Yes | No |
| Users analytics | No | No | Yes | No |
| Appointments analytics | No | No | Yes | No |
| Referrals analytics | No | No | Yes | No |
| Subscriptions analytics | No | No | Yes | No |
| Billing > Plans | No | No | Yes | No |
| Billing > Subscriptions | No | No | Yes | No |
| Billing > Payments | No | No | Yes | No |
| Billing > Invoices | No | No | Yes | No |
| Billing > Wallets | No | No | Yes | No |
| Billing > Commissions | No | No | Yes | No |
| Billing > Referrals | No | No | Yes | No |
| Billing > Coupons | No | No | Yes | No |
| Billing > Features | No | No | Yes | No |
| Billing > System Fees | No | No | Yes | No |
| Billing > Settings | No | No | Yes | No |

## Appointment Action Matrix

| Action | PATIENT | PROFESSIONAL | ADMIN | RECEPTIONIST |
|--------|---------|--------------|-------|--------------|
| Schedule appointment | Yes | Yes | No | No |
| View own appointment | Yes | Yes | Yes | No |
| Cancel own appointment | Yes (own) | No | Yes | No |
| Reschedule | Yes (own) | Yes (own) | Yes | No |
| Confirm appointment | No | Yes | Yes | No |
| Complete appointment | No | Yes | Yes | No |
| Rate appointment | Yes | No | No | No |
| Check-in patient | No | Yes | Yes | Yes |
| Delete appointment | No | No | Yes | No |
| Manage queue | No | Yes | Yes | Yes |
| Save anamnesis | Yes | Yes | Yes | No |
| Save clinical note | No | Yes | Yes | No |
| Edit own clinical note | No | Yes (own) | Yes | No |
| View clinical note | Yes (own) | Yes (own) | Yes | No |
