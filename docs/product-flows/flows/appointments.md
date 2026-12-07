# Appointments Flow

## Flowchart

```mermaid
flowchart TD
    AppList[/dashboard/appointments\nAppointmentsView] --> RoleSwitch{User role}
    RoleSwitch -->|PATIENT| PatientList[usePatientAppointments]
    RoleSwitch -->|PROFESSIONAL| ProfessionalList[useProfessionalAppointments]
    RoleSwitch -->|ADMIN| AdminList[useAllAdminAppointments]

    AppList --> ClickCreate[Click Agendar] --> CreatePage[/dashboard/appointments/create\nCreateAppointment]
    AppList --> ClickItem[Click appointment row] --> DetailPage[/dashboard/appointments/[id]\nAppointmentDetailView]

    subgraph Create[Create Appointment Flow]
        CreatePage --> VoiceOpt[Optional: VoiceBookingButton\npre-fills form via voice]
        CreatePage --> AppForm[AppointmentForm]
        AppForm --> SelectProfessional[Select professional]
        SelectProfessional --> SelectService[Select service]
        SelectService --> SelectDateTime[Select date + time slot]
        SelectDateTime --> SubmitCreate[Submit]
        SubmitCreate --> CreateSuccess{API success?}
        CreateSuccess -->|Yes| SuccessPage[/dashboard/appointments/create/success]
        CreateSuccess -->|No| CreateError[Inline error or toast]
    end

    subgraph Detail[Appointment Detail Flow]
        DetailPage --> ViewInfo[View appointment info\nstatus, professional, service, date]
        ViewInfo --> RoleActions{Role}
        RoleActions -->|PATIENT| PatientActions[Rate, Cancel, View notes]
        RoleActions -->|PROFESSIONAL| ProfActions[Confirm, Complete, Add clinical note, Save anamnesis]
        RoleActions -->|ADMIN| AdminActions[All actions + Delete]

        PatientActions --> Cancel[Cancel appointment]
        PatientActions --> Rate[Rate professional]
        ProfActions --> Complete[Mark complete]
        ProfActions --> AddNote[Add clinical note]
        ProfActions --> Anamnesis[Fill anamnesis form]
    end
```

## Appointment Status State Machine

```mermaid
stateDiagram-v2
    [*] --> PENDING: Patient schedules
    PENDING --> CONFIRMED: Professional confirms
    PENDING --> CANCELLED: Patient or Admin cancels
    CONFIRMED --> CHECKED_IN: Patient/Receptionist checks in
    CONFIRMED --> CANCELLED: Patient cancels (before cutoff)
    CHECKED_IN --> COMPLETED: Professional completes
    COMPLETED --> [*]
    CANCELLED --> [*]
```

## Actions Table

| Action | Allowed Roles | Component | API | Validation |
|--------|--------------|-----------|-----|------------|
| List appointments | PATIENT / PROFESSIONAL / ADMIN | `AppointmentsView` | `GET /appointments` | — |
| Create appointment | PATIENT / PROFESSIONAL | `AppointmentForm` | `POST /appointments` | Select professional, service, slot |
| View detail | PATIENT / PROFESSIONAL / ADMIN | `AppointmentDetail` | `GET /appointments/:id` | Ownership check |
| Confirm | PROFESSIONAL / ADMIN | `AppointmentDetail` action | `PATCH /appointments/:id/confirm` | Status must be PENDING |
| Complete | PROFESSIONAL / ADMIN | `AppointmentDetail` action | `PATCH /appointments/:id/complete` | Status must be CONFIRMED or CHECKED_IN |
| Cancel | PATIENT (own) / ADMIN | `AppointmentDetail` action | `DELETE /appointments/:id` | Ownership check; status not COMPLETED |
| Rate | PATIENT | Rating component | `POST /appointments/:id/rating` | Status must be COMPLETED |
| Check-in | PROFESSIONAL / ADMIN / RECEPTIONIST | `AppointmentCheckInCard` / queue | `POST /appointments/:id/checkin` | Status must be CONFIRMED; date = today |
| Save anamnesis | PATIENT / PROFESSIONAL / ADMIN | Anamnesis form in detail | `PATCH /appointments/:id/anamnesis` | — |
| Save clinical note | PROFESSIONAL / ADMIN | Clinical note form in detail | `POST /appointments/:id/clinical-notes` | — |
| Delete | ADMIN | Detail action | `DELETE /appointments/:id` (admin) | — |
| Voice booking | PATIENT / PROFESSIONAL | `VoiceBookingButton` | Speech-to-text → pre-fills `AppointmentForm` | — |

## Error States

| Error | Displayed As |
|-------|-------------|
| No appointments | Empty state via `AppointmentsDashboard` |
| Loading | `QueryBoundary` skeleton |
| API error | `QueryBoundary` error state |
| Slot unavailable | Form validation error on submit |
| Cancel after cutoff | API error surfaced as toast |
| Duplicate booking | API 409 error |
