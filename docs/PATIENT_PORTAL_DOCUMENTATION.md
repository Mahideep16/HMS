# CareSphere HMS — Patient Portal Architecture & User Guide

## 1. Overview
The CareSphere Patient Portal (`/patient`) is a secure, patient-facing digital health record and self-service management interface for a 100–200 bed multispeciality hospital. It connects directly with the hospital's internal EMR, Laboratory Information System (LIS), Radiology Information System (RIS), and Cashier Billing modules.

---

## 2. Authentication & Patient Security
- **Authentication Route**: `/patient/login`
- **Registration Route**: `/patient/register`
- **Password Recovery**: `/patient/forgot-password`
- **Unique Hospital Identifier (UHID)**: Every patient receives a unique UHID formatted as `CS-YYYY-XXXXXX`.
- **Session Security**: Session tokens are signed, time-limited (24-hour expiration), and tied to verified UHID credentials.
- **Privacy Boundary**: Patient data is isolated using UHID-specific query boundaries (`where uhid === session.uhid`). A patient can never view another patient's consultations, laboratory reports, or billing records.

---

## 3. Patient Portal Modules

### 3.1. Health Overview (`/patient`)
- Clinical identification banner with blood group, allergies, and emergency contact.
- High-level metric summary cards (Total Consultations, Available Diagnostic Reports, Outstanding Balances, Empanelled Insurance Status).
- Immediate upcoming OPD consultation card with active token number.
- Fast access to recent verified laboratory investigations.

### 3.2. Appointments & Live Queue (`/patient/appointments`)
- Comprehensive consultation history across all hospital departments.
- Live queue token tracking (`T-001`, `E-001`).
- Direct slot rescheduling modal with clash detection against the doctor's duty roster.
- Patient-initiated appointment cancellation with immediate slot release.

### 3.3. Medical Records, Diagnostics & Prescriptions (`/patient/medical-records`)
- **Laboratory Investigation Reports**: View observed test values against biological reference ranges, abnormal panic indicators (`▲`), and pathologist electronic verification notes.
- **Radiology & Imaging Scans**: Inspect anatomical findings and diagnostic impressions signed off by consultant radiologists.
- **Electronic Prescriptions**: Review active medicine courses, exact dosages, and directions for use (synced with the hospital pharmacy).
- Certified PDF export capability for medical reimbursements.

### 3.4. Invoices & Online Payments (`/patient/billing`)
- Itemized hospital bill breakdown (Consultation, ICU Bed Stay, Investigations, Pharmacy).
- TPA cashless insurance status tracking (Star Health, HDFC ERGO pre-authorizations).
- Online payment modal ready for UPI (GPay/PhonePe), Netbanking, and Cards.
- Zero-surcharge official payment receipt downloads.

### 3.5. Notifications & Real-Time Alerts (`/patient/notifications`)
- Omnichannel delivery logs across SMS, WhatsApp, and Email.
- Real-time updates for appointment slot confirmations, doctor arrival reminders, lab report readiness, and billing settlements.

### 3.6. Profile & Insurance Management (`/patient/profile`)
- Immutable clinical identity (Name, DOB, Gender, Blood Group locked for medical safety).
- Self-service editing of residential address, emergency contact phone, and TPA policy numbers.
