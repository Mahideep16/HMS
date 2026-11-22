# CareSphere HMS — REST API Specification (`/api/v1/`)

## 1. Global API Standards
- **Base URL**: `/api/v1/`
- **Format**: JSON (`Content-Type: application/json`)
- **Authentication**: `Cookie: sessionid=...` or `Authorization: Bearer <JWT>`
- **CSRF Token**: Header `X-CSRFToken` required for all state-mutating requests (`POST`, `PUT`, `PATCH`, `DELETE`).
- **Pagination**: Envelope response with `count`, `next`, `previous`, `results`.

## 2. API Endpoints Map

### Authentication & Sessions (`/api/v1/auth/`)
- `POST /api/v1/auth/login/` — Authenticate credentials, issue secure cookie.
- `POST /api/v1/auth/logout/` — Destroy session, invalidate tokens.
- `GET /api/v1/auth/me/` — Retrieve authenticated user profile, branch, and permission set.
- `POST /api/v1/auth/refresh/` — Refresh access token.

### Patient Registry (`/api/v1/patients/`)
- `GET /api/v1/patients/` — Filterable patient registry search (by UHID, phone, name).
- `POST /api/v1/patients/` — Register new patient, generate unique UHID.
- `GET /api/v1/patients/{id}/` — Comprehensive patient master record.
- `PUT /api/v1/patients/{id}/` — Update demographic and contact info.
- `GET /api/v1/patients/{id}/timeline/` — Patient clinical visit history.

### Appointments & Queue (`/api/v1/appointments/`)
- `GET /api/v1/appointments/` — List appointments by date, doctor, or department.
- `POST /api/v1/appointments/` — Book slot, assign queue token, prevent double booking.
- `PATCH /api/v1/appointments/{id}/status/` — Transition status (`checked_in`, `in_consultation`, `completed`).
- `GET /api/v1/appointments/queue/` — Real-time OPD waiting queue for display boards.

### Inpatient & Bed Census (`/api/v1/ipd/`)
- `GET /api/v1/ipd/beds/` — Live bed census matrix by ward.
- `POST /api/v1/ipd/admissions/` — Admit patient, allocate bed, record admitting doctor.
- `POST /api/v1/ipd/transfers/` — Transfer patient between wards/beds.
- `POST /api/v1/ipd/discharge/` — Initiate discharge approval workflow.

### Billing & Cashier (`/api/v1/billing/`)
- `GET /api/v1/billing/invoices/` — Invoices list with payment status filters.
- `POST /api/v1/billing/invoices/` — Generate consolidated invoice.
- `POST /api/v1/billing/payments/` — Record cash/UPI/card payment transaction.
- `GET /api/v1/billing/reports/daily-closing/` — Cashier shift reconciliation report.
