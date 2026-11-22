'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  BedDouble,
  ArrowLeft,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  Building,
  User,
  Stethoscope,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getStoredBeds, admitPatientToBed } from '@/lib/ipd-service';
import { getStoredPatients } from '@/lib/patient-service';
import { getDoctors } from '@/lib/doctor-service';
import type { BedDetail, Patient, Doctor } from '@/lib/types';

export default function AdmitPatientPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedBedId = searchParams.get('bedId');

  const [beds, setBeds] = useState<BedDetail[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  // Form
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedBedId, setSelectedBedId] = useState(preselectedBedId || '');
  const [selectedDoctorId, setSelectedDoctorId] = useState('doc-001');
  const [provisionalDiagnosis, setProvisionalDiagnosis] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const allBeds = getStoredBeds();
    setBeds(allBeds);
    setPatients(getStoredPatients());
    setDoctors(getDoctors());

    if (preselectedBedId) {
      setSelectedBedId(preselectedBedId);
    }
  }, [preselectedBedId]);

  const vacantBeds = beds.filter((b) => b.status === 'vacant');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const patient = patients.find((p) => p.id === selectedPatientId);
    const doctor = doctors.find((d) => d.id === selectedDoctorId);

    if (!patient) {
      setErrorMessage('Please select a registered patient.');
      return;
    }
    if (!selectedBedId) {
      setErrorMessage('Please select an available vacant bed.');
      return;
    }
    if (!doctor) {
      setErrorMessage('Please select an admitting doctor.');
      return;
    }
    if (!provisionalDiagnosis.trim()) {
      setErrorMessage('Please enter provisional admitting diagnosis.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const res = admitPatientToBed({
        patientId: patient.id,
        patientName: `${patient.firstName} ${patient.lastName}`,
        uhid: patient.uhid,
        admittingDoctorId: doctor.id,
        admittingDoctorName: doctor.name,
        department: doctor.department,
        bedId: selectedBedId,
        provisionalDiagnosis,
      });

      setIsSubmitting(false);

      if (res.success) {
        router.push('/dashboard/ipd-beds');
      } else {
        setErrorMessage(res.error || 'Failed to complete admission');
      }
    }, 400);
  };

  return (
    <div className="space-y-6 pb-20 max-w-3xl mx-auto">
      {/* Back Link */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/ipd-beds"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:underline focus-ring rounded"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Bed Census Matrix</span>
        </Link>
        <span className="text-xs text-brand-text-secondary">
          NABH Standard Inpatient Admission
        </span>
      </div>

      <div className="border-b border-brand-border pb-3">
        <h1 className="text-2xl font-bold tracking-tight text-brand-text">
          Inpatient (IPD) Patient Admission
        </h1>
        <p className="text-xs sm:text-sm text-brand-text-secondary mt-0.5">
          Allocate hospital bed, assign attending specialist, and initialize inpatient EMR chart
        </p>
      </div>

      {errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 text-xs">
        {/* Patient Selection */}
        <Card title="1. Patient Selection" subtitle="Choose from registered hospital patients">
          <div>
            <label className="block font-semibold text-brand-text mb-1">
              Select Patient (UHID) <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring cursor-pointer"
              required
            >
              <option value="">-- Choose Patient --</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.firstName} {p.lastName} — UHID: {p.uhid} (Blood: {p.bloodGroup}, Ph: {p.phone})
                </option>
              ))}
            </select>
            <p className="text-[11px] text-brand-text-secondary mt-1">
              If the patient is not yet registered,{' '}
              <Link href="/dashboard/patients/register" className="text-brand-primary underline font-medium">
                click here to register a new patient first
              </Link>.
            </p>
          </div>
        </Card>

        {/* Ward & Bed Allocation */}
        <Card title="2. Bed Allocation" subtitle="Choose vacant bed from available hospital wards">
          <div>
            <label className="block font-semibold text-brand-text mb-1">
              Select Available Vacant Bed <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedBedId}
              onChange={(e) => setSelectedBedId(e.target.value)}
              className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring cursor-pointer font-mono"
              required
            >
              <option value="">-- Choose Vacant Bed --</option>
              {vacantBeds.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.bedNumber} — {b.wardName} ({b.bedType}) · Daily Tariff: ₹{b.dailyTariff.toLocaleString('en-IN')}/day
                </option>
              ))}
            </select>
          </div>
        </Card>

        {/* Attending Doctor & Department */}
        <Card title="3. Attending Specialist" subtitle="Primary doctor responsible for inpatient care">
          <div>
            <label className="block font-semibold text-brand-text mb-1">
              Admitting Consultant <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedDoctorId}
              onChange={(e) => setSelectedDoctorId(e.target.value)}
              className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring cursor-pointer"
              required
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {d.department} ({d.specialization})
                </option>
              ))}
            </select>
          </div>
        </Card>

        {/* Provisional Diagnosis & Clinical Instructions */}
        <Card title="4. Clinical Admission Orders" subtitle="Admitting diagnosis and immediate orders">
          <div className="space-y-3">
            <div>
              <label className="block font-semibold text-brand-text mb-1">
                Provisional Diagnosis <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={provisionalDiagnosis}
                onChange={(e) => setProvisionalDiagnosis(e.target.value)}
                placeholder="e.g. Acute Coronary Syndrome, Dengue with severe thrombocytopenia"
                className="w-full rounded-lg border border-brand-border p-2.5 text-xs focus-ring"
                required
              />
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-brand-border">
          <Link href="/dashboard/ipd-beds">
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
            {isSubmitting ? 'Admitting Patient...' : 'Confirm Admission & Allocate Bed'}
          </Button>
        </div>
      </form>
    </div>
  );
}
