# CareSphere HMS — Project Overview

## 1. Executive Summary
**CareSphere** is an enterprise-grade Hospital Management System (HMS) architected for a commercial 100–200 bed multispeciality hospital in a Tier-2 Indian city. It manages the complete hospital lifecycle:
$$\text{Patient Registration} \rightarrow \text{Appointment} \rightarrow \text{Consultation} \rightarrow \text{Diagnosis} \rightarrow \text{Lab/Radiology} \rightarrow \text{Pharmacy} \rightarrow \text{Admission} \rightarrow \text{Treatment} \rightarrow \text{Discharge} \rightarrow \text{Billing} \rightarrow \text{Payment} \rightarrow \text{Follow-up}$$

## 2. Integrated Application Boundaries
1. **Public Hospital Website**: Multi-department public information, doctor schedules, health packages, and online appointment booking.
2. **Patient Portal**: Secure access to personal clinical records, upcoming appointments, prescriptions, diagnostic lab reports, and tax receipts.
3. **Internal Hospital Management System**: High-performance, role-restricted clinical and administrative suite for Doctors, Nurses, Receptionists, Cashiers, Lab Technicians, Pharmacists, and Administrators.

## 3. Core Target Metrics
- **Hospital Capacity**: 100–200 Beds (General Ward, ICU, Pediatric, Maternity, Surgical).
- **Specialities**: 12+ Departments (Cardiology, Orthopedics, Pediatrics, General Medicine, ENT, Gynecology, Neurology, Oncology, Dermatology, Ophthalmology, Radiology, Pathology).
- **Daily Footfall Capacity**: 500+ Outpatients, 50+ Emergency Triage, 30+ Daily Inpatient Admissions.
- **Concurrent Users**: 100+ active clinical and administrative terminals.

## 4. Key Design Tenets
- **Data Integrity**: Acid-compliant relational database design in PostgreSQL with transactions, foreign key constraints, and soft deletion.
- **Clinical Accessibility**: Fresh Light Green theme (`#167D55`, `#105B3E`, `#E8F5EC`, `#F3FAF5`) providing high contrast, low visual fatigue for 24/7 hospital staff shifts.
- **Strict Compliance**: Architectural alignment with Indian Digital Personal Data Protection (DPDP) Act, Clinical Establishments Act, and ABDM (Ayushman Bharat Digital Mission) interoperability standards.
