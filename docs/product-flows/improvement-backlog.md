# Improvement Backlog

Derived from `ux-audit.md`. Items are ordered within each priority by impact.

---

## P0 — Blocking: causes user-facing 404s or security gaps

| ID | Title | Audit Ref | Effort |
|----|-------|-----------|--------|
| P0-01 | Implement Next.js middleware for server-side route protection | C-01 | Medium |
| P0-02 | Create `/professionals` listing page or redirect from nav link | C-02 | Medium |
| P0-03 | Create `/dashboard/reception` page or remove from nav | C-03 | High |
| P0-04 | Create `/dashboard` home/landing page or redirect to `/dashboard/appointments` | H-01 | Low |
| P0-05 | Fix `/dashboard/services` nav URL to point to `/settings/services` | H-02 | Low |
| P0-06 | Fix `/dashboard/my-clinic` and `/dashboard/schedule` nav URLs | H-03 | Low |
| P0-07 | Create `/dashboard/users` user management page or remove from admin nav | H-07 | High |

---

## P1 — High: causes incorrect data or significant UX degradation

| ID | Title | Audit Ref | Effort |
|----|-------|-----------|--------|
| P1-01 | Fix admin overview to use `useAllAdminAppointments` instead of `useProfessionalAppointments(user.id)` | H-04 | Low |
| P1-02 | Replace client-side financial aggregation with dedicated API endpoint | H-05 | High |
| P1-03 | Add link or button to payment gateway customer portal on payment method page | H-06 | Low |
| P1-04 | Verify and implement `?redirect=` parameter handling in login for check-in flow | M-05 | Low |
| P1-05 | Surface the patient-to-professional application flow in the UI | M-08 | Medium |

---

## P2 — Medium: quality and correctness issues

| ID | Title | Audit Ref | Effort |
|----|-------|-----------|--------|
| P2-01 | Fix missing Portuguese diacritics in wallet view | M-01 | Low |
| P2-02 | Fix missing diacritics in referrals settings view | M-02 | Low |
| P2-03 | Fix missing diacritics in admin analytics hub | M-03 | Low |
| P2-04 | Fix coupon history null `couponCode` fallback | M-04 | Low |
| P2-05 | Show user email/name in admin wallets list | M-06 | Medium |
| P2-06 | Add error state to voice booking button | M-07 | Low |
| P2-07 | Update 404 page with helpful navigation | L-01 | Low |

---

## P3 — Low: optimization and maintenance

| ID | Title | Audit Ref | Effort |
|----|-------|-----------|--------|
| P3-01 | Audit and reduce `force-dynamic` usage on admin/settings pages | L-02 | Medium |
| P3-02 | Confirm appointment creation success page has proper content and CTA | L-03 | Low |
| P3-03 | Update OpenAPI spec and regenerate Orval client for full API coverage | L-04 | High |

---

## Summary Counts

| Priority | Count |
|----------|-------|
| P0 | 7 |
| P1 | 5 |
| P2 | 7 |
| P3 | 3 |
| **Total** | **22** |
