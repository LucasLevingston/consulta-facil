# Auth Flow

## Flowchart

```mermaid
flowchart TD
    Start([User arrives unauthenticated]) --> AuthChoice{Auth path}

    AuthChoice --> Login[/auth/login\nLoginContent]
    AuthChoice --> Register[/auth/register\nRegisterView]
    AuthChoice --> MagicLink[/auth/magic-link\nMagicLinkRequestContent]
    AuthChoice --> ForgotPW[/auth/forgot-password\nForgotPasswordContent]

    Login --> |Email + password| PostLogin{Success?}
    PostLogin -->|Yes| LoadUser[loadUser via /users/me]
    LoadUser --> Dashboard[/dashboard/appointments]
    PostLogin -->|401| LoginError[Show inline error]

    Login --> GoogleOAuth[Google Sign-In button]
    GoogleOAuth --> GoogleCallback[/auth/google-callback]
    GoogleCallback --> |token in URL params| SetAuth[setAuth → loadUser]
    SetAuth --> Dashboard

    Register --> |name, email, password, CPF| PostRegister{Success?}
    PostRegister -->|Yes| AutoLogin[Auto-login with same creds]
    AutoLogin --> CompleteProfile[/auth/complete-profile\nPatientDetailsForm]
    CompleteProfile --> Dashboard
    PostRegister -->|Error| RegisterError[Toast error]

    MagicLink --> |Submit email| MagicLinkSent[/auth/magic-link\nEmail sent confirmation]
    MagicLinkSent --> |Click link in email| VerifyPage[/auth/magic-link/verify\nVerifyContent]
    VerifyPage --> |Token valid| SetAuth
    VerifyPage --> |Token invalid/expired| VerifyError[Error state shown]

    ForgotPW --> |Submit email| ForgotSent[Email sent confirmation\nAuthEmailSentConfirmation]
    ForgotSent --> |Click link in email| ResetPW[/auth/reset-password]
    ResetPW --> |New password + token| PostReset{Success?}
    PostReset -->|Yes| Login
    PostReset -->|Invalid token| ResetError[ResetPasswordInvalidLink shown]
```

## State Table

| State | Description | Trigger |
|-------|-------------|---------|
| Unauthenticated | No token in localStorage | Initial load, logout |
| Loading | `isLoading: true` in `useAuthStore` | API call in flight |
| Authenticated | Token set, `user` populated from `/users/me` | Successful login/register |
| Profile incomplete | Authenticated but no patient profile | Post-register redirect to `/auth/complete-profile` |
| Token expired | `/users/me` returns 401 | `useUserStore.loadUser` clears state |

## Actions

| Action | Component | API Endpoint | Validation |
|--------|-----------|--------------|------------|
| Login | `LoginContent` | `POST /auth/login` | Zod: `loginSchema` (email, min-length password) |
| Register | `RegisterView` | `POST /auth/register` | Zod: `registerSchema` (name, email, password, CPF) |
| Forgot password | `ForgotPasswordContent` | `POST /auth/forgot-password` | Zod: `emailSchema` |
| Reset password | `ResetPasswordContent` | `POST /auth/reset-password` | Zod: `resetPasswordSchema` |
| Magic link request | `MagicLinkRequestContent` | `POST /auth/magic-link` | Zod: `emailSchema` |
| Magic link verify | `VerifyContent` | `GET /auth/magic-link/verify?token=` | Automatic on mount |
| Google OAuth | `GoogleCallbackContent` | Google GIS + `POST /auth/google` | Automatic |
| Logout | `SidebarUserDropdown` | Clears token from localStorage | — |

## Error States

| Error | Displayed As |
|-------|-------------|
| Wrong password | Inline form error (toast.error) |
| Email not found | Inline form error |
| Invalid/expired magic link | `VerifyStatusIcon` with error state |
| Invalid/expired reset token | `ResetPasswordInvalidLink` full-page component |
| Registration conflict (email exists) | Toast error |
| Network failure | Toast error |

## Validation Rules

- Email: valid email format
- Password: minimum length enforced by Zod schema (actual minimum defined in `loginSchema`)
- CPF: Zod `registerSchema` (format validation expected but not inspected in detail)
- Registration: auto-login after successful register; password is not stored client-side after auto-login
