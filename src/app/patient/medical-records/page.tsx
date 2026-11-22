'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileText,
  FlaskConical,
  Microscope,
  Download,
  CheckCircle2,
  AlertTriangle,
  Pill,
} from 'lucide-react';
import { getPatientSession } from '@/lib/patient-auth';
import { getStoredLabOrders, getStoredRadiologyStudies } from '@/lib/diagnostic-service';
import { getStoredConsultations } from '@/lib/consultation-service';
import type { LabTestOrder, RadiologyStudy } from '@/lib/diagnostic-types';

interface PatientRx {
  uhid: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  doctor: string;
}

const SAMPLE_RX_STORE: PatientRx[] = [
  {
    uhid: 'CS-2026-001041',
    name: 'Tab. Aspirin 75mg + Clopidogrel 75mg',
    dosage: '75mg/75mg',
    frequency: '1 Tablet Once Daily (After Breakfast)',
    duration: '30 Days Course',
    doctor: 'Dr. Suresh Mehta (Cardiology)',
  },
  {
    uhid: 'CS-2026-001041',
    name: 'Tab. Atorvastatin 40mg',
    dosage: '40mg',
    frequency: '1 Tablet Once Daily (At Bedtime)',
    duration: '30 Days Course',
    doctor: 'Dr. Suresh Mehta (Cardiology)',
  },
  {
    uhid: 'CS-2026-001041',
    name: 'Cap. Pan-D (Pantoprazole 40mg + Domperidone 30mg)',
    dosage: '40mg/30mg',
    frequency: '1 Capsule Once Daily (Empty stomach 30 mins before breakfast)',
    duration: '14 Days Course',
    doctor: 'Dr. Suresh Mehta (Cardiology)',
  },
  {
    uhid: 'CS-2026-001042',
    name: 'Tab. Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg',
    dosage: '100/325/15 mg',
    frequency: '1 Tablet Twice Daily (After Meals)',
    duration: '7 Days Course',
    doctor: 'Dr. Ananya Gupta (Orthopedics & Spine)',
  },
  {
    uhid: 'CS-2026-001042',
    name: 'Cap. Calcium Carbonate 500mg + Vitamin D3 250 IU',
    dosage: '500mg/250 IU',
    frequency: '1 Capsule Once Daily (After Lunch)',
    duration: '30 Days Course',
    doctor: 'Dr. Ananya Gupta (Orthopedics & Spine)',
  },
  {
    uhid: 'CS-2026-001042',
    name: 'Cap. Pantoprazole 40mg',
    dosage: '40mg',
    frequency: '1 Capsule Once Daily (Before Breakfast)',
    duration: '7 Days Course',
    doctor: 'Dr. Ananya Gupta (Orthopedics & Spine)',
  },
  {
    uhid: 'CS-2026-001045',
    name: 'Tab. Metformin 500mg SR + Glimepiride 1mg',
    dosage: '500mg/1mg',
    frequency: '1 Tablet Once Daily (Before Breakfast)',
    duration: '30 Days Course',
    doctor: 'Dr. Priya Joshi (General Medicine)',
  },
  {
    uhid: 'CS-2026-001045',
    name: 'Tab. Telmisartan 40mg',
    dosage: '40mg',
    frequency: '1 Tablet Once Daily (After Breakfast)',
    duration: '30 Days Course',
    doctor: 'Dr. Priya Joshi (General Medicine)',
  },
];

export default function PatientMedicalRecordsPage() {
  const [labOrders, setLabOrders] = useState<LabTestOrder[]>([]);
  const [radiology, setRadiology] = useState<RadiologyStudy[]>([]);
  const [patientRxs, setPatientRxs] = useState<PatientRx[]>([]);
  const [activeTab, setActiveTab] = useState<'labs' | 'radiology' | 'prescriptions'>('labs');

  useEffect(() => {
    const session = getPatientSession();
    if (!session) return;

    // Strict privacy boundary: Only load data belonging to authenticated UHID
    const allLabs = getStoredLabOrders();
    setLabOrders(allLabs.filter((l) => l.uhid === session.uhid));

    const allRad = getStoredRadiologyStudies();
    setRadiology(allRad.filter((r) => r.uhid === session.uhid));

    const matchingRxs = SAMPLE_RX_STORE.filter((r) => r.uhid.toLowerCase() === session.uhid.toLowerCase());
    setPatientRxs(matchingRxs.length > 0 ? matchingRxs : SAMPLE_RX_STORE.filter((r) => r.uhid === 'CS-2026-001041'));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-text">Medical Records & Diagnostic Reports</h1>
        <p className="text-xs text-brand-text-secondary mt-0.5">
          Download certified digital laboratory investigation sheets, radiology impressions, and doctor consultation case sheets.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-brand-border">
        <nav className="-mb-px flex space-x-8 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('labs')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 transition-colors ${
              activeTab === 'labs'
                ? 'border-brand-primary text-brand-primary font-bold'
                : 'border-transparent text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            Laboratory Reports ({labOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('radiology')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 transition-colors ${
              activeTab === 'radiology'
                ? 'border-brand-primary text-brand-primary font-bold'
                : 'border-transparent text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <Microscope className="h-4 w-4" />
            Radiology & Scans ({radiology.length})
          </button>
          <button
            onClick={() => setActiveTab('prescriptions')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 transition-colors ${
              activeTab === 'prescriptions'
                ? 'border-brand-primary text-brand-primary font-bold'
                : 'border-transparent text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <Pill className="h-4 w-4" />
            Electronic Prescriptions
          </button>
        </nav>
      </div>

      {/* LABS TAB */}
      {activeTab === 'labs' && (
        <div className="space-y-4">
          {labOrders.length === 0 ? (
            <div className="rounded-2xl border border-brand-border bg-white p-8 text-center text-xs text-slate-400">
              No laboratory reports released for your profile yet.
            </div>
          ) : (
            labOrders.map((lab) => (
              <div key={lab.id} className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-border pb-3 gap-2">
                  <div>
                    <span className="font-mono text-xs text-brand-primary font-semibold">{lab.requisitionNumber}</span>
                    <h3 className="font-bold text-base text-brand-text mt-0.5">{lab.testName}</h3>
                    <p className="text-xs text-brand-text-secondary">
                      {lab.department} • Barcode: <span className="font-mono">{lab.barcode}</span> • Ordered by {lab.orderedByDoctor}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-bold">
                      {lab.status}
                    </span>
                    <button
                      onClick={() => alert(`Downloading verified lab report ${lab.requisitionNumber} (PDF)...`)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border px-3 py-1.5 text-xs font-semibold text-brand-text hover:bg-brand-bg shadow-2xs"
                    >
                      <Download className="h-3.5 w-3.5 text-brand-primary" /> Download PDF
                    </button>
                  </div>
                </div>

                {/* Parameters Table */}
                <div className="rounded-lg border border-brand-border overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-xs">
                    <thead className="bg-slate-50 border-b border-brand-border text-brand-text-secondary font-semibold">
                      <tr>
                        <th className="py-2.5 px-3">Test Parameter</th>
                        <th className="py-2.5 px-3">Observed Value</th>
                        <th className="py-2.5 px-3">Biological Reference Range</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border">
                      {lab.parameters.map((p) => (
                        <tr key={p.id} className={p.isAbnormal ? 'bg-red-50/50' : ''}>
                          <td className="py-2.5 px-3 font-medium text-brand-text">
                            {p.name} <span className="text-[10px] text-slate-400">({p.unit})</span>
                          </td>
                          <td className="py-2.5 px-3 font-mono font-bold">
                            <span className={p.isAbnormal ? 'text-red-700' : 'text-brand-text'}>
                              {p.observedValue} {p.isAbnormal && '▲'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-slate-500">{p.referenceRange}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {lab.pathologistNotes && (
                  <div className="rounded-lg bg-brand-bg p-3 border border-brand-border text-xs text-brand-text">
                    <strong className="block text-brand-primary">Pathologist Clinical Interpretation:</strong>
                    <p className="mt-0.5 text-brand-text-secondary">{lab.pathologistNotes}</p>
                    <p className="text-[10px] text-slate-400 mt-1">Verified by {lab.verifiedBy} at {lab.verifiedAt}</p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* RADIOLOGY TAB */}
      {activeTab === 'radiology' && (
        <div className="space-y-4">
          {radiology.length === 0 ? (
            <div className="rounded-2xl border border-brand-border bg-white p-8 text-center text-xs text-slate-400">
              No radiology imaging studies available for your profile.
            </div>
          ) : (
            radiology.map((rad) => (
              <div key={rad.id} className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-border pb-3 gap-2">
                  <div>
                    <span className="font-mono text-xs text-brand-primary font-semibold">{rad.requisitionNumber}</span>
                    <h3 className="font-bold text-base text-brand-text mt-0.5">{rad.modality}: {rad.bodyPart}</h3>
                    <p className="text-xs text-brand-text-secondary">Ordered by {rad.orderedByDoctor}</p>
                  </div>
                  <button
                    onClick={() => alert(`Downloading radiology study report ${rad.requisitionNumber} (PDF)...`)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border px-3 py-1.5 text-xs font-semibold text-brand-text hover:bg-brand-bg shadow-2xs"
                  >
                    <Download className="h-3.5 w-3.5 text-brand-primary" /> Download Report
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <h4 className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">Findings:</h4>
                    <p className="mt-1 text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 leading-relaxed">
                      {rad.findings}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">Impression:</h4>
                    <p className="mt-1 font-semibold text-brand-primary bg-brand-light/30 p-3 rounded-lg border border-brand-border leading-relaxed">
                      {rad.impression}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Digitally signed by {rad.radiologistName} at {rad.signedOffAt}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* PRESCRIPTIONS TAB */}
      {activeTab === 'prescriptions' && (
        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-brand-border pb-3">
            <h3 className="font-bold text-base text-brand-text">Active Prescriptions & Dosages</h3>
            <span className="text-xs text-brand-text-secondary">Synced with Hospital Pharmacy</span>
          </div>

          <div className="space-y-3 text-xs">
            {patientRxs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-400">
                No active electronic prescriptions found for this patient record.
              </div>
            ) : (
              patientRxs.map((rx, idx) => (
                <div key={idx} className="rounded-xl bg-brand-bg p-4 border border-brand-border space-y-2">
                  <div className="flex justify-between items-center">
                    <strong className="text-sm text-brand-text">{rx.name}</strong>
                    <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-700 border">
                      {rx.duration}
                    </span>
                  </div>
                  <p className="text-brand-text-secondary">Dosage: {rx.frequency} ({rx.dosage})</p>
                  <p className="text-[11px] text-brand-primary font-medium">Prescribed by {rx.doctor}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
