# User Roles & Permissions

Source: `src/lib/constants/permissions.ts`, `src/utils/constants/settings-links.ts`, `src/lib/nav/registrations/`

## Role Definitions

| Role | Description | How assigned |
|------|-------------|--------------|
| `PATIENT` | Default role for new registrations | Assigned on register |
| `PROFESSIONAL` | Healthcare provider (psychologist, nutritionist, physician, dentist, etc.) | ADMIN approves a professional application; role set on backend |
| `ADMIN` | Platform superuser | Manual assignment |
| `RECEPTIONIST` | Clinic front-desk staff with limited appointment access | Manual assignment |

## Role Hierarchy

```mermaid
graph TD
    ADMIN -->|can do everything| PROFESSIONAL
    ADMIN -->|can do everything| PATIENT
    ADMIN -->|can do everything| RECEPTIONIST
    PROFESSIONAL -->|subset of ADMIN| own_patients[Own patients, own appointments, own clinic]
    PATIENT -->|subset of PROFESSIONAL| own_appointments[Own appointments, own profile]
    RECEPTIONIST -->|limited access| reception[Reception panel, view appointments, check-in]
```

## Navigation by Role

### PATIENT

Sidebar groups (from `src/lib/nav/registrations/patient.nav.ts` + `default.nav.ts`):

- **Home**: Dashboard, Professionals, Clinics
- **Consultas**: Minhas Consultas, Agendar Consulta, Solicitações, Exames, Dependentes, Mensagens

Settings sidebar links (from `SETTINGS_LINKS`):
- Meu perfil, Tema, Carteira, Indicações, Cupons, Assinatura

### PROFESSIONAL

Sidebar groups (from `src/lib/nav/registrations/professional.nav.ts` + `professional-financial.nav.ts`):

- **Home**: Dashboard, Professionals, Clinics
- **Consultas**: Consultas, Agendar Consulta
- **Pacientes**: Pacientes, Mensagens
- **Procedimentos**: Meus Serviços, Solicitações, Exames
- **Clínica**: Minha Clínica, Horários
- **Financeiro**: Financeiro, Pagamentos, Analytics

Settings sidebar links:
- Meu perfil, Tema, Horários, Minha Clínica, Serviços, Carteira, Indicações, Cupons, Assinatura, Plano da Clínica

### ADMIN

Sidebar groups (from `src/lib/nav/registrations/admin.nav.ts`):

- **Home**: Dashboard, Professionals, Clinics
- **Administração**: Consultas, Pacientes, Usuários, Pagamentos, Admin Dashboard
- **Procedimentos**: Meus Serviços, Solicitações
- **Conta**: Meu Perfil, Configurações

Admin panel (`/admin/*`) is an entirely separate section not in the sidebar.

### RECEPTIONIST

Sidebar groups (from `src/lib/nav/registrations/receptionist.nav.ts`):

- **Home**: Dashboard, Professionals, Clinics
- **Recepção**: Painel de Recepção, Consultas, Pacientes

Note: `/dashboard/reception` is listed in nav but no corresponding page file was found in `src/app/`.

## Detailed Permission Map

Source: `PERMISSIONS` constant in `src/lib/constants/permissions.ts`.

### Appointment Permissions

| Permission | PATIENT | PROFESSIONAL | ADMIN | RECEPTIONIST |
|------------|---------|--------------|-------|--------------|
| `appointment:schedule` | Yes | No | No | No |
| `appointment:view:patient` | Yes | No | Yes | No |
| `appointment:view:professional` | No | Yes | Yes | No |
| `appointment:view:own` | Yes (own) | Yes (own) | Yes | No |
| `appointment:cancel:own` | Yes (own) | No | Yes | No |
| `appointment:reschedule:own` | Yes (own) | Yes (own) | Yes | No |
| `appointment:confirm` | No | Yes | Yes | No |
| `appointment:complete` | No | Yes | Yes | No |
| `appointment:rate` | Yes | No | No | No |
| `appointment:checkin` | No | Yes | Yes | Yes |
| `appointment:delete` | No | No | Yes | No |
| `appointment:set_modality` | No | Yes | Yes | No |
| `appointment:queue` | No | Yes | Yes | Yes |
| `appointment:anamnesis:save` | Yes | Yes | Yes | No |
| `appointment:clinical_note:save` | No | Yes | Yes | No |
| `clinical-note:edit:own` | No | Yes (own) | Yes | No |
| `clinical-note:view:own` | Yes (own) | Yes (own) | Yes | No |

### Other Permissions

| Permission | PATIENT | PROFESSIONAL | ADMIN | RECEPTIONIST |
|------------|---------|--------------|-------|--------------|
| `clinic:manage` | No | Yes | Yes | No |
| `clinic:manage:own` | No | Yes (own) | Yes | No |
| `professional:apply` | Yes | No | Yes | No |
| `professional:manage` | No | Yes | Yes | No |
| `professional:approve` | No | No | Yes | No |
| `patient:profile:view` | No | Yes | Yes | No |
| `patient:profile:manage` | Yes | No | No | No |
| `schedule:manage` | No | Yes | No | No |
| `services:manage` | No | Yes | Yes | No |
| `exam:manage` | No | Yes | Yes | No |
| `exam:view` | Yes | Yes | Yes | No |
| `exam:review:patient` | Yes | No | No | No |
| `procedure:manage` | No | Yes | Yes | No |
| `procedure:review:patient` | Yes | No | No | No |
| `billing:view` | Yes | Yes | No | No |
| `billing:clinic` | No | Yes | Yes | No |
| `reception:access` | No | Yes | Yes | Yes |
| `admin:access` | No | No | Yes | No |

## Ownership Rules

The `allowOwn` rule is applied to ownership-sensitive permissions. The rule:
1. Rejects the action if the role is not in the allowed list
2. If role is `ADMIN`, bypasses ownership check (always allowed)
3. If `attrs.ownerId` is not set, allows the action (no owner to check against)
4. Otherwise, requires `attrs.ownerId === attrs.userId`

Permissions using ownership check: `appointment:view:own`, `appointment:cancel:own`, `appointment:reschedule:own`, `clinic:manage:own`, `clinical-note:edit:own`, `clinical-note:view:own`
