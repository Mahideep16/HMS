'use client';

import React, { useState, useEffect } from 'react';
import {
  User,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import { getPatientSession } from '@/lib/patient-auth';
import { getStoredPatients, updatePatient } from '@/lib/patient-service';
import type { Patient } from '@/lib/types';

export default function PatientProfilePage() {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Editable fields
  const [address, setAddress] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [insuranceProvider, setInsuranceProvider] = useState('');
  const [policyNumber, setPolicyNumber] = useState('');

  useEffect(() => {
    const session = getPatientSession();
    if (!session) return;
    const patients = getStoredPatients();
    const curr = patients.find((p) => p.id === session.patientId) || patients[0];
    if (curr) {
      setPatient(curr);
      setAddress(curr.address);
      setEmergencyPhone(curr.emergencyContactPhone);
      setInsuranceProvider(curr.insuranceProvider || '');
      setPolicyNumber(curr.policyNumber || '');
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return;

    const updated = updatePatient(patient.id, {
      address,
      emergencyContactPhone: emergencyPhone,
      insuranceProvider,
      policyNumber,
    });

    if (updated) {
      setPatient(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };

  if (!patient) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-text">Patient Profile & Health Insurance</h1>
        <p className="text-xs text-brand-text-secondary mt-0.5">
          Manage your verified address, emergency contact numbers, and cashless insurance credentials.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-xs space-y-6">
        {savedSuccess && (
          <div className="rounded-lg bg-emerald-50 p-3 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Profile contact and insurance details updated successfully.</span>
          </div>
        )}

        {/* Read-Only Verified Clinical Identity */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold uppercase tracking-wider">
            <Lock className="h-3.5 w-3.5 text-slate-400" />
            Verified Clinical Identity (Locked for Security)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl bg-brand-bg p-4 border border-brand-border text-xs text-brand-text">
            <div>
              <span className="text-slate-500 block">Full Name:</span>
              <strong className="text-sm">{patient.firstName} {patient.lastName}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Hospital UHID:</span>
              <strong className="font-mono text-brand-primary">{patient.uhid}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">DOB / Blood Group:</span>
              <strong>{patient.dob} ({patient.bloodGroup})</strong>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 italic">
            * Legal name or date of birth corrections require verification by the hospital Medical Records Department (MRD).
          </p>
        </div>

        {/* Editable Contact & Insurance Form */}
        <form onSubmit={handleSave} className="space-y-6 text-xs border-t border-brand-border pt-6">
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-brand-text">Contact & Residential Address</h3>
            <div>
              <label className="block font-semibold text-brand-text mb-1">Residential Street Address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Primary Mobile (OTP Verified)</label>
                <input
                  type="text"
                  disabled
                  value={patient.phone}
                  className="w-full rounded-lg border border-brand-border bg-slate-50 p-2.5 font-mono text-slate-500 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">Emergency Contact Phone</label>
                <input
                  type="tel"
                  required
                  value={emergencyPhone}
                  onChange={(e) => setEmergencyPhone(e.target.value)}
                  className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t border-brand-border pt-6">
            <h3 className="font-bold text-sm text-brand-text flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-primary" />
              Cashless Health Insurance & TPA Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Insurance Provider</label>
                <input
                  type="text"
                  placeholder="e.g. Star Health / HDFC ERGO"
                  value={insuranceProvider}
                  onChange={(e) => setInsuranceProvider(e.target.value)}
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">Health Policy Number</label>
                <input
                  type="text"
                  placeholder="e.g. SH-88492019-A"
                  value={policyNumber}
                  onChange={(e) => setPolicyNumber(e.target.value)}
                  className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="rounded-xl bg-brand-primary px-6 py-2.5 font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
            >
              Save Profile Updates
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
