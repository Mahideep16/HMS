'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Printer,
  Calendar,
  FileText,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  checkDuplicatePatient,
  registerNewPatient,
} from '@/lib/patient-service';
import type { Patient } from '@/lib/types';

export default function PatientRegistrationPage() {
  const router = useRouter();

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: 'Male' as Patient['gender'],
    bloodGroup: 'B+' as Patient['bloodGroup'],
    phone: '',
    email: '',
    address: '',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: 'Spouse',
    allergies: '',
    medicalHistory: '',
    insuranceProvider: 'None / Self-paying',
    policyNumber: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);
  const [duplicatePatientMatch, setDuplicatePatientMatch] = useState<Patient | null>(null);
  const [overrideDuplicate, setOverrideDuplicate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredPatient, setRegisteredPatient] = useState<Patient | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }

    // Reset duplicate warnings if phone/email/name changed
    if (name === 'phone' || name === 'email') {
      setDuplicateWarning(null);
      setDuplicatePatientMatch(null);
      setOverrideDuplicate(false);
    }
  };

  const handlePhoneBlur = () => {
    if (formData.phone.length >= 10) {
      const check = checkDuplicatePatient(formData.phone, formData.email, formData.firstName, formData.lastName);
      if (check.isDuplicate && check.matchedPatient) {
        setDuplicateWarning(check.reason || 'Duplicate patient record detected');
        setDuplicatePatientMatch(check.matchedPatient);
      }
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    if (!formData.dob) errors.dob = 'Date of birth is required';
    if (!formData.phone.trim()) {
      errors.phone = 'Mobile number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      errors.phone = 'Enter valid 10-digit mobile number';
    }
    if (!formData.address.trim()) errors.address = 'Street address is required';
    if (!formData.emergencyContactName.trim()) {
      errors.emergencyContactName = 'Emergency contact name is required';
    }
    if (!formData.emergencyContactPhone.trim()) {
      errors.emergencyContactPhone = 'Emergency phone is required';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Check duplicate if not already overridden
    if (!overrideDuplicate) {
      const dupCheck = checkDuplicatePatient(
        formData.phone,
        formData.email,
        formData.firstName,
        formData.lastName
      );
      if (dupCheck.isDuplicate && dupCheck.matchedPatient) {
        setDuplicateWarning(dupCheck.reason || 'Potential duplicate patient detected');
        setDuplicatePatientMatch(dupCheck.matchedPatient);
        return;
      }
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const result = registerNewPatient(formData);
      setIsSubmitting(false);

      if (result.success) {
        setRegisteredPatient(result.patient);
      }
    }, 500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/patients"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-dark focus-ring rounded"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Patient Registry</span>
        </Link>
        <span className="text-xs text-brand-text-secondary">
          NABH Standard Patient Registration Workflow
        </span>
      </div>

      {/* Registration Success Modal Dialog */}
      {registeredPatient && (
        <div
          className="rounded-2xl border-2 border-emerald-500 bg-white p-6 sm:p-8 shadow-xl animate-in fade-in zoom-in-95 duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-brand-border pb-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Registration Successful · UHID Generated
                </span>
                <h2 className="text-2xl font-black text-brand-text font-mono tracking-tight">
                  {registeredPatient.uhid}
                </h2>
                <p className="text-xs text-brand-text-secondary">
                  Patient record created in CareSphere Hospital Master Database
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-white px-3.5 py-2 text-xs font-semibold text-brand-text hover:bg-brand-light focus-ring shadow-xs"
              >
                <Printer className="h-4 w-4 text-brand-text-secondary" />
                <span>Print UHID Summary</span>
              </button>
              <Link href={`/dashboard/appointments?patientId=${registeredPatient.id}`}>
                <Button variant="primary" size="md" className="shadow-xs flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>Book Appointment Slot</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Registration Details Summary Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-3 rounded-lg bg-brand-bg/70 border border-brand-border">
              <span className="text-brand-text-secondary block">Full Name</span>
              <strong className="text-brand-text text-sm font-semibold">
                {registeredPatient.firstName} {registeredPatient.lastName}
              </strong>
            </div>
            <div className="p-3 rounded-lg bg-brand-bg/70 border border-brand-border">
              <span className="text-brand-text-secondary block">Mobile Contact</span>
              <strong className="text-brand-text text-sm font-semibold font-mono">
                {registeredPatient.phone}
              </strong>
            </div>
            <div className="p-3 rounded-lg bg-brand-bg/70 border border-brand-border">
              <span className="text-brand-text-secondary block">Gender / Blood Group</span>
              <strong className="text-brand-text text-sm font-semibold">
                {registeredPatient.gender} · {registeredPatient.bloodGroup}
              </strong>
            </div>
            <div className="p-3 rounded-lg bg-brand-bg/70 border border-brand-border">
              <span className="text-brand-text-secondary block">Emergency Contact</span>
              <strong className="text-brand-text text-sm font-semibold">
                {registeredPatient.emergencyContactName} ({registeredPatient.emergencyContactRelation})
              </strong>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setRegisteredPatient(null);
                setFormData({
                  firstName: '',
                  lastName: '',
                  dob: '',
                  gender: 'Male',
                  bloodGroup: 'B+',
                  phone: '',
                  email: '',
                  address: '',
                  city: 'Hyderabad',
                  state: 'Telangana',
                  pincode: '500081',
                  emergencyContactName: '',
                  emergencyContactPhone: '',
                  emergencyContactRelation: 'Spouse',
                  allergies: '',
                  medicalHistory: '',
                  insuranceProvider: 'None / Self-paying',
                  policyNumber: '',
                });
              }}
            >
              Register Another Patient
            </Button>
          </div>
        </div>
      )}

      {/* Main Registration Form */}
      {!registeredPatient && (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="border-b border-brand-border pb-3">
            <h1 className="text-2xl font-bold tracking-tight text-brand-text">
              New Patient Registration
            </h1>
            <p className="text-xs sm:text-sm text-brand-text-secondary mt-0.5">
              Fill out all demographic, clinical, and contact details to generate official hospital UHID
            </p>
          </div>

          {/* Duplicate Detection Alert Warning */}
          {duplicateWarning && (
            <div
              className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900"
              role="alert"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-bold text-amber-800">Duplicate Patient Warning</p>
                  <p className="mt-1">{duplicateWarning}</p>
                  {duplicatePatientMatch && (
                    <div className="mt-2 rounded-lg bg-white p-2.5 border border-amber-200 text-[11px] font-mono">
                      <span>Existing Patient: </span>
                      <strong>{duplicatePatientMatch.firstName} {duplicatePatientMatch.lastName}</strong>
                      <span> | UHID: </span>
                      <strong className="text-brand-primary">{duplicatePatientMatch.uhid}</strong>
                      <span> | Phone: {duplicatePatientMatch.phone}</span>
                    </div>
                  )}
                  <div className="mt-3 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (duplicatePatientMatch) {
                          router.push(`/dashboard/appointments?patientId=${duplicatePatientMatch.id}`);
                        }
                      }}
                      className="rounded bg-amber-600 px-3 py-1 font-semibold text-white hover:bg-amber-700"
                    >
                      Use Existing Patient UHID
                    </button>
                    <label className="flex items-center gap-1.5 cursor-pointer select-none text-[11px] text-amber-800 font-medium">
                      <input
                        type="checkbox"
                        checked={overrideDuplicate}
                        onChange={(e) => setOverrideDuplicate(e.target.checked)}
                        className="rounded border-amber-400 text-brand-primary"
                      />
                      <span>Override & proceed as new patient (Family member / authorized)</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section 1: Personal Details */}
          <Card title="1. Personal Details" subtitle="Primary patient demographic information">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="e.g. Ramesh"
                  className={`w-full rounded-lg border bg-white p-2.5 text-xs text-brand-text focus-ring ${
                    fieldErrors.firstName ? 'border-red-500' : 'border-brand-border'
                  }`}
                  required
                />
                {fieldErrors.firstName && (
                  <p className="text-red-600 text-[11px] mt-1">{fieldErrors.firstName}</p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="e.g. Reddy"
                  className={`w-full rounded-lg border bg-white p-2.5 text-xs text-brand-text focus-ring ${
                    fieldErrors.lastName ? 'border-red-500' : 'border-brand-border'
                  }`}
                  required
                />
                {fieldErrors.lastName && (
                  <p className="text-red-600 text-[11px] mt-1">{fieldErrors.lastName}</p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleInputChange}
                  max={new Date().toISOString().split('T')[0]}
                  className={`w-full rounded-lg border bg-white p-2.5 text-xs text-brand-text focus-ring ${
                    fieldErrors.dob ? 'border-red-500' : 'border-brand-border'
                  }`}
                  required
                />
                {fieldErrors.dob && (
                  <p className="text-red-600 text-[11px] mt-1">{fieldErrors.dob}</p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring cursor-pointer"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">Blood Group</label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring cursor-pointer font-mono"
                >
                  <option value="A+">A Positive (A+)</option>
                  <option value="A-">A Negative (A-)</option>
                  <option value="B+">B Positive (B+)</option>
                  <option value="B-">B Negative (B-)</option>
                  <option value="O+">O Positive (O+)</option>
                  <option value="O-">O Negative (O-)</option>
                  <option value="AB+">AB Positive (AB+)</option>
                  <option value="AB-">AB Negative (AB-)</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Section 2: Contact Information */}
          <Card title="2. Contact Information" subtitle="Mobile number and correspondence email">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Mobile Number (SMS & WhatsApp notifications) <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onBlur={handlePhoneBlur}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className={`w-full rounded-lg border bg-white p-2.5 text-xs font-mono text-brand-text focus-ring ${
                    fieldErrors.phone ? 'border-red-500' : 'border-brand-border'
                  }`}
                  required
                />
                {fieldErrors.phone && (
                  <p className="text-red-600 text-[11px] mt-1">{fieldErrors.phone}</p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="patient@example.com"
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring"
                />
              </div>
            </div>
          </Card>

          {/* Section 3: Address Details */}
          <Card title="3. Address & Residence" subtitle="Permanent residential location">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="sm:col-span-3">
                <label className="block font-semibold text-brand-text mb-1">
                  Street Address / House No. <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Plot/Flat number, building, colony"
                  className={`w-full rounded-lg border bg-white p-2.5 text-xs text-brand-text focus-ring ${
                    fieldErrors.address ? 'border-red-500' : 'border-brand-border'
                  }`}
                  required
                />
                {fieldErrors.address && (
                  <p className="text-red-600 text-[11px] mt-1">{fieldErrors.address}</p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring"
                />
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring"
                />
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">PIN Code</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs font-mono text-brand-text focus-ring"
                />
              </div>
            </div>
          </Card>

          {/* Section 4: Emergency Contact */}
          <Card title="4. Emergency Contact" subtitle="Next of kin or primary attendant details">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Contact Person Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={handleInputChange}
                  placeholder="e.g. S. Venkat"
                  className={`w-full rounded-lg border bg-white p-2.5 text-xs text-brand-text focus-ring ${
                    fieldErrors.emergencyContactName ? 'border-red-500' : 'border-brand-border'
                  }`}
                  required
                />
                {fieldErrors.emergencyContactName && (
                  <p className="text-red-600 text-[11px] mt-1">{fieldErrors.emergencyContactName}</p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Emergency Mobile <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={handleInputChange}
                  placeholder="10-digit mobile"
                  maxLength={10}
                  className={`w-full rounded-lg border bg-white p-2.5 text-xs font-mono text-brand-text focus-ring ${
                    fieldErrors.emergencyContactPhone ? 'border-red-500' : 'border-brand-border'
                  }`}
                  required
                />
                {fieldErrors.emergencyContactPhone && (
                  <p className="text-red-600 text-[11px] mt-1">{fieldErrors.emergencyContactPhone}</p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">Relationship</label>
                <select
                  name="emergencyContactRelation"
                  value={formData.emergencyContactRelation}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring cursor-pointer"
                >
                  <option value="Spouse">Spouse</option>
                  <option value="Parent">Parent</option>
                  <option value="Child">Child</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Guardian">Guardian</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Section 5: Medical Information & Allergies */}
          <Card title="5. Clinical History & Drug Allergies" subtitle="Critical safety flags for EMR and doctor desk">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Known Drug Allergies (e.g. Penicillin, NSAIDs)
                </label>
                <input
                  type="text"
                  name="allergies"
                  value={formData.allergies}
                  onChange={handleInputChange}
                  placeholder="e.g. Penicillin, Aspirin, Sulfa drugs"
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring"
                />
                <span className="text-[10px] text-brand-text-secondary mt-0.5 block">
                  Leaves blank or write 'None' if patient has no known drug allergies.
                </span>
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Chronic Illness / Medical History
                </label>
                <input
                  type="text"
                  name="medicalHistory"
                  value={formData.medicalHistory}
                  onChange={handleInputChange}
                  placeholder="e.g. Type-2 Diabetes, Hypertension, Asthma"
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring"
                />
              </div>
            </div>
          </Card>

          {/* Section 6: Insurance & TPA */}
          <Card title="6. Health Insurance & TPA" subtitle="Cashless admission and pre-authorization">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Insurance Company / TPA</label>
                <select
                  name="insuranceProvider"
                  value={formData.insuranceProvider}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring cursor-pointer"
                >
                  <option value="None / Self-paying">None / Self-paying Cash</option>
                  <option value="Star Health & Allied Insurance">Star Health & Allied Insurance</option>
                  <option value="HDFC ERGO Health">HDFC ERGO Health</option>
                  <option value="ICICI Lombard Healthcare">ICICI Lombard Healthcare</option>
                  <option value="Care Health Insurance">Care Health Insurance</option>
                  <option value="Bajaj Allianz Health Guard">Bajaj Allianz Health Guard</option>
                  <option value="Arogyasri / Government Health Scheme">Arogyasri / Government Health Scheme</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">Policy Number / TPA Member ID</label>
                <input
                  type="text"
                  name="policyNumber"
                  value={formData.policyNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. POL-8899201"
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs font-mono text-brand-text focus-ring"
                />
              </div>
            </div>
          </Card>

          {/* Section 7: Document Upload & Consent */}
          <Card title="7. Identification Document & Patient Consent" subtitle="Digital consent and government identity">
            <div className="space-y-4 text-xs">
              <div className="rounded-lg border-2 border-dashed border-brand-border p-4 text-center bg-brand-bg/40">
                <FileText className="h-6 w-6 text-brand-primary mx-auto mb-1.5" />
                <p className="font-semibold text-brand-text">Government Identity / Insurance Card Upload</p>
                <p className="text-[11px] text-brand-text-secondary mt-0.5">
                  Supported formats: PDF, JPG, PNG (Max 5MB). Encrypted with AES-256 for HIPAA/DPDP compliance.
                </p>
                <input
                  type="file"
                  className="mt-2 text-xs text-brand-text-secondary file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:bg-brand-light file:text-brand-primary file:font-semibold"
                />
              </div>

              <div className="flex items-start gap-2 pt-2 border-t border-brand-border/60">
                <input
                  type="checkbox"
                  id="consent"
                  defaultChecked
                  className="mt-0.5 h-4 w-4 rounded border-brand-border text-brand-primary focus:ring-brand-primary"
                  required
                />
                <label htmlFor="consent" className="text-[11px] text-brand-text-secondary cursor-pointer">
                  Patient/Guardian gives legal consent for hospital registration, clinical evaluation, and encrypted electronic health records retention in compliance with the Digital Personal Data Protection (DPDP) Act and hospital policy.
                </label>
              </div>
            </div>
          </Card>

          {/* Submit Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-brand-border">
            <Link href="/dashboard/patients">
              <Button type="button" variant="outline" size="lg">
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              className="shadow-sm"
            >
              {isSubmitting ? 'Registering & Generating UHID...' : 'Confirm Registration & Generate UHID'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
