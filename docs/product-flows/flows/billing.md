# Billing Flow

## Subscription Flow

```mermaid
flowchart TD
    BillingPage[/settings/billing\nBillingPage] --> LoadPlans[Plans component\nGET /billing/plans]
    LoadPlans --> CurrentPlan{Has active subscription?}
    CurrentPlan -->|No| PlanCards[Show plan selection cards]
    CurrentPlan -->|Yes| CurrentPlanCard[Show current plan + manage options]

    PlanCards --> SelectPlan[User selects plan] --> Subscribe[POST /subscriptions\ncheckout redirect or direct]
    Subscribe --> PaymentGateway[MercadoPago checkout]
    PaymentGateway --> |Webhook callback| SubscriptionActivated[Subscription ACTIVE]

    CurrentPlanCard --> ChangePlanLink[Change plan link]
    ChangePlanLink --> ChangePlanPage[/settings/billing/change-plan\nChangePlanContent]
    ChangePlanPage --> SelectNewPlan[Select new plan]
    SelectNewPlan --> ConfirmChange[PATCH /subscriptions/:id]

    CurrentPlanCard --> PaymentMethodLink[/settings/billing/payment-method]
    PaymentMethodLink --> PaymentMethodView[Shows gateway redirect info\nNo card management on-platform]

    CurrentPlanCard --> BillingHistoryLink[/settings/billing/history]
    BillingHistoryLink --> PaymentHistoryView[PaymentTable\nGET /billing/payments/user/:id]

    CurrentPlanCard --> InvoicesLink[/settings/billing/invoices]
    InvoicesLink --> InvoicesView[InvoiceTable\nGET /billing/invoices/my]
```

## Wallet Flow

```mermaid
flowchart TD
    WalletPage[/settings/wallet\nWalletSettingsView] --> LoadWallet[useMyWallet\nGET /wallets/my]
    WalletPage --> LoadTransactions[useMyWalletTransactions\nGET /wallets/my/transactions]
    LoadWallet --> WalletCard[WalletCard: balance + pending balance]
    LoadTransactions --> WalletHistoryTable[Transaction table]
```

## Referrals Flow

```mermaid
flowchart TD
    ReferralsPage[/settings/referrals\nReferralsSettingsView] --> LoadStats[useMyReferralStats\nGET /referrals/my/stats]
    LoadStats --> ReferralCodeCard[Show referral code]
    LoadStats --> ReferralStatsCard[Show referral stats]
    ReferralsPage --> RegenerateButton[Generate new code]
    RegenerateButton --> |useRegenerateCode| PostRegenerate[POST /referrals/regenerate]
    PostRegenerate --> RefetchStats[Re-fetch stats]
```

## Admin Billing Flows

### Plan Management

```mermaid
flowchart TD
    AdminPlansPage[/admin/billing/plans\nAdminPlansView] --> LoadPlans[AdminPlansContent\nGET /billing/plans]
    LoadPlans --> PlansTable[Table of plans with features]
    PlansTable --> CreatePlan[Create new plan] --> |POST /billing/plans| NewPlan[Plan created]
    PlansTable --> EditPlan[Edit plan] --> |PATCH /billing/plans/:id| UpdatedPlan[Plan updated]
    PlansTable --> DeletePlan[Delete plan] --> |DELETE /billing/plans/:id| RemovedPlan[Plan removed]
```

### System Fees

```mermaid
flowchart TD
    SystemFeesPage[/admin/billing/system-fees] --> LoadFees[useSystemFeesPage\nGET /billing/system-fees]
    LoadFees --> FeesTable[Table: type, fixed fee, percentage, status]
    FeesTable --> EditFee[Inline edit] --> |PATCH /billing/system-fees/:id| SaveFee[Fee saved]
```

## States Table

| State | Location | Display |
|-------|----------|---------|
| No subscription | `/settings/billing` | Plan selection cards shown |
| Active subscription | `/settings/billing` | Current plan card shown |
| Subscription loading | All billing pages | `SuspenseBoundary` skeleton |
| Payment method (no active sub) | `/settings/billing/payment-method` | Alert: "No active subscription" |
| Payment method (active sub) | `/settings/billing/payment-method` | Card: "Managed by gateway" + contact support |
| Wallet loading | `/settings/wallet` | `SuspenseBoundary` skeleton |
| Wallet empty transactions | `/settings/wallet` | Empty `WalletHistoryTable` |
| No referral code | `/settings/referrals` | Nothing rendered (conditional on `stats`) |
| No coupons used | `/settings/coupons` | "Nenhum cupom utilizado ainda" |

## Actions Table

| Action | Route | API | Roles |
|--------|-------|-----|-------|
| View plans | `/settings/billing` | `GET /billing/plans` | PATIENT / PROFESSIONAL |
| Subscribe | `/settings/billing` | `POST /subscriptions` | PATIENT / PROFESSIONAL |
| Change plan | `/settings/billing/change-plan` | `PATCH /subscriptions/:id` | PATIENT / PROFESSIONAL |
| View payment method | `/settings/billing/payment-method` | `GET /subscriptions/my` | PATIENT / PROFESSIONAL |
| View billing history | `/settings/billing/history` | `GET /billing/payments/user/:id` | PATIENT / PROFESSIONAL |
| View invoices | `/settings/billing/invoices` | `GET /billing/invoices/my` | PATIENT / PROFESSIONAL |
| View wallet | `/settings/wallet` | `GET /wallets/my` | PATIENT / PROFESSIONAL |
| View wallet transactions | `/settings/wallet` | `GET /wallets/my/transactions` | PATIENT / PROFESSIONAL |
| View referral code | `/settings/referrals` | `GET /referrals/my/stats` | PATIENT / PROFESSIONAL |
| Regenerate referral code | `/settings/referrals` | `POST /referrals/regenerate` | PATIENT / PROFESSIONAL |
| View coupon history | `/settings/coupons` | `GET /coupon-usages/user/:id` | PATIENT / PROFESSIONAL |
| Manage plans (admin) | `/admin/billing/plans` | `GET/POST/PATCH/DELETE /billing/plans` | ADMIN |
| Cancel subscription (admin) | `/admin/billing/subscriptions` | `DELETE /billing/subscriptions/:id` | ADMIN |
| Edit system fees | `/admin/billing/system-fees` | `PATCH /billing/system-fees/:id` | ADMIN |
| Manage coupons | `/admin/billing/coupons` | `GET/POST/PATCH/DELETE /billing/coupons` | ADMIN |
| Manage features | `/admin/billing/features` | `GET/POST/DELETE /billing/features` | ADMIN |
