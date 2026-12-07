# Settings Flow

## Settings Layout

The `/settings/*` section uses a sidebar layout (`src/app/(protected)/settings/layout.tsx`) with `SettingsSidebar`. The sidebar renders only the links applicable to the current user's role (filtered by `SETTINGS_LINKS[n].roles`).

```mermaid
flowchart TD
    SettingsRoot[/settings\nSettingsPageView] --> AvatarSection[AvatarUpload card]
    SettingsRoot --> NotificationCard[NotificationPreferencesCard]
    SettingsRoot --> RoleSwitch{isProfessional?}
    RoleSwitch -->|Yes| ProfFields[ProfessionalSettingsFields]
    RoleSwitch -->|No| PatientFields[PatientSettingsFields]
```

## Patient Profile Settings

Fields rendered by `PatientSettingsFields`:

| Section | Component | API |
|---------|-----------|-----|
| Personal info | `PatientDetailsForm` (edit mode) | `PATCH /users/me` |
| Medical/health info | `MedicalHealthForm` | `PATCH /patients/:id/health` |
| Emergency contacts | `EmergencyContactList` | `GET/POST/DELETE /patients/:id/emergency-contacts` |
| Vaccines | `VaccineList` | `GET/POST/DELETE /patients/:id/vaccines` |
| Document photos | `DocumentPhotoGrid` | `GET/POST/DELETE /patients/:id/documents` |

## Professional Profile Settings

Fields rendered by `ProfessionalSettingsFields`:

| Section | Component | API |
|---------|-----------|-----|
| Personal info | `ProfessionalDetailsForm` (edit mode) | `PATCH /users/me` |
| Bio | `BioForm` | `PATCH /professionals/:id` |
| Social links | `SocialLinksForm` | `PATCH /professionals/:id` |
| Council info (CRM/CRO) | `CouncilForm` | `PATCH /professionals/:id` |
| Address | `AddressForm` | `PATCH /professionals/:id` |
| Education | `EducationList` | `GET/POST/DELETE /professionals/:id/education` |
| Experience | `ExperienceList` | `GET/POST/DELETE /professionals/:id/experience` |
| Certificates | `CertificateList` | `GET/POST/DELETE /professionals/:id/certificates` |

Note: `ProfessionalSettingsFields` conditionally renders sections based on the `profile` prop being non-null. If the professional profile has not been created yet, only `ProfessionalDetailsForm` is shown.

## Working Hours (Schedule)

Route: `/settings/schedule` (PROFESSIONAL only)

No view component was directly inspected, but the nav entry exists and is role-gated to PROFESSIONAL in `SETTINGS_LINKS`.

## My Clinic

```mermaid
flowchart TD
    MyClinicPage[/settings/my-clinic\nMyClinicContent] --> LoadClinic[GET /clinics/my or similar]
    LoadClinic --> ClinicExists{Clinic exists?}
    ClinicExists -->|Yes| ClinicForm[Edit clinic form\nname, description, address, logo, lat/lng]
    ClinicExists -->|No| CreateClinic[Create clinic form]
    ClinicForm --> SaveClinic[PATCH /clinics/:id]
    CreateClinic --> PostClinic[POST /clinics]
```

## Services

Route: `/settings/services` (PROFESSIONAL only)

Allows professionals to define their offered services/procedures. No detailed inspection was performed on the view component.

## Notifications

`NotificationPreferencesCard` appears on the main `/settings` page for all roles. It allows toggling notification preferences.

## Theme

```mermaid
flowchart TD
    ThemePage[/settings/theme\nThemePage] --> ThemeForm[ThemeForm\nlight/dark/system selector]
    ThemeForm --> |Change| SetTheme[Applies CSS class to :root\nLocal preference, no API call]
```

## Settings Sidebar Links by Role

| Link | URL | PATIENT | PROFESSIONAL | ADMIN |
|------|-----|---------|--------------|-------|
| Meu perfil | `/settings` | Yes | Yes | Yes |
| Tema | `/settings/theme` | Yes | Yes | Yes |
| Horários | `/settings/schedule` | No | Yes | No |
| Minha Clínica | `/settings/my-clinic` | No | Yes | No |
| Serviços | `/settings/services` | No | Yes | No |
| Carteira | `/settings/wallet` | Yes | Yes | No |
| Indicações | `/settings/referrals` | Yes | Yes | No |
| Cupons | `/settings/coupons` | Yes | Yes | No |
| Assinatura | `/settings/billing` | Yes | Yes | No |
| Plano da Clínica | `/settings/billing/clinic` | No | Yes | Yes |
