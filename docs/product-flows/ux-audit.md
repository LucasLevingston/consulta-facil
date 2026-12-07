# UX Audit

Format: `file:line: SEVERITY: problem. suggested fix.`

---

## CRITICAL

### C-01: No server-side route protection — admin/protected routes accessible client-side only

**Evidence**: No `src/middleware.ts` exists. Admin pages use:
```
src/app/admin/admin-view.tsx:24: useEffect(() => {
  if (!isAuthenticated || !can("admin:access")) router.push("/auth");
})
```
**Module**: All protected routes, especially `/admin/*`
**Impact**: An unauthenticated or low-privilege user briefly renders protected page content (including admin data) before the redirect fires. This creates a flash of privileged content and means any crawlable bot or automated request reaches the data fetch layer.
**Fix**: Implement Next.js `middleware.ts` at the app root to check for a valid JWT before serving any `(protected)` or `/admin` route. Use `NextResponse.redirect` for unauthenticated requests.

---

### C-02: Broken navigation link — `/professionals` has no page

**Evidence**:
```
src/components/custom/sidebar/default-nav.ts:14: url: "/professionals"
src/lib/nav/registrations/default.nav.ts (inferred same)
```
No `src/app/professionals/page.tsx` file exists. Only `src/app/professionals/[id]/page.tsx` exists.
**Module**: Discovery / Professionals
**Impact**: Every user sees "Profissionais" in the sidebar. Clicking it loads Next.js's `not-found.tsx`, showing a 404 error. This is a dead end for the most prominent discovery feature.
**Fix**: Create `src/app/professionals/page.tsx` with a professionals listing page (search, filter by specialty, paginated), OR change the nav link to a valid route.

---

### C-03: Receptionist panel route `/dashboard/reception` does not exist

**Evidence**:
```
src/components/custom/sidebar/receptionist-nav.ts:9: url: "/dashboard/reception"
```
No `src/app/(protected)/dashboard/reception/page.tsx` or similar file exists.
**Module**: Reception
**Impact**: RECEPTIONIST role users see a primary nav item that leads to a 404. This role is essentially unusable as designed.
**Fix**: Create the receptionist panel page, or temporarily remove it from the nav until it is implemented.

---

## HIGH

### H-01: Dashboard home route `/dashboard` has no page

**Evidence**: No `src/app/(protected)/dashboard/page.tsx` or `src/app/dashboard/page.tsx` found. The nav registers a "Dashboard" link pointing to `/dashboard` via `default.nav.ts`.
**Module**: Dashboard
**Impact**: The first item in every user's sidebar leads to a 404. Users land on an error after login if they have not been deep-linked.
**Fix**: Create a dashboard landing page for each role, or redirect `/dashboard` → `/dashboard/appointments`.

---

### H-02: `/dashboard/services` nav entry has no page

**Evidence**:
```
src/lib/nav/registrations/professional.nav.ts:46: url: "/dashboard/services"
src/lib/nav/registrations/admin.nav.ts:52: url: "/dashboard/services"
```
No `src/app/(protected)/dashboard/services/page.tsx` found. Services management exists at `/settings/services`.
**Module**: Settings / Services
**Impact**: PROFESSIONAL and ADMIN users see a "Meus Serviços" sidebar item that leads to a 404.
**Fix**: Create a redirect from `/dashboard/services` → `/settings/services`, or update nav URLs to point to the existing page.

---

### H-03: `/dashboard/my-clinic` and `/dashboard/schedule` nav entries have no pages

**Evidence**:
```
src/lib/nav/registrations/professional.nav.ts:68: url: "/dashboard/my-clinic"
src/lib/nav/registrations/professional.nav.ts:75: url: "/dashboard/schedule"
```
Both features exist at `/settings/my-clinic` and `/settings/schedule` respectively, but the nav links point to unimplemented `/dashboard/*` routes.
**Module**: Settings / Clinic / Schedule
**Impact**: Two sidebar items for PROFESSIONAL role lead to 404s.
**Fix**: Redirect `/dashboard/my-clinic` → `/settings/my-clinic` and `/dashboard/schedule` → `/settings/schedule`, or update nav URL registrations.

---

### H-04: Admin main overview fetches wrong data

**Evidence**:
```
src/app/admin/admin-view.tsx:21:
  const professionalQuery = useProfessionalAppointments(user?.id ?? "");
```
`user?.id` is the admin user's user ID, not a professional profile ID. `useProfessionalAppointments` expects a professional profile ID. The query will return no results or incorrect data.
**Module**: Admin / Dashboard
**Impact**: The appointment count on the admin overview shows 0 or incorrect data for all admins.
**Fix**: Either use `useAllAdminAppointments()` (which is already used in `AppointmentsView` for admins), or remove the appointments dashboard from the admin overview.

---

### H-05: Financial dashboard derives data from appointment list, not a dedicated financial endpoint

**Evidence**:
```
src/app/(protected)/dashboard/financial/financial-view.tsx:26-31:
  const adminQuery = useAllAdminAppointments(0, 1000);
  const professionalQuery = useProfessionalAppointments(..., 0, 500);
```
The financial view fetches up to 1000 appointments and calculates revenue client-side. This is an O(n) client computation on potentially large datasets.
**Module**: Financial Dashboard
**Impact**: For professionals or admins with many appointments, the page will be slow and may miss data beyond the fetch limit. Revenue figures will be incorrect if there are >1000 (admin) or >500 (professional) appointments.
**Fix**: Use a dedicated `/financial/summary` or analytics endpoint that returns pre-aggregated data server-side.

---

### H-06: Payment method page provides no actionable UI

**Evidence**:
```
src/app/(protected)/settings/billing/payment-method/payment-method-view.tsx:60-66:
  <AlertDescription>
    Para atualizar seu cartão ou método de pagamento, acesse o portal do cliente
    no gateway de pagamento. Entre em contato com o suporte caso precise de ajuda.
  </AlertDescription>
```
**Module**: Billing / Payment Method
**Impact**: Users navigating to "Método de Pagamento" see only an informational message telling them to contact support. There is no link to a customer portal, no support ticket flow, and no way to self-serve.
**Fix**: Provide a direct link to the MercadoPago customer portal URL, or implement a "manage payment method" button that calls the payment gateway's portal link API.

---

### H-07: `/dashboard/users` admin nav entry has no page

**Evidence**:
```
src/lib/nav/registrations/admin.nav.ts:28: url: "/dashboard/users"
```
No `src/app/(protected)/dashboard/users/page.tsx` found.
**Module**: Admin
**Impact**: "Usuários" appears in the ADMIN sidebar and leads to a 404.
**Fix**: Create a user management page, or remove the nav entry until implemented.

---

## MEDIUM

### M-01: Wallet history table missing "accented" text in page headers

**Evidence**:
```
src/app/(protected)/settings/wallet/wallet-view.tsx:21: <h2 className="text-lg font-semibold mb-4">Historico</h2>
src/app/(protected)/settings/wallet/wallet-view.tsx:24: description="Saldo e historico de transacoes da sua carteira."
```
Both strings are missing Portuguese diacritics ("Histórico", "histórico de transações").
**Module**: Wallet
**Impact**: Minor display quality issue — visible to all users in this section.
**Fix**: Correct the strings to use proper accented characters.

---

### M-02: Referrals settings page missing diacritics

**Evidence**:
```
src/app/(protected)/settings/referrals/referrals-view.tsx:35: description="Indique amigos e ganhe comissoes por cada pagamento."
src/app/(protected)/settings/referrals/referrals-view.tsx:43: {regenerate.isPending ? "Gerando..." : "Gerar novo codigo"}
```
"comissoes" → "comissões", "codigo" → "código"
**Module**: Referrals
**Impact**: Visible to PATIENT and PROFESSIONAL users.
**Fix**: Correct strings.

---

### M-03: Admin analytics hub missing diacritics

**Evidence**:
```
src/app/admin/analytics/page.tsx:14: description: "Crescimento e distribuicao de usuarios"
src/app/admin/analytics/page.tsx:30: description: "Indicacoes"
src/app/admin/analytics/page.tsx:30: description: "Programa de indicacao e comissoes"
src/app/admin/analytics/page.tsx:35: title: "Assinaturas"
```
"distribuicao" → "distribuição", "Indicacoes" → "Indicações", "indicacao" → "indicação", "comissoes" → "comissões"
**Module**: Admin Analytics
**Impact**: Visible to all admins. Minor quality issue but inconsistent with other pages.
**Fix**: Correct strings.

---

### M-04: Coupon history shows `couponId` as fallback when `couponCode` is null

**Evidence**:
```
src/app/(protected)/settings/coupons/coupons-view.tsx:54:
  {u.couponCode ?? u.couponId}
```
**Module**: Coupons
**Impact**: Users see a UUID as the coupon identifier if `couponCode` is not populated. UUIDs are unreadable to end users.
**Fix**: Either ensure the API always populates `couponCode`, or show a human-readable fallback like "Cupom sem código".

---

### M-05: Check-in page does not prompt unauthenticated professional/receptionist to log in correctly

**Evidence**:
```
src/app/clinics/[id]/checkin/checkin-view.tsx:46-51:
  <a href={`/auth/login?redirect=/clinics/${id}/checkin`}>Entrar</a>
```
The `redirect` query parameter is passed but the login page likely does not consume it (not verified). If `LoginContent` does not read `?redirect=`, users log in and are dropped at the default dashboard instead of returning to the check-in page.
**Module**: Clinics / Check-in
**Impact**: Users who need to check in but are unauthenticated lose context after login.
**Fix**: Verify `LoginContent` reads and applies the `?redirect=` parameter. If not, implement it.

---

### M-06: Wallet admin view uses truncated userId as the row label

**Evidence**:
```
src/app/admin/billing/wallets/wallets-view.tsx:47-51:
  {w.userId.slice(0, 8)}...
```
**Module**: Admin / Wallets
**Impact**: Admin cannot identify which wallet belongs to which user without drilling into the detail page. No email or name is shown.
**Fix**: Add user email or name to the wallet list response (requires API change), or show it via a secondary lookup.

---

### M-07: Voice booking feature lacks error state

**Evidence**:
```
src/app/(protected)/dashboard/appointments/create/page.tsx:18:
  const [voicePreset, setVoicePreset] = useState<VoiceBookingResult | null>(null);
```
`VoiceBookingButton` takes `onResult` but no error or fallback state is passed.
**Module**: Appointments / Create
**Impact**: If voice booking fails (mic permission denied, speech recognition error), the user sees no feedback. The form simply stays empty.
**Fix**: Pass an `onError` callback to `VoiceBookingButton` and show a toast or inline message.

---

### M-08: `professional:apply` permission not shown in PROFESSIONAL role (expected behavior but undocumented)

**Evidence**:
```
src/lib/constants/permissions.ts:63:
  "professional:apply": allow("PATIENT", "ADMIN"),
```
PROFESSIONAL cannot apply again once they have that role. This is correct behavior, but the UI should handle the case where a PATIENT navigates to the apply flow. No "apply to become professional" page was found in the route tree.
**Module**: Professionals
**Impact**: The patient-to-professional upgrade flow has no visible UI entry point from the app routes discovered.
**Fix**: Document or surface this flow (e.g., a CTA in the patient dashboard or settings page).

---

## LOW

### L-01: `not-found.tsx` exists but not customized

**Evidence**: `src/app/not-found.tsx` exists. Content not inspected but given the number of broken nav links, users will encounter it frequently.
**Fix**: Ensure the 404 page has a helpful message and links back to the dashboard or home.

---

### L-02: `dynamic = "force-dynamic"` on most admin and settings pages may hurt performance

**Evidence**: Most `page.tsx` files in `/admin/*` and `/settings/*` include `export const dynamic = "force-dynamic"`. This disables static optimization and SSG/ISR for all these routes.
**Impact**: Slower TTFB on admin and settings routes; no caching benefits.
**Fix**: Evaluate whether each page truly needs force-dynamic. Most billing/analytics pages could use `revalidate: 60` or similar instead.

---

### L-03: No loading skeleton on appointment creation success page

**Evidence**: `src/app/(protected)/dashboard/appointments/create/success/page.tsx` exists but its content was not inspected. If it is a bare page without a proper success state, users may see a blank page after booking.
**Fix**: Confirm the success page has meaningful content and a next-step CTA.

---

### L-04: Orval-generated API client is outdated relative to actual usage

**Evidence**: `src/lib/api/generated/` contains only early-stage models (`appointmentResponseDTO`, `doctorResponseDTO`, basic auth/subscription endpoints). The app uses many endpoints not in the generated client (e.g., `/referrals`, `/wallets`, `/billing/plans`, `/analytics`). These are served by custom hooks in `src/lib/api/[domain]/` or `src/components/*/hooks/`.
**Impact**: The OpenAPI spec and generated client are not synchronized with the full API surface. `make api-sync` would need to be run after a comprehensive spec update.
**Fix**: Regenerate the Orval client after the OpenAPI spec is updated to cover all endpoints.
