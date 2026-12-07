# Clinics Flow

## Flowchart

```mermaid
flowchart TD
    ClinicsPage[/clinics\nClinicsPageView] --> LoadClinics[useClinicsFilters\nGET /clinics]
    LoadClinics --> FilterBar[ClinicsFilters component]
    LoadClinics --> ViewToggle{View mode}

    ViewToggle -->|list| ClinicCards[Grid of ClinicCards]
    ViewToggle -->|map| ClinicsMap[Leaflet map with clinic markers]

    FilterBar --> SearchInput[Search by name]
    FilterBar --> CityFilter[Filter by city]
    FilterBar --> ViewModeToggle[Toggle list/map]

    ClinicCards --> ClickClinic[Click clinic card] --> ClinicDetail[/clinics/[id]\nClinicDetailContent]
    ClinicsMap --> ClickMarker[Click map marker] --> ClinicDetail

    ClinicDetail --> LoadClinicById[useClinicById\nGET /clinics/:id]
    ClinicDetail --> CheckInButton[Check-in button] --> CheckInPage[/clinics/[id]/checkin\nCheckInView]
    ClinicDetail --> QueueButton[View queue button] --> QueuePage[/clinics/[id]/queue\nClinicQueueView]

    subgraph CheckIn[Check-in Flow]
        CheckInPage --> IsLoggedIn{User authenticated?}
        IsLoggedIn -->|No| LoginPrompt[Show login card with redirect param]
        IsLoggedIn -->|Yes| LoadTodayAppts[usePatientAppointments → filter today, CONFIRMED/PENDING]
        LoadTodayAppts --> NoAppts{Any today?}
        NoAppts -->|No| EmptyState[No appointments card]
        NoAppts -->|Yes| ApptList[List of AppointmentCheckInCard]
        ApptList --> SelectAppt[Patient selects appointment]
        SelectAppt --> TriggerCheckin[POST /appointments/:id/checkin]
    end

    subgraph Queue[Queue Board Flow]
        QueuePage --> LoadQueue[useClinicQueue\nGET /clinics/:id/queue with 30s polling]
        LoadQueue --> GroupByProfessional[Group appointments by professionalId]
        GroupByProfessional --> QueueCards[Grid of QueueCard per professional]
        QueuePage --> CheckInQrSection[QR code for patient check-in URL]
    end
```

## Clinic List Filter States

| Filter | Behavior |
|--------|----------|
| Search by name | Client-side filter on loaded clinic list |
| City filter | Client-side filter |
| Map view | Shows clinics with lat/lng; clinics without coordinates excluded |
| No results | Empty state with "clear filters" button (only shown if total active > 0) |

## Clinic Queue

The queue page (`/clinics/[id]/queue`) is publicly accessible (no auth required). It is designed to be displayed on a waiting room screen. It auto-refreshes every 30 seconds (comment in component).

The queue groups patients by professional. Each `QueueCard` shows the professional's name, specialty, and their ordered list of appointments.

The page also shows a QR code (`CheckInQrSection`) linking to `/clinics/[id]/checkin` so patients can self check-in via mobile.

## States Table

| State | Displayed As |
|-------|-------------|
| Clinics loading | `SuspenseBoundary` skeleton |
| No clinics found | Empty state with filter-clear button |
| Clinic detail loading | `Suspense` skeleton |
| Check-in: not logged in | Card with login button (preserves redirect) |
| Check-in: loading appointments | Spinner |
| Check-in: no today appointments | Informational card |
| Queue: empty | Empty state with icon |
| Queue: loading | `SuspenseBoundary` skeleton |

## Actions Table

| Action | Allowed | Component | API |
|--------|---------|-----------|-----|
| Browse clinics | ALL | `ClinicsPageView` | `GET /clinics` |
| Filter/search clinics | ALL | `ClinicsFilters` | Client-side |
| View clinic detail | ALL | `ClinicDetailContent` | `GET /clinics/:id` |
| Check in to queue | PATIENT (authenticated) | `CheckInView` | `POST /appointments/:id/checkin` |
| View queue board | ALL | `ClinicQueueView` | `GET /clinics/:id/queue` |
| Manage clinic | PROFESSIONAL (own) | `/settings/my-clinic` | `PATCH /clinics/:id` |
