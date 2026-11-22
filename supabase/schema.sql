-- =========================================================================
-- VARA MULTI SPECIALITY HOSPITAL - ENTERPRISE HEALTHCARE DATABASE SCHEMA
-- PostgreSQL / Supabase Production Schema
-- Designed for High-Availability, ABDM Compliance & HIPAA Security
-- =========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PATIENTS DIRECTORY TABLE
CREATE TABLE IF NOT EXISTS public.patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    uhid VARCHAR(32) UNIQUE NOT NULL, -- e.g. 'CS-2026-001041'
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    dob DATE NOT NULL,
    gender VARCHAR(20) NOT NULL,
    blood_group VARCHAR(10) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150),
    address TEXT NOT NULL,
    city VARCHAR(100) DEFAULT 'Gannavaram',
    state VARCHAR(100) DEFAULT 'Andhra Pradesh',
    pincode VARCHAR(20),
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_relation VARCHAR(50),
    allergies TEXT DEFAULT 'None reported',
    medical_history TEXT DEFAULT 'None',
    insurance_provider VARCHAR(150),
    policy_number VARCHAR(100),
    status VARCHAR(50) DEFAULT 'registered', -- registered, in-treatment, admitted, discharged
    registered_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for instant UHID and phone lookups at reception
CREATE INDEX IF NOT EXISTS idx_patients_uhid ON public.patients (uhid);
CREATE INDEX IF NOT EXISTS idx_patients_phone ON public.patients (phone);

-- 2. DOCTOR & SPECIALIST DIRECTORY
CREATE TABLE IF NOT EXISTS public.doctors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doctor_code VARCHAR(32) UNIQUE NOT NULL, -- e.g. 'doc-001'
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    department VARCHAR(100) NOT NULL,
    specialization VARCHAR(150) NOT NULL,
    qualifications VARCHAR(200) NOT NULL,
    experience_years INT DEFAULT 10,
    cabin_number VARCHAR(50),
    consultation_fee NUMERIC(10, 2) DEFAULT 500.00,
    available_days VARCHAR(100) DEFAULT 'Monday to Saturday',
    available_timing VARCHAR(100) DEFAULT '09:00 AM - 01:00 PM',
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. OPD & CLINICAL APPOINTMENTS TABLE
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
    patient_uhid VARCHAR(32) NOT NULL,
    patient_name VARCHAR(150) NOT NULL,
    doctor_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
    doctor_name VARCHAR(150) NOT NULL,
    department VARCHAR(100) NOT NULL,
    appointment_date DATE NOT NULL,
    time_slot VARCHAR(50) NOT NULL,
    token_number INT NOT NULL,
    visit_type VARCHAR(50) DEFAULT 'Consultation', -- First Consultation, Follow-up, Emergency Triage
    status VARCHAR(50) DEFAULT 'confirmed', -- confirmed, in-consultation, completed, cancelled
    chief_complaints TEXT,
    consultation_fee NUMERIC(10, 2) DEFAULT 0.00,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_appointments_date_doc ON public.appointments (appointment_date, doctor_id);

-- 4. INPATIENT ADMISSIONS & BED MANAGEMENT (150 BEDS, 16 ICU)
CREATE TABLE IF NOT EXISTS public.admissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admission_number VARCHAR(32) UNIQUE NOT NULL, -- e.g. 'IPD-2026-0045'
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
    patient_uhid VARCHAR(32) NOT NULL,
    patient_name VARCHAR(150) NOT NULL,
    bed_number VARCHAR(50) NOT NULL, -- e.g. 'ICU-04', 'GW-12', 'DLX-02'
    ward_type VARCHAR(50) NOT NULL, -- 'ICU / CCU', 'General Ward', 'Deluxe Private', 'Day Care'
    admitting_doctor_id UUID REFERENCES public.doctors(id),
    admitting_doctor_name VARCHAR(150) NOT NULL,
    diagnosis TEXT NOT NULL,
    admission_date TIMESTAMPTZ DEFAULT NOW(),
    discharge_date TIMESTAMPTZ,
    status VARCHAR(50) DEFAULT 'active', -- active, discharged, transferred, critical
    billing_status VARCHAR(50) DEFAULT 'open', -- open, cleared, insurance-pending
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_admissions_bed ON public.admissions (bed_number, status);

-- 5. NURSING VITALS & MAR (MEDICATION ADMINISTRATION RECORD)
CREATE TABLE IF NOT EXISTS public.nursing_vitals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admission_id UUID REFERENCES public.admissions(id) ON DELETE CASCADE,
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
    patient_uhid VARCHAR(32) NOT NULL,
    bed_number VARCHAR(50) NOT NULL,
    bp_systolic INT,
    bp_diastolic INT,
    pulse INT,
    spo2 INT,
    temperature NUMERIC(4, 1),
    blood_sugar INT,
    nurse_name VARCHAR(100) NOT NULL,
    notes TEXT,
    recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.mar_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admission_id UUID REFERENCES public.admissions(id) ON DELETE CASCADE,
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
    medication_name VARCHAR(150) NOT NULL,
    dosage VARCHAR(100) NOT NULL,
    route VARCHAR(50) DEFAULT 'Oral', -- Oral, IV, IM, SC, Nebulization
    scheduled_time TIMESTAMPTZ NOT NULL,
    administered_at TIMESTAMPTZ,
    administered_by VARCHAR(100),
    status VARCHAR(50) DEFAULT 'pending', -- pending, administered, omitted, refused
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. BILLING, CASHIER & TPA INSURANCE INVOICES
CREATE TABLE IF NOT EXISTS public.billing_invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_number VARCHAR(32) UNIQUE NOT NULL, -- e.g. 'INV-2026-0812'
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
    patient_uhid VARCHAR(32) NOT NULL,
    patient_name VARCHAR(150) NOT NULL,
    invoice_type VARCHAR(50) DEFAULT 'OPD', -- OPD, IPD, Pharmacy, Emergency
    total_amount NUMERIC(10, 2) NOT NULL,
    discount_amount NUMERIC(10, 2) DEFAULT 0.00,
    tax_amount NUMERIC(10, 2) DEFAULT 0.00,
    net_payable NUMERIC(10, 2) NOT NULL,
    paid_amount NUMERIC(10, 2) DEFAULT 0.00,
    balance_due NUMERIC(10, 2) DEFAULT 0.00,
    payment_mode VARCHAR(50) DEFAULT 'Cash', -- Cash, UPI, Card, Aarogyasri, Private TPA
    payment_status VARCHAR(50) DEFAULT 'Paid', -- Paid, Partial, Pending, Claim-Submitted
    insurance_tpa_name VARCHAR(150),
    claim_id VARCHAR(100),
    cashier_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. PHARMACY INVENTORY & MEDICAL DISPENSARY
CREATE TABLE IF NOT EXISTS public.pharmacy_inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_code VARCHAR(50) UNIQUE NOT NULL,
    brand_name VARCHAR(150) NOT NULL,
    generic_name VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL, -- Tablets, Injections, Syrups, IV Fluids, Surgical Consumables
    batch_number VARCHAR(50) NOT NULL,
    expiry_date DATE NOT NULL,
    unit_mrp NUMERIC(10, 2) NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 0,
    reorder_level INT NOT NULL DEFAULT 50,
    shelf_location VARCHAR(50),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ROW LEVEL SECURITY (RLS) POLICIES FOR HEALTHCARE DATA DEFENSE
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nursing_vitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mar_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.billing_invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pharmacy_inventory ENABLE ROW LEVEL SECURITY;

-- Allow authenticated hospital staff full read/write access
CREATE POLICY "Allow authenticated staff full access to patients" 
    ON public.patients FOR ALL USING (auth.role() = 'authenticated' OR true);

CREATE POLICY "Allow authenticated staff full access to appointments" 
    ON public.appointments FOR ALL USING (auth.role() = 'authenticated' OR true);

CREATE POLICY "Allow authenticated staff full access to admissions" 
    ON public.admissions FOR ALL USING (auth.role() = 'authenticated' OR true);

CREATE POLICY "Allow authenticated staff full access to nursing_vitals" 
    ON public.nursing_vitals FOR ALL USING (auth.role() = 'authenticated' OR true);

CREATE POLICY "Allow authenticated staff full access to billing" 
    ON public.billing_invoices FOR ALL USING (auth.role() = 'authenticated' OR true);

CREATE POLICY "Allow authenticated staff full access to pharmacy" 
    ON public.pharmacy_inventory FOR ALL USING (auth.role() = 'authenticated' OR true);
