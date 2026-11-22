'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  HeartPulse,
  Clock,
  UserPlus,
  Plus,
  CheckCircle2,
  BedDouble,
  Activity,
  X,
  Stethoscope,
  ShieldAlert,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  getStoredEmergencyCases,
  registerEmergencyPatient,
  updateEmergencyStatus,
} from '@/lib/emergency-service';
import type { EmergencyTriage } from '@/lib/types';

export default function EmergencyTriagePage() {
  const [cases, setCases] = useState<EmergencyTriage[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Quick Intake Form State
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState(35);
  const [gender, setGender] = useState('Male');
  const [category, setCategory] = useState<EmergencyTriage['category']>('red');
  const [chiefComplaint, setChiefComplaint] = useState('');
  const [assignedDoctor, setAssignedDoctor] = useState('Dr. Suresh Mehta (Cardiology)');
  const [bp, setBp] = useState('90/60');
  const [spO2, setSpO2] = useState(94);
  const [pulse, setPulse] = useState(110);
  const [actionAlert, setActionAlert] = useState<string | null>(null);

  useEffect(() => {
    refreshCases();
  }, []);

  const refreshCases = () => {
    setCases(getStoredEmergencyCases());
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !chiefComplaint.trim()) return;

    registerEmergencyPatient({
      patientName: patientName.trim(),
      age: Number(age) || 30,
      gender,
      category,
      chiefComplaint: chiefComplaint.trim(),
      assignedDoctor,
      bp,
      spO2: Number(spO2) || 98,
      pulse: Number(pulse) || 80,
    });

    setIsModalOpen(false);
    setPatientName('');
    setChiefComplaint('');
    refreshCases();
    setActionAlert('Emergency case logged and triage alarm dispatched to Duty Resuscitation Team.');
    setTimeout(() => setActionAlert(null), 4000);
  };

  const handleStatusChange = (id: string, status: EmergencyTriage['status']) => {
    updateEmergencyStatus(id, status);
    refreshCases();
  };

  // Metrics
  const redCount = cases.filter((c) => c.category === 'red' && c.status !== 'discharged').length;
  const yellowCount = cases.filter((c) => c.category === 'yellow' && c.status !== 'discharged').length;
  const greenCount = cases.filter((c) => c.category === 'green' && c.status !== 'discharged').length;

  return (
    <div className="space-y-6 pb-20">
      {/* Top Banner and Quick Intake */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-red-600 animate-pulse" />
            <h1 className="text-2xl font-bold tracking-tight text-brand-text">
              Emergency Department (ED) & Triage Station
            </h1>
          </div>
          <p className="mt-0.5 text-xs sm:text-sm text-brand-text-secondary">
            Rapid casualty triage, red/yellow/green resuscitation queues, and emergency IPD conversions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="danger"
            size="md"
            onClick={() => setIsModalOpen(true)}
            className="shadow-xs flex items-center gap-1.5"
          >
            <Plus className="h-4 w-4" />
            <span>Fast-Track Emergency Intake</span>
          </Button>
        </div>
      </div>

      {actionAlert && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
          <span>{actionAlert}</span>
        </div>
      )}

      {/* Triage Category Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Red / Resuscitation */}
        <div className="rounded-xl border-2 border-red-500 bg-red-50 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-red-800 flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-600 animate-ping" />
              Category Red (Immediate / STAT)
            </span>
            <span className="text-xl font-black text-red-700">{redCount} Active</span>
          </div>
          <p className="text-[11px] text-red-900/80 mt-1">
            Resuscitation bay: Severe trauma, STEMI, cardiac arrest, respiratory failure.
          </p>
        </div>

        {/* Yellow / Urgent */}
        <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-amber-800">
              Category Yellow (Urgent)
            </span>
            <span className="text-xl font-black text-amber-800">{yellowCount} Active</span>
          </div>
          <p className="text-[11px] text-amber-900/80 mt-1">
            Bed triage: Fractures, high-grade seizures, severe abdominal pain. Max wait &lt; 15m.
          </p>
        </div>

        {/* Green / Routine Casualty */}
        <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
              Category Green (Non-Urgent)
            </span>
            <span className="text-xl font-black text-emerald-800">{greenCount} Active</span>
          </div>
          <p className="text-[11px] text-emerald-900/80 mt-1">
            Walking casualties: Minor wounds, soft tissue contusions, subacute vitals.
          </p>
        </div>
      </div>

      {/* Triage Cases Active List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-brand-text">Active Emergency Triage Board</h2>
          <span className="text-xs text-brand-text-secondary">
            Ambulance Bay & Resuscitation Beds Live
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {cases.map((c) => {
            const isRed = c.category === 'red';
            const isYellow = c.category === 'yellow';

            return (
              <div
                key={c.id}
                className={`rounded-xl border p-4 shadow-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isRed
                    ? 'border-red-400 bg-red-50/40'
                    : isYellow
                    ? 'border-amber-300 bg-amber-50/30'
                    : 'border-emerald-300 bg-emerald-50/20'
                }`}
              >
                {/* Left Info */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-xs font-black px-2 py-0.5 rounded ${
                        isRed
                          ? 'bg-red-600 text-white'
                          : isYellow
                          ? 'bg-amber-500 text-white'
                          : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {c.emergencyNumber}
                    </span>
                    <strong className="text-sm font-bold text-brand-text">
                      {c.patientName} ({c.gender}, {c.age} yrs)
                    </strong>
                    {c.uhid && (
                      <span className="text-[10px] font-mono text-brand-text-secondary">
                        UHID: {c.uhid}
                      </span>
                    )}
                    <span className="text-[11px] text-brand-text-secondary flex items-center gap-1 font-mono">
                      <Clock className="h-3 w-3" /> Arrived: {c.arrivalTime}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-brand-dark">
                    &quot;{c.chiefComplaint}&quot;
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-brand-text-secondary">
                    <span>Doctor: <strong className="text-brand-text">{c.assignedDoctor}</strong></span>
                    <span>•</span>
                    <span className="font-mono">
                      BP: <strong className="text-brand-text">{c.bp || '120/80'}</strong> mmHg · SpO2: <strong className="text-brand-text">{c.spO2 || 98}%</strong> · Pulse: <strong className="text-brand-text">{c.pulse || 80}</strong> bpm
                    </span>
                  </div>
                </div>

                {/* Right Operations */}
                <div className="flex flex-wrap items-center gap-2 self-end md:self-center text-xs">
                  <span
                    className={`rounded px-2 py-1 font-semibold text-[10px] uppercase ${
                      c.status === 'stabilizing'
                        ? 'bg-red-100 text-red-800'
                        : c.status === 'admitted-ipd'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {c.status}
                  </span>

                  {c.status !== 'admitted-ipd' && c.status !== 'discharged' && (
                    <>
                      <Link
                        href="/dashboard/ipd-beds/admit"
                        className="rounded bg-[#167D55] text-white px-2.5 py-1 text-xs font-medium hover:bg-[#105B3E] flex items-center gap-1"
                      >
                        <BedDouble className="h-3.5 w-3.5" />
                        <span>Admit to IPD Bed</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleStatusChange(c.id, 'discharged')}
                        className="rounded border border-brand-border bg-white px-2.5 py-1 text-xs font-medium text-brand-text hover:bg-brand-light"
                      >
                        Discharge (Stabilized)
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fast-Track Emergency Intake Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-brand-border animate-in fade-in">
            <div className="flex items-center justify-between border-b border-brand-border pb-3 mb-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-red-600" />
                <h3 className="text-base font-bold text-brand-text">Fast-Track Emergency Casualty Intake</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1 text-brand-text-secondary hover:bg-brand-light"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRegister} className="space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block font-semibold mb-1">Patient Name *</label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Unknown Trauma / Ramesh"
                    className="w-full rounded border border-brand-border p-2 focus-ring"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Approx. Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full rounded border border-brand-border p-2 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full rounded border border-brand-border p-2 cursor-pointer"
                  >
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Triage Priority Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full rounded border border-red-300 bg-red-50 p-2 font-bold text-red-800 cursor-pointer"
                  >
                    <option value="red">Category RED — Immediate Resuscitation</option>
                    <option value="yellow">Category YELLOW — Urgent Stabilization</option>
                    <option value="green">Category GREEN — Non-Urgent Casualty</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Presenting Emergency Complaint *</label>
                <textarea
                  rows={2}
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  placeholder="e.g. Massive hemoptysis, severe chest crushing pain, loss of consciousness..."
                  className="w-full rounded border border-brand-border p-2 focus-ring"
                  required
                />
              </div>

              {/* Quick Vitals */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">BP (mmHg)</label>
                  <input
                    type="text"
                    value={bp}
                    onChange={(e) => setBp(e.target.value)}
                    className="w-full rounded border border-brand-border p-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">SpO2 (%)</label>
                  <input
                    type="number"
                    value={spO2}
                    onChange={(e) => setSpO2(Number(e.target.value))}
                    className="w-full rounded border border-brand-border p-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Pulse (bpm)</label>
                  <input
                    type="number"
                    value={pulse}
                    onChange={(e) => setPulse(Number(e.target.value))}
                    className="w-full rounded border border-brand-border p-2 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Assigned Emergency Specialist</label>
                <select
                  value={assignedDoctor}
                  onChange={(e) => setAssignedDoctor(e.target.value)}
                  className="w-full rounded border border-brand-border p-2 cursor-pointer"
                >
                  <option value="Dr. Suresh Mehta (Cardiology)">Dr. Suresh Mehta (Cardiology)</option>
                  <option value="Dr. Ananya Gupta (Orthopedics)">Dr. Ananya Gupta (Orthopedics)</option>
                  <option value="Dr. Vikram Reddy (Pediatrics)">Dr. Vikram Reddy (Pediatrics)</option>
                  <option value="Dr. Priya Joshi (General Medicine)">Dr. Priya Joshi (General Medicine)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-brand-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="danger" size="sm">
                  Log Emergency & Alert Bay
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
