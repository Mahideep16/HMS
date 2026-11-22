'use client';

import React, { useState } from 'react';
import {
  Scissors,
  Plus,
  Clock,
  Phone,
  MessageSquare,
  Activity,
  CheckCircle2,
  X,
  Search,
  User,
  Building,
  Check,
  Stethoscope,
  Sparkles,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

interface ProcedureItem {
  id: string;
  name: string;
  patientName: string;
  uhid: string;
  phone: string;
  suiteRoom: string;
  specialist: string;
  timeSlot: string;
  preMedications: string;
  progressionText: string;
  progressionPercent: number;
  status: 'Waiting / Scheduled' | 'In Progress' | 'Completed';
  category: string;
}

const INITIAL_PROCEDURES: ProcedureItem[] = [
  {
    id: 'proc-1',
    name: 'Upper GI Diagnostic Endoscopy & Biopsy',
    patientName: 'sk strategies',
    uhid: 'VARA-1002',
    phone: '8560303216',
    suiteRoom: 'Endoscopy & Day Care Suite #1',
    specialist: 'Dr. K. Srinivas (Consultant Surgical Gastroenterologist)',
    timeSlot: '11:30 AM - 01:00 PM',
    preMedications: 'Inj. Midazolam 1mg IV + Lignocaine 2% Pharyngeal Spray',
    progressionText: 'Day 1 of 1 (100% Session)',
    progressionPercent: 30,
    status: 'Waiting / Scheduled',
    category: 'Endoscopy',
  },
  {
    id: 'proc-2',
    name: 'High-Flux Hemodialysis Maintenance Session',
    patientName: 'Deepak Rao',
    uhid: 'VARA-1001',
    phone: '9849011223',
    suiteRoom: 'Dialysis Unit Bed 03',
    specialist: 'Dr. M. Sitaramaiah (Consultant Nephrologist)',
    timeSlot: '08:00 AM - 12:00 PM',
    preMedications: 'Inj. Heparin 2500 IU Bolus + Normal Saline 500ml',
    progressionText: 'Session 4 of 12 (33%)',
    progressionPercent: 65,
    status: 'In Progress',
    category: 'Dialysis',
  },
  {
    id: 'proc-3',
    name: 'Sterile Wound Debridement & Vacuum Dressing',
    patientName: 'P. Lakshmi Devi',
    uhid: 'VARA-1003',
    phone: '9440188992',
    suiteRoom: 'Minor Surgical OT #2',
    specialist: 'Dr. Ananya Gupta (Orthopedic Surgeon)',
    timeSlot: '02:00 PM - 03:00 PM',
    preMedications: 'Inj. Cefuroxime 1.5g IV + Sterile VAC Sponge Application',
    progressionText: 'Review Sitting #2 of 4 (50%)',
    progressionPercent: 100,
    status: 'Completed',
    category: 'Wound Care',
  },
];

export default function DayCareProceduresPage() {
  const [procedures, setProcedures] = useState<ProcedureItem[]>(INITIAL_PROCEDURES);
  const [activeTab, setActiveTab] = useState<'suites' | 'calls' | 'protocols'>('suites');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Waiting / Scheduled' | 'In Progress' | 'Completed'>('All');
  const [therapyFilter, setTherapyFilter] = useState('All Procedures');
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [alertBanner, setAlertBanner] = useState<string | null>(null);

  // New Booking Form State
  const [bookingForm, setBookingForm] = useState({
    name: 'Upper GI Diagnostic Endoscopy & Biopsy',
    patientName: 'sk strategies (VARA-1002)',
    phone: '8560303216',
    suiteRoom: 'Endoscopy & Day Care Suite #1',
    specialist: 'Dr. K. Srinivas',
    timeSlot: '11:30 AM - 01:00 PM',
    preMedications: 'Normal Saline IV + Pre-Op Sedation Protocol',
    category: 'Endoscopy',
  });

  const filteredProcedures = procedures.filter((p) => {
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesTherapy = therapyFilter === 'All Procedures' || p.category === therapyFilter;
    return matchesStatus && matchesTherapy;
  });

  const handleStartProcedure = (id: string) => {
    setProcedures((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'In Progress', progressionPercent: 50 } : p))
    );
    setAlertBanner(`Procedure started! Patient admitted to Day Care Suite.`);
    setTimeout(() => setAlertBanner(null), 3500);
  };

  const handleCall = (p: ProcedureItem) => {
    setAlertBanner(`Connecting call to patient ${p.patientName} (${p.phone})...`);
    setTimeout(() => setAlertBanner(null), 3000);
  };

  const handleWhatsApp = (p: ProcedureItem) => {
    const text = encodeURIComponent(
      `Dear ${p.patientName},\n\nThis is a notification from *VARA MULTI SPECIALITY HOSPITAL, Gannavaram* regarding your upcoming procedure:\n\n🔬 *${p.name}*\n🏥 Suite: ${p.suiteRoom}\n👨‍⚕️ Specialist: ${p.specialist}\n⏰ Time: ${p.timeSlot}\n\nPlease report 30 minutes before your slot fasting if instructed.`
    );
    window.open(`https://wa.me/91${p.phone}?text=${text}`, '_blank');
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProc: ProcedureItem = {
      id: `proc-${Date.now()}`,
      name: bookingForm.name,
      patientName: bookingForm.patientName.split(' (')[0],
      uhid: bookingForm.patientName.includes('VARA-') ? bookingForm.patientName.split('(')[1].split(')')[0] : 'VARA-1002',
      phone: bookingForm.phone,
      suiteRoom: bookingForm.suiteRoom,
      specialist: bookingForm.specialist,
      timeSlot: bookingForm.timeSlot,
      preMedications: bookingForm.preMedications,
      progressionText: 'Day 1 of 5 (20%)',
      progressionPercent: 20,
      status: 'Waiting / Scheduled',
      category: bookingForm.category,
    };

    setProcedures([newProc, ...procedures]);
    setIsBookModalOpen(false);
    setAlertBanner(`Procedure course booked for ${newProc.patientName}!`);
    setTimeout(() => setAlertBanner(null), 4000);
  };

  return (
    <div className="space-y-6 pb-14 font-sans text-slate-800">
      {/* 1. TOP HEADER matching Reference Image 12 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider font-mono">
              Day Care & Minor Surgical Suites
            </span>
            <span className="text-xs text-slate-400 font-mono">Endoscopy, Dialysis & Minor OT</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
            Day Care Procedure Suites & Minor Surgical OT
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            NABH-accredited multi-specialty day care, hemodialysis sessions, endoscopy, chemotherapy, and sterile wound care tracking.
          </p>
        </div>

        {/* Top Right Action: Gold "+ Book Course" Button (Image 12) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsBookModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#e5a93c] hover:bg-[#d4962c] text-[#1c1917] px-4 py-2.5 text-xs font-black transition-all shadow-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>+ Book Course</span>
          </button>
        </div>
      </div>

      {alertBanner && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 font-semibold flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{alertBanner}</span>
          </div>
          <button onClick={() => setAlertBanner(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 2. STATUS FILTER BAR matching Image 12 */}
      <div className="rounded-2xl border border-[#E1E9E4] bg-white p-3 shadow-2xs space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto text-xs font-bold pb-1">
          <button
            onClick={() => setStatusFilter('All')}
            className={`rounded-xl px-3.5 py-1.5 transition-all cursor-pointer ${
              statusFilter === 'All' ? 'bg-[#0c3b28] text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Procedures ({procedures.length})
          </button>
          <button
            onClick={() => setStatusFilter('Waiting / Scheduled')}
            className={`rounded-xl px-3.5 py-1.5 transition-all cursor-pointer ${
              statusFilter === 'Waiting / Scheduled'
                ? 'bg-[#e5a93c] text-[#1c1917] shadow-2xs'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            ⏳ Waiting / Scheduled ({procedures.filter((p) => p.status === 'Waiting / Scheduled').length})
          </button>
          <button
            onClick={() => setStatusFilter('In Progress')}
            className={`rounded-xl px-3.5 py-1.5 transition-all cursor-pointer ${
              statusFilter === 'In Progress'
                ? 'bg-[#0c3b28] text-white shadow-2xs'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            }`}
          >
            ⚡ In Progress ({procedures.filter((p) => p.status === 'In Progress').length})
          </button>
          <button
            onClick={() => setStatusFilter('Completed')}
            className={`rounded-xl px-3.5 py-1.5 transition-all cursor-pointer ${
              statusFilter === 'Completed'
                ? 'bg-slate-800 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            ✓ Completed ({procedures.filter((p) => p.status === 'Completed').length})
          </button>
        </div>

        {/* Therapy / Procedure Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 text-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono mr-1">
            PROCEDURE TYPE:
          </span>
          {['All Procedures', 'Endoscopy', 'Dialysis', 'Wound Care', 'Day Chemotherapy', 'Physiotherapy'].map((cat) => (
            <button
              key={cat}
              onClick={() => setTherapyFilter(cat)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                therapyFilter === cat ? 'bg-[#0c3b28] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. PROCEDURE CARDS GRID matching Image 12 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProcedures.map((proc) => (
          <div
            key={proc.id}
            className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs hover:border-emerald-500 transition-all space-y-3.5"
          >
            {/* Header: Name and Status */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Scissors className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">
                    {proc.name}
                  </h3>
                  <span className="text-[11px] text-slate-400">{proc.category}</span>
                </div>
              </div>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                  proc.status === 'In Progress'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : proc.status === 'Completed'
                    ? 'bg-slate-100 text-slate-700 border border-slate-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                {proc.status}
              </span>
            </div>

            {/* Patient, Suite & Specialist details (Exact layout from Image 12) */}
            <div className="rounded-xl bg-[#F7FAF8] border border-slate-100 p-3 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Patient:</span>
                <span className="font-extrabold text-slate-900">
                  {proc.patientName} <span className="font-mono text-emerald-700">({proc.uhid})</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Phone:</span>
                <span className="font-mono font-bold text-slate-700">{proc.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Suite / Room:</span>
                <span className="font-bold text-slate-800">{proc.suiteRoom}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Specialist:</span>
                <span className="font-bold text-emerald-900">{proc.specialist}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Time Slot:</span>
                <span className="font-bold text-slate-800">{proc.timeSlot}</span>
              </div>
            </div>

            {/* Prescribed Pre-Medications Box */}
            <div className="rounded-xl border border-slate-200 p-2.5 bg-slate-50 text-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block">
                PRE-MEDICATIONS / IV ORDERS:
              </span>
              <p className="text-slate-700 font-medium mt-0.5">{proc.preMedications}</p>
            </div>

            {/* Progression Bar (Image 12) */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold">
                <span className="text-slate-500">Treatment Progression:</span>
                <span className="text-emerald-800">{proc.progressionText}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-emerald-600 transition-all duration-500"
                  style={{ width: `${proc.progressionPercent}%` }}
                />
              </div>
            </div>

            {/* Action Buttons: Call, WhatsApp & Admit/Start (Image 12) */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCall(proc)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Phone className="h-3 w-3 text-slate-400" />
                  <span>Call</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleWhatsApp(proc)}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/50 px-2.5 py-1.5 font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                >
                  <MessageSquare className="h-3 w-3 text-emerald-600" />
                  <span>WhatsApp</span>
                </button>
              </div>

              {proc.status === 'Waiting / Scheduled' && (
                <button
                  type="button"
                  onClick={() => handleStartProcedure(proc.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#e5a93c] hover:bg-[#d4962c] text-[#1c1917] px-3.5 py-1.5 font-black transition-all shadow-2xs cursor-pointer"
                >
                  <span>Admit & Start Day 1</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* BOOK PROCEDURE COURSE MODAL */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">+ Book Day Care Procedure Course</h3>
              <button
                type="button"
                onClick={() => setIsBookModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleBookSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Procedure Name</label>
                <input
                  type="text"
                  required
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Patient</label>
                  <select
                    value={bookingForm.patientName}
                    onChange={(e) => setBookingForm({ ...bookingForm, patientName: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>sk strategies (VARA-1002)</option>
                    <option>Deepak Rao (VARA-1001)</option>
                    <option>P. Lakshmi Devi (VARA-1003)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Specialist</label>
                  <select
                    value={bookingForm.specialist}
                    onChange={(e) => setBookingForm({ ...bookingForm, specialist: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>Dr. K. Srinivas (Surgical Gastroenterologist)</option>
                    <option>Dr. Rajesh Kumar (Chief Cardiologist)</option>
                    <option>Dr. Ananya Gupta (Orthopedic Surgeon)</option>
                    <option>Dr. M. Sitaramaiah (Nephrologist)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Suite / Room</label>
                  <input
                    type="text"
                    value={bookingForm.suiteRoom}
                    onChange={(e) => setBookingForm({ ...bookingForm, suiteRoom: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Time Slot</label>
                  <input
                    type="text"
                    value={bookingForm.timeSlot}
                    onChange={(e) => setBookingForm({ ...bookingForm, timeSlot: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Pre-Medications / IV Orders</label>
                <input
                  type="text"
                  value={bookingForm.preMedications}
                  onChange={(e) => setBookingForm({ ...bookingForm, preMedications: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0c3b28] hover:bg-[#072415] text-white px-5 py-2.5 text-xs font-bold transition-colors shadow-sm"
                >
                  Confirm & Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
