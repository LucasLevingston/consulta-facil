# Professionals Flow

## Flowchart

```mermaid
flowchart TD
    Nav[Sidebar: Professionals] --> ProfList[/professionals (not found — nav links to /professionals)]
    Nav2[Default nav] --> |url: /professionals| NoProfListPage[No professionals list page found in src/app/]

    ProfProfile[/professionals/[id]\nProfessionalProfileView] --> LoadProfessional[useProfessional\nGET /professionals/:id]
    ProfProfile --> LoadRatings[useProfessionalRatings\nGET /professionals/:id/ratings]

    LoadProfessional --> HeroCard[ProfessionalHeroCard\nname, specialty, avatar, rating]
    LoadProfessional --> DetailCards[ProfessionalDetailCards\neducation, services, bio, address]
    LoadRatings --> RatingCard[RatingDistributionCard]

    HeroCard --> ScheduleAction{User authenticated?}
    ScheduleAction -->|Yes| CreateAppt[→ /dashboard/appointments/create?professionalid=:id]
    ScheduleAction -->|No| PublicSchedule[Button still shown — redirects to create which may require auth]

    HeroCard --> MessageAction{User authenticated?}
    MessageAction -->|Yes| StartConversation[useStartConversation\nPOST /conversations]
    StartConversation --> MessagesPage[→ /dashboard/messages?c=:conversationId]
    MessageAction -->|No| MessageDisabled[Message button hidden]
```

## Notes on Missing Pages

The nav registry (`default.nav.ts`) registers a "Professionals" link pointing to `/professionals`, but no `src/app/professionals/page.tsx` file exists. This is a **broken navigation link** — clicking "Profissionais" in the sidebar leads to a 404.

The only existing professional page is the individual profile `/professionals/[id]`.

## Professional Profile States

| State | Display |
|-------|---------|
| Loading | `SuspenseBoundary` skeleton |
| Professional not found | Likely 404 from API, error boundary handles |
| No ratings | `RatingDistributionCard` not rendered (conditional) |
| Authenticated user | Schedule and message buttons active |
| Unauthenticated user | Schedule button links to create (may redirect to login); message button hidden |

## Actions Table

| Action | Allowed | Component | API |
|--------|---------|-----------|-----|
| View public profile | ALL | `ProfessionalProfileView` | `GET /professionals/:id` |
| View ratings | ALL | `RatingDistributionCard` | `GET /professionals/:id/ratings` |
| Schedule appointment | AUTH (any) | `ProfessionalHeroCard` → redirect | — |
| Send message | AUTH (any) | `ProfessionalHeroCard` | `POST /conversations` |

## Professional Application Flow

A patient can apply to become a professional. This creates a pending application reviewed by ADMIN.

```mermaid
flowchart TD
    Patient[Logged-in PATIENT] --> ApplyButton[Apply as professional\npermission: professional:apply]
    ApplyButton --> ApplicationForm[Submit professional details]
    ApplicationForm --> PendingStatus[Application status: PENDING]
    PendingStatus --> AdminReview[ADMIN reviews at /admin/requests]
    AdminReview -->|Approve| RoleChanged[User role set to PROFESSIONAL]
    AdminReview -->|Reject| Rejected[Application rejected]
```
