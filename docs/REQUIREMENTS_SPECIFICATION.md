# CareSphere HMS — Requirements Specification

## 1. Functional Requirements Matrix (20 Modules)

| Module ID | Module Name | Scope Summary | Priority |
| :--- | :--- | :--- | :--- |
| **MOD-01** | **Administration & Settings** | Hospital profiles, branches, department tariffs, working hours, system audit parameters. | Phase 1 |
| **MOD-02** | **Patient Management** | Unique UHID (`CS-YYYY-XXXXXX`), demographic record, duplicate detection, emergency contacts. | Phase 2 |
| **MOD-03** | **Doctor & Staff Management** | Credentials, duty rosters, department assignments, consultation quotas. | Phase 2 |
| **MOD-04** | **Appointment Management** | Slot calendar, walk-in tokens, clash prevention, no-show and reschedule tracking. | Phase 2 |
| **MOD-05** | **OPD Management** | Queue triage, vital signs, clinical consultation desk, ICD-10 diagnoses, e-prescriptions. | Phase 2 |
| **MOD-06** | **IPD Management** | Bed allocations, ward matrix (100–200 beds), nursing rounds, transfer records, discharge planning. | Phase 3 |
| **MOD-07** | **Emergency Department** | Fast-track registration, Red/Yellow/Green triage categories, STAT resuscitation orders. | Phase 3 |
| **MOD-08** | **Nursing Station** | Patient assignment, Medication Administration Records (MAR), input/output tracking, shift handover. | Phase 3 |
| **MOD-09** | **Laboratory (LIS)** | Barcode accessioning, analyzer result capture, abnormal value alerts, pathologist sign-off. | Phase 4 |
| **MOD-10** | **Radiology (RIS)** | Modality scheduling (X-Ray, USG, CT, MRI), radiologist reporting, DICOM-ready hooks. | Phase 4 |
| **MOD-11** | **Pharmacy Management** | Batch tracking, expiry quarantine, FIFO dispensing, POS billing, low-stock notifications. | Phase 5 |
| **MOD-12** | **Inventory & Procurement** | Medical consumables, Purchase Orders (PO), Goods Receipt Notes (GRN), vendor ledger. | Phase 5 |
| **MOD-13** | **Billing & Cash Counter** | OPD/IPD invoices, advance deposits, GST/tax rules, refunds, UPI/card/cash settlements. | Phase 6 |
| **MOD-14** | **Finance & Accounting** | Daily cash drawer closing, cashier reconciliation, departmental P&L, bank transfers. | Phase 6 |
| **MOD-15** | **Insurance & TPA** | Cashless pre-authorizations, claim dossiers, denial handling, co-pay settlements. | Phase 6 |
| **MOD-16** | **HR & Payroll** | Staff biometric attendance, leave quotas, shift allowances, automated salary slips. | Phase 7 |
| **MOD-17** | **Reports & Analytics** | Bed occupancy %, Average Length of Stay (ALOS), revenue breakdowns, export to PDF/Excel. | Phase 9 |
| **MOD-18** | **Notifications Service** | SMS/WhatsApp appointment reminders, critical lab alerts, discharge notices. | Phase 9 |
| **MOD-19** | **Facilities & Maintenance**| Bio-medical asset calibration, breakdown logs, preventative maintenance schedules. | Phase 7 |
| **MOD-20** | **Audit & Security** | Immutable access logs, login failure lockouts, sensitive health record audit trails. | Phase 1 |

## 2. Non-Functional Requirements (NFR)
- **Availability**: $99.9\%$ uptime for hospital clinical core.
- **Latency**: UI interactions under $150\text{ ms}$; API queries under $250\text{ ms}$ at 95th percentile.
- **Security**: TLS 1.3 encryption in-flight; AES-256 encryption at-rest for patient identifiers.
- **Auditability**: Non-repudiation on all medical records, prescription edits, and billing ledger entries.
