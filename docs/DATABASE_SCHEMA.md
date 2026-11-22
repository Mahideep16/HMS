# CareSphere HMS — Database Schema Specification

## 1. Relational Entity-Relationship Design (PostgreSQL)

CareSphere's persistence model is organized into normalized tables with strict referential integrity, foreign key constraints, indexes, and audit timestamps (`created_at`, `updated_at`, `is_deleted`).

```mermaid
erDiagram
    HOSPITAL_BRANCH ||--o{ DEPARTMENT : has
    DEPARTMENT ||--o{ DOCTOR : employs
    USER ||--o{ USER_ROLE : assigned
    PATIENT ||--o{ APPOINTMENT : books
    PATIENT ||--o{ ADMISSION : admitted
    PATIENT ||--o{ INVOICE : billed
    DOCTOR ||--o{ APPOINTMENT : attends
    DOCTOR ||--o{ CONSULTATION : conducts
    CONSULTATION ||--o{ PRESCRIPTION : issues
    CONSULTATION ||--o{ LAB_ORDER : requests
    WARD ||--o{ ROOM : contains
    ROOM ||--o{ BED : contains
    ADMISSION ||--o| BED : allocates
    PRESCRIPTION ||--o{ PRESCRIPTION_ITEM : specifies
    LAB_ORDER ||--o{ LAB_SAMPLE : collects
    INVOICE ||--o{ INVOICE_ITEM : items
    INVOICE ||--o{ PAYMENT : settles
```

## 2. Core Relational Entities

### `patients`
- `id`: UUID (Primary Key)
- `uhid`: VARCHAR(20) UNIQUE NOT NULL (Indexed, e.g. `CS-2026-000101`)
- `first_name`: VARCHAR(100) NOT NULL
- `last_name`: VARCHAR(100) NOT NULL
- `dob`: DATE NOT NULL
- `gender`: VARCHAR(10) NOT NULL
- `phone`: VARCHAR(15) NOT NULL (Indexed)
- `email`: VARCHAR(100)
- `blood_group`: VARCHAR(5)
- `address`: TEXT
- `emergency_contact_name`: VARCHAR(100)
- `emergency_contact_phone`: VARCHAR(15)
- `is_deleted`: BOOLEAN DEFAULT FALSE
- `created_at`: TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP

### `appointments`
- `id`: UUID (Primary Key)
- `appointment_number`: VARCHAR(30) UNIQUE NOT NULL
- `patient_id`: UUID REFERENCES patients(id)
- `doctor_id`: UUID REFERENCES doctors(id)
- `department_id`: UUID REFERENCES departments(id)
- `appointment_date`: DATE NOT NULL (Indexed)
- `slot_time`: TIME NOT NULL
- `token_number`: VARCHAR(10) NOT NULL
- `status`: VARCHAR(20) NOT NULL (scheduled, checked_in, in_consultation, completed, cancelled, no_show)
- `type`: VARCHAR(20) NOT NULL (new, follow_up, emergency)

### `beds` & `bed_allocations`
- `id`: UUID (Primary Key)
- `ward_id`: UUID REFERENCES wards(id)
- `bed_number`: VARCHAR(20) NOT NULL
- `bed_type`: VARCHAR(30) NOT NULL (general, icu, pediatric, maternity, private_ac)
- `status`: VARCHAR(20) NOT NULL (vacant, occupied, maintenance, reserved)
- `daily_tariff`: NUMERIC(10,2) NOT NULL
