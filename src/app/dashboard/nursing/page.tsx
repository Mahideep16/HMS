'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ClipboardList,
  FileText,
  UserCheck,
  Activity,
  BedDouble,
  Droplets,
  Plus,
  Send,
} from 'lucide-react';
import {
  getStoredMAR,
  markMARAdministered,
  getStoredHandovers,
  saveHandoverRecord,
} from '@/lib/nursing-service';
import type { MARItem, NursingHandover } from '@/lib/types';
import { getStoredAdmissions } from '@/lib/ipd-service';

export default function NursingStationPage() {
  const [marItems, setMarItems] = useState<MARItem[]>([]);
  const [handovers, setHandovers] = useState<NursingHandover[]>([]);
  const [activeTab, setActiveTab] = useState<'mar' | 'handover' | 'io_chart'>('mar');
  const [nurseName, setNurseName] = useState('Staff Nurse Sunitha (RN)');
  const [admissions, setAdmissions] = useState<any[]>([]);

  // New Handover modal/form state
  const [showHandoverModal, setShowHandoverModal] = useState(false);
  const [handoverForm, setHandoverForm] = useState({
    shift: 'Evening' as 'Morning' | 'Evening' | 'Night',
    wardName: 'ICU / CCU',
    patientCensus: 16,
    criticalPatientsCount: 2,
    handoverNotes: '',
  });

  // Intake/Output mock state
  const [ioRecords, setIoRecords] = useState([
    {
      id: 'io-1',
      patientName: 'Rahul Verma',
      bedNumber: 'ICU-01',
      ivFluids: '1200 ml (NS 0.9%)',
      oralFluids: '300 ml',
      urineOutput: '1150 ml',
      drainOutput: '50 ml',
      balance: '+300 ml',
      recordedTime: '10:30 AM',
    },
    {
      id: 'io-2',
      patientName: 'K. Sitaram',
      bedNumber: 'GW-01',
      ivFluids: '500 ml (D5W)',
      oralFluids: '650 ml',
      urineOutput: '900 ml',
      drainOutput: 'Nil',
      balance: '+250 ml',
      recordedTime: '10:00 AM',
    },
  ]);

  useEffect(() => {
    setMarItems(getStoredMAR());
    setHandovers(getStoredHandovers());
    setAdmissions(getStoredAdmissions());
  }, []);

  const handleAdminister = (id: string) => {
    markMARAdministered(id, nurseName);
    setMarItems(getStoredMAR());
  };

  const handleCreateHandover = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handoverForm.handoverNotes.trim()) return;

    const newRecord: NursingHandover = {
      id: `hnd-${Date.now()}`,
      shift: handoverForm.shift,
      nurseName,
      wardName: handoverForm.wardName,
      patientCensus: Number(handoverForm.patientCensus),
      criticalPatientsCount: Number(handoverForm.criticalPatientsCount),
      handoverNotes: handoverForm.handoverNotes,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    saveHandoverRecord(newRecord);
    setHandovers(getStoredHandovers());
    setShowHandoverModal(false);
    setHandoverForm({
      shift: 'Evening',
      wardName: 'ICU / CCU',
      patientCensus: 16,
      criticalPatientsCount: 2,
      handoverNotes: '',
    });
  };

  const pendingDoses = marItems.filter((m) => m.status === 'pending').length;
  const completedDoses = marItems.filter((m) => m.status === 'administered').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
              Ward & ICU Clinical Care
            </span>
            <span className="text-xs text-brand-text-secondary">NABH 5th Edition Standard</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text mt-1">
            Nursing Station & MAR Desk
          </h1>
          <p className="text-sm text-brand-text-secondary">
            Medication Administration Record (MAR), continuous vitals monitoring, fluid intake/output & nursing shift handover.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-brand-border text-xs text-brand-text-secondary">
            <UserCheck className="h-4 w-4 text-brand-primary" />
            <span>Active Nurse:</span>
            <input
              type="text"
              aria-label="Active Nurse"
              value={nurseName}
              onChange={(e) => setNurseName(e.target.value)}
              className="font-medium text-brand-text border-b border-dashed border-brand-border outline-hidden bg-transparent"
            />
          </div>
          <Link
            href="/dashboard/ipd-beds"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-brand-text border border-brand-border hover:bg-brand-bg transition-colors shadow-2xs"
          >
            <BedDouble className="h-4 w-4 text-brand-primary" />
            Bed Census Matrix
          </Link>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Scheduled Doses Today</span>
            <Clock className="h-4 w-4 text-brand-text-secondary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-text">{marItems.length}</p>
          <div className="mt-1 flex items-center text-xs text-brand-text-secondary">
            <span className="font-semibold text-amber-600">{pendingDoses} pending</span>
            <span className="mx-1.5">•</span>
            <span className="text-brand-primary">{completedDoses} administered</span>
          </div>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Current Admitted Patients</span>
            <BedDouble className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-primary">{admissions.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Across ICU, CCU & General Wards</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Critical Alert Monitors</span>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-red-600">3</p>
          <p className="mt-1 text-xs text-red-600 font-medium">ICU-01 (SpO2), ICU-04 (HR)</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Handover Logs Today</span>
            <ClipboardList className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-text">{handovers.length}</p>
          <p className="mt-1 text-xs text-brand-primary font-medium">Last shift: 08:00 AM</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-brand-border">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('mar')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 text-sm font-medium transition-colors ${
              activeTab === 'mar'
                ? 'border-brand-primary text-brand-primary font-semibold'
                : 'border-transparent text-brand-text-secondary hover:border-brand-border hover:text-brand-text'
            }`}
          >
            <Clock className="h-4 w-4" />
            Medication Administration Record (MAR)
            {pendingDoses > 0 && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                {pendingDoses}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('handover')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 text-sm font-medium transition-colors ${
              activeTab === 'handover'
                ? 'border-brand-primary text-brand-primary font-semibold'
                : 'border-transparent text-brand-text-secondary hover:border-brand-border hover:text-brand-text'
            }`}
          >
            <FileText className="h-4 w-4" />
            Nursing Shift Handover ({handovers.length})
          </button>

          <button
            onClick={() => setActiveTab('io_chart')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 text-sm font-medium transition-colors ${
              activeTab === 'io_chart'
                ? 'border-brand-primary text-brand-primary font-semibold'
                : 'border-transparent text-brand-text-secondary hover:border-brand-border hover:text-brand-text'
            }`}
          >
            <Droplets className="h-4 w-4" />
            Fluid Intake / Output Chart
          </button>
        </nav>
      </div>

      {/* TAB 1: MAR RECORD */}
      {activeTab === 'mar' && (
        <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
          <div className="border-b border-brand-border bg-brand-light/30 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-brand-text">Active Medication Schedule (e-MAR)</h2>
              <p className="text-xs text-brand-text-secondary">
                Verify 5 Patient Rights: Right Patient, Right Drug, Right Dose, Right Route, Right Time.
              </p>
            </div>
            <span className="rounded-md bg-white px-3 py-1 text-xs font-semibold text-brand-text border border-brand-border">
              Shift: Morning (07:00 - 15:00)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-brand-border bg-slate-50 text-xs font-semibold text-brand-text-secondary uppercase">
                <tr>
                  <th className="py-3 px-4">Bed & Patient</th>
                  <th className="py-3 px-4">Medication & Dose</th>
                  <th className="py-3 px-4">Route</th>
                  <th className="py-3 px-4">Scheduled Time</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Administered By</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {marItems.map((item) => (
                  <tr key={item.id} className="hover:bg-brand-bg/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-brand-light px-2 py-0.5 text-xs font-bold text-brand-primary">
                          {item.bedNumber}
                        </span>
                        <div>
                          <p className="font-medium text-brand-text">{item.patientName}</p>
                          <p className="text-xs text-brand-text-secondary">ADM: {item.admissionId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-brand-text">{item.medicineName}</p>
                      <p className="text-xs text-brand-text-secondary font-mono">{item.dosage}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                        {item.route}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono font-medium text-brand-text">
                      {item.scheduledTime}
                    </td>
                    <td className="py-3 px-4">
                      {item.status === 'administered' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          Given
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 border border-amber-200">
                          <Clock className="h-3 w-3" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-xs text-brand-text-secondary">
                      {item.administeredBy ? (
                        <div>
                          <p className="font-medium text-brand-text">{item.administeredBy}</p>
                          <p className="text-slate-400">at {item.administeredAt}</p>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {item.status === 'pending' ? (
                        <button
                          onClick={() => handleAdminister(item.id)}
                          className="inline-flex items-center gap-1 rounded bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Sign Given
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-emerald-600">Verified ✓</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: SHIFT HANDOVER */}
      {activeTab === 'handover' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-brand-text">Shift Handover & Endorsement Logs</h2>
              <p className="text-xs text-brand-text-secondary">
                Document critical observations, ventilator status, IV line dates, and pending doctor reviews.
              </p>
            </div>
            <button
              onClick={() => setShowHandoverModal(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-3.5 py-2 text-sm font-medium text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
            >
              <Plus className="h-4 w-4" />
              New Shift Handover
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {handovers.map((h) => (
              <div
                key={h.id}
                className="rounded-xl border border-brand-border bg-white p-5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-brand-border pb-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-brand-light px-2.5 py-0.5 text-xs font-bold text-brand-primary">
                        {h.shift} Shift
                      </span>
                      <span className="text-xs font-semibold text-brand-text">{h.wardName}</span>
                    </div>
                    <span className="text-xs text-brand-text-secondary">{h.timestamp}</span>
                  </div>

                  <div className="my-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded bg-brand-bg p-2">
                      <span className="text-brand-text-secondary">Ward Census:</span>{' '}
                      <span className="font-semibold text-brand-text">{h.patientCensus} Beds</span>
                    </div>
                    <div className="rounded bg-red-50 p-2">
                      <span className="text-red-600">Critical Cases:</span>{' '}
                      <span className="font-bold text-red-700">{h.criticalPatientsCount}</span>
                    </div>
                  </div>

                  <p className="text-xs text-brand-text leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100 font-sans">
                    {h.handoverNotes}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-border flex items-center justify-between text-xs text-brand-text-secondary">
                  <span>Logged by: <strong className="text-brand-text">{h.nurseName}</strong></span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                    <CheckCircle2 className="h-3 w-3" /> Signed off
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: FLUID INTAKE / OUTPUT */}
      {activeTab === 'io_chart' && (
        <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
          <div className="border-b border-brand-border bg-brand-light/30 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-brand-text">Fluid Balance Sheet (Intake / Output)</h2>
              <p className="text-xs text-brand-text-secondary">
                Strict 24-hour hydration balance monitoring for critical care and post-operative beds.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-brand-border bg-slate-50 text-xs font-semibold text-brand-text-secondary uppercase">
                <tr>
                  <th className="py-3 px-4">Bed & Patient</th>
                  <th className="py-3 px-4">IV Infusions</th>
                  <th className="py-3 px-4">Oral / Ryle's Tube</th>
                  <th className="py-3 px-4">Urine Output</th>
                  <th className="py-3 px-4">Surgical Drain / NG</th>
                  <th className="py-3 px-4">Net Fluid Balance</th>
                  <th className="py-3 px-4">Last Measured</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {ioRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-brand-bg/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-brand-light px-2 py-0.5 text-xs font-bold text-brand-primary">
                          {r.bedNumber}
                        </span>
                        <span className="font-medium text-brand-text">{r.patientName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs font-mono">{r.ivFluids}</td>
                    <td className="py-3 px-4 text-xs font-mono">{r.oralFluids}</td>
                    <td className="py-3 px-4 text-xs font-mono font-semibold text-blue-700">{r.urineOutput}</td>
                    <td className="py-3 px-4 text-xs font-mono text-slate-500">{r.drainOutput}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                        {r.balance}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-brand-text-secondary">{r.recordedTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Handover Modal */}
      {showHandoverModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl border border-brand-border animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-brand-text">Log Shift Endorsement</h3>
            <p className="text-xs text-brand-text-secondary mt-1">
              Transfer duty and clinical charge to the incoming nursing team.
            </p>

            <form onSubmit={handleCreateHandover} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-brand-text mb-1">Shift</label>
                  <select
                    value={handoverForm.shift}
                    onChange={(e) => setHandoverForm({ ...handoverForm, shift: e.target.value as any })}
                    className="w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-xs focus:border-brand-primary focus:outline-hidden"
                  >
                    <option value="Morning">Morning (07:00 - 15:00)</option>
                    <option value="Evening">Evening (15:00 - 23:00)</option>
                    <option value="Night">Night (23:00 - 07:00)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-text mb-1">Ward Name</label>
                  <select
                    value={handoverForm.wardName}
                    onChange={(e) => setHandoverForm({ ...handoverForm, wardName: e.target.value })}
                    className="w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-xs focus:border-brand-primary focus:outline-hidden"
                  >
                    <option value="ICU / CCU">ICU / CCU</option>
                    <option value="General Medical Ward">General Medical Ward</option>
                    <option value="Surgical Post-Op Ward">Surgical Post-Op Ward</option>
                    <option value="Maternity Ward">Maternity Ward</option>
                    <option value="Pediatric Ward">Pediatric Ward</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-brand-text mb-1">Total Patient Census</label>
                  <input
                    type="number"
                    value={handoverForm.patientCensus}
                    onChange={(e) => setHandoverForm({ ...handoverForm, patientCensus: Number(e.target.value) })}
                    className="w-full rounded-lg border border-brand-border px-3 py-2 text-xs focus:border-brand-primary focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-text mb-1">Critical Patients</label>
                  <input
                    type="number"
                    value={handoverForm.criticalPatientsCount}
                    onChange={(e) => setHandoverForm({ ...handoverForm, criticalPatientsCount: Number(e.target.value) })}
                    className="w-full rounded-lg border border-brand-border px-3 py-2 text-xs focus:border-brand-primary focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-text mb-1">
                  Clinical Endorsement Notes & Specific Patient Instructions
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="e.g. Bed ICU-01: Infusion titrated, pending Blood Gas at 16:00. Bed GW-03: Dressing changed, drain output 80ml serous..."
                  value={handoverForm.handoverNotes}
                  onChange={(e) => setHandoverForm({ ...handoverForm, handoverNotes: e.target.value })}
                  className="w-full rounded-lg border border-brand-border p-2.5 text-xs focus:border-brand-primary focus:outline-hidden"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowHandoverModal(false)}
                  className="rounded-lg border border-brand-border px-4 py-2 text-xs font-medium text-brand-text hover:bg-brand-bg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-4 py-2 text-xs font-medium text-white hover:bg-brand-primary-dark"
                >
                  <Send className="h-3.5 w-3.5" />
                  Sign & Save Handover
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
