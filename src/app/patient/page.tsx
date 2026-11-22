'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  FileText,
  Receipt,
  HeartPulse,
  Activity,
  AlertTriangle,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  CheckCircle,
  MessageSquare,
  Stethoscope,
  Send,
  X,
  MapPin,
  ClipboardList,
  UtensilsCrossed,
} from 'lucide-react';
import { getPatientSession } from '@/lib/patient-auth';
import { getStoredPatients } from '@/lib/patient-service';
import { getStoredAppointments } from '@/lib/appointment-service';
import { getStoredLabOrders, getStoredRadiologyStudies } from '@/lib/diagnostic-service';
import { getStoredInvoices } from '@/lib/billing-service';
import { getPatientDietPlan, type PatientDietPlan } from '@/lib/diet-service';
import {
  getPatientFollowUps,
  confirmPatientAttendance,
  triggerWhatsAppReminder,
  calculateDaysRemaining,
  type FollowUpRecord,
} from '@/lib/followup-service';
import type { Patient, Appointment } from '@/lib/types';
import type { LabTestOrder, RadiologyStudy } from '@/lib/diagnostic-types';
import type { HospitalInvoice } from '@/lib/billing-types';

export default function PatientDashboardPage() {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [labOrders, setLabOrders] = useState<LabTestOrder[]>([]);
  const [radiology, setRadiology] = useState<RadiologyStudy[]>([]);
  const [invoices, setInvoices] = useState<HospitalInvoice[]>([]);
  const [followups, setFollowups] = useState<FollowUpRecord[]>([]);
  const [dietPlan, setDietPlan] = useState<PatientDietPlan | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [whatsappModalData, setWhatsappModalData] = useState<{ open: boolean; message: string }>({
    open: false,
    message: '',
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const loadAll = () => {
    const session = getPatientSession();
    if (!session) return;

    const patients = getStoredPatients();
    const curr = patients.find((p) => p.id === session.patientId) || patients[0];
    setPatient(curr);

    // Filter medical history strictly by patient UHID (Privacy Guard)
    const allApts = getStoredAppointments();
    setAppointments(allApts.filter((a) => a.uhid === curr?.uhid));

    const allLabs = getStoredLabOrders();
    setLabOrders(allLabs.filter((l) => l.uhid === curr?.uhid));

    const allRad = getStoredRadiologyStudies();
    setRadiology(allRad.filter((r) => r.uhid === curr?.uhid));

    const allInvs = getStoredInvoices();
    setInvoices(allInvs.filter((i) => i.uhid === curr?.uhid));

    // Follow-ups & Diet Plan
    const fupList = getPatientFollowUps(curr?.uhid || session.uhid);
    setFollowups(fupList);

    const dPlan = getPatientDietPlan(curr?.uhid || session.uhid);
    if (dPlan) setDietPlan(dPlan);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleConfirmFollowUp = (id: string) => {
    const res = confirmPatientAttendance(id);
    if (res.success) {
      loadAll();
      showToast('✓ Attendance Confirmed! Doctor & OPD reception have been notified.');
    }
  };

  const handleWhatsAppReminder = (id: string) => {
    const res = triggerWhatsAppReminder(id);
    if (res.success) {
      setWhatsappModalData({ open: true, message: res.message });
      loadAll();
    }
  };

  if (!patient) {
    return <div className="p-8 text-center text-xs text-slate-500">Loading verified health profile...</div>;
  }

  const upcomingApt = appointments.find((a) => a.status === 'scheduled' || a.status === 'confirmed');
  const outstandingBalance = invoices.reduce((acc, i) => acc + i.balanceDue, 0);

  // Active upcoming follow-up advised by doctor (e.g. 5 days / 10 days)
  const nextFollowUp = followups.find((f) => f.status !== 'Completed');
  const nextFollowUpDays = nextFollowUp ? calculateDaysRemaining(nextFollowUp.dueDate) : null;

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-emerald-900 text-white px-4 py-3 shadow-2xl border border-emerald-600 flex items-center gap-3 animate-in fade-in text-xs font-semibold">
          <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Patient Welcome Banner */}
      <div className="rounded-2xl border border-brand-border bg-gradient-to-r from-brand-primary to-brand-primary-dark p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              Verified Patient Health Record
            </span>
            <span className="text-xs text-emerald-100 font-mono">Blood: {patient.bloodGroup}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight mt-1">
            Welcome back, {patient.firstName} {patient.lastName}
          </h1>
          <p className="text-xs text-emerald-100 mt-0.5">
            UHID: <strong className="font-mono">{patient.uhid}</strong> • Gender: {patient.gender} • Emergency Contact: {patient.emergencyContactName} ({patient.emergencyContactPhone})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/patient/follow-up"
            className="rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 px-4 py-2.5 text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
          >
            <Clock className="h-4 w-4" />
            My Follow-Up Plan
          </Link>
          <Link
            href="/book-appointment"
            className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-brand-primary hover:bg-emerald-50 transition-colors shadow-2xs"
          >
            + Book OPD Appointment
          </Link>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* HIGHLIGHT FEATURE: DOCTOR'S NEXT FOLLOW-UP TIMETABLE & REMINDER BANNER    */}
      {/* ========================================================================= */}
      {nextFollowUp && nextFollowUpDays && (
        <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-white p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/80 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-white shadow-2xs">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-900">
                    Doctor Advised: {nextFollowUp.intervalDays}-Day Follow-Up Plan
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      nextFollowUpDays.isUrgent
                        ? 'bg-red-100 text-red-800 animate-pulse'
                        : 'bg-amber-200 text-amber-900'
                    }`}
                  >
                    ⏳ {nextFollowUpDays.label}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Prescribed on {nextFollowUp.prescribedDate} during your hospital consultation
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/patient/follow-up"
                className="text-xs font-bold text-amber-900 hover:text-amber-800 hover:underline flex items-center gap-1"
              >
                View Full Follow-Up Plan <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Doctor Info */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Doctor In-Charge</span>
              <p className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Stethoscope className="h-4 w-4 text-emerald-700" />
                {nextFollowUp.doctorName}
              </p>
              <p className="text-emerald-800 font-semibold text-[11px]">{nextFollowUp.department}</p>
              <p className="text-slate-600 text-[11px] flex items-center gap-1">
                <MapPin className="h-3 w-3 text-slate-400" />
                {nextFollowUp.roomNumber}
              </p>
            </div>

            {/* Reason & Date */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Scheduled Date &amp; Purpose</span>
              <p className="font-mono font-bold text-slate-900 text-xs">
                📅 {nextFollowUp.dueDate} at {nextFollowUp.timeSlot}
              </p>
              <p className="text-slate-700 font-medium text-[11px] leading-relaxed line-clamp-2">
                &quot;{nextFollowUp.reason}&quot;
              </p>
            </div>

            {/* Preparation / Fasting Alert */}
            <div className="rounded-xl bg-white/90 border border-amber-200 p-3 space-y-1.5 shadow-2xs">
              <span className="text-[10px] font-bold uppercase text-amber-900 tracking-wider flex items-center gap-1">
                <ClipboardList className="h-3.5 w-3.5 text-amber-600" />
                Instructions Before Visit:
              </span>
              <p className="text-[11px] text-slate-700 leading-snug line-clamp-2">
                {nextFollowUp.doctorInstructions}
              </p>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/60">
            <div className="flex items-center gap-2">
              {nextFollowUp.patientConfirmed ? (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 text-emerald-800 px-3 py-1.5 text-xs font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Attendance Confirmed ✓
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => handleConfirmFollowUp(nextFollowUp.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-1.5 text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirm I Will Attend
                </button>
              )}

              <button
                type="button"
                onClick={() => handleWhatsAppReminder(nextFollowUp.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-800 px-3 py-1.5 text-xs font-bold transition-all cursor-pointer shadow-2xs"
              >
                <MessageSquare className="h-3.5 w-3.5 text-emerald-600" />
                Send WhatsApp Alert
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <Link
                href="/patient/follow-up"
                className="rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3 py-1.5 font-semibold transition-all"
              >
                Request Date Change
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Allergies & Safety Notice if any */}
      {patient.allergies && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-xs text-amber-900">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong className="block font-bold">Documented Clinical Allergies:</strong>
            <p className="mt-0.5 text-amber-800">{patient.allergies}</p>
          </div>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {/* Next Follow-Up Metric */}
        <Link
          href="/patient/follow-up"
          className="rounded-xl border border-brand-border bg-white p-4 shadow-xs hover:border-brand-primary transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Doctor Follow-Up</span>
            <Clock className="h-4 w-4 text-amber-600 group-hover:scale-110 transition-transform" />
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {nextFollowUp ? `${nextFollowUp.intervalDays} Days` : 'Up to Date'}
          </p>
          <p className="mt-1 text-xs text-brand-text-secondary truncate">
            {nextFollowUpDays ? nextFollowUpDays.label : 'No pending reviews'}
          </p>
        </Link>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Consultations</span>
            <Calendar className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-text">{appointments.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Total hospital visits</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Diagnostic Reports</span>
            <FileText className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-blue-600">{labOrders.length + radiology.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">LIS & Radiology Scans</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Outstanding Bills</span>
            <Receipt className="h-4 w-4 text-brand-text-secondary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-text">₹{outstandingBalance.toLocaleString()}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">
            {outstandingBalance === 0 ? 'All bills cleared ✓' : 'Payment required'}
          </p>
        </div>
      </div>

      {/* Split Grid: Next Appointment, Diet & Diagnostic Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Next Appointment Card */}
        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-brand-border pb-3">
            <h3 className="font-bold text-sm text-brand-text flex items-center gap-2">
              <Calendar className="h-4 w-4 text-brand-primary" />
              Upcoming OPD Appointment
            </h3>
            <Link
              href="/patient/appointments"
              className="text-xs font-semibold text-brand-primary hover:underline"
            >
              View All ({appointments.length})
            </Link>
          </div>

          {upcomingApt ? (
            <div className="rounded-xl bg-brand-bg p-4 border border-brand-border space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="rounded bg-brand-primary text-white px-2 py-0.5 text-[10px] font-bold">
                    Token #{upcomingApt.tokenNumber}
                  </span>
                  <h4 className="font-bold text-sm text-brand-text mt-1.5">{upcomingApt.doctorName}</h4>
                  <p className="text-xs text-brand-primary font-medium">{upcomingApt.department}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold font-mono text-xs text-brand-text">{upcomingApt.date}</p>
                  <p className="text-xs text-slate-500 font-mono">{upcomingApt.time}</p>
                </div>
              </div>
              <p className="text-xs text-brand-text-secondary">
                Reason: {upcomingApt.chiefComplaint || 'Routine medical review'}
              </p>
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-400">
              No upcoming appointments scheduled.{' '}
              <Link href="/book-appointment" className="text-brand-primary font-semibold hover:underline">
                Book consultation now
              </Link>
            </div>
          )}
        </div>

        {/* Prescribed Clinical Diet Card */}
        {dietPlan && (
          <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <h3 className="font-bold text-sm text-brand-text flex items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 text-emerald-700" />
                Clinical Diet Plan
              </h3>
              <Link
                href="/patient/diet"
                className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1"
              >
                Full Timetable →
              </Link>
            </div>

            <div className="rounded-xl bg-emerald-50/60 p-4 border border-emerald-200/80 space-y-3">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <span className="rounded bg-emerald-800 text-white px-2 py-0.5 text-[10px] font-bold">
                    {dietPlan.dietTitle}
                  </span>
                  <p className="text-xs text-slate-700 font-medium mt-1.5">
                    Dr. {dietPlan.doctorName} ({dietPlan.department})
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-500 font-mono">Calories</span>
                  <p className="font-bold text-xs text-emerald-900">{dietPlan.dailyCalories}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-emerald-200/60">
                <div className="rounded-lg bg-white p-2 border border-emerald-100">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase block">Breakfast</span>
                  <p className="text-slate-700 truncate">{dietPlan.meals.breakfast.menu[0]}</p>
                </div>
                <div className="rounded-lg bg-white p-2 border border-emerald-100">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase block">Lunch</span>
                  <p className="text-slate-700 truncate">{dietPlan.meals.lunch.menu[0]}</p>
                </div>
              </div>

              <p className="text-[11px] text-emerald-900 italic font-medium">
                ⚠️ {dietPlan.specialRestriction}
              </p>
            </div>
          </div>
        )}

        {/* Recent Lab & Diagnostic Reports */}
        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-brand-border pb-3">
            <h3 className="font-bold text-sm text-brand-text flex items-center gap-2">
              <FileText className="h-4 w-4 text-brand-primary" />
              Recent Diagnostic Reports
            </h3>
            <Link
              href="/patient/medical-records"
              className="text-xs font-semibold text-brand-primary hover:underline"
            >
              All Reports
            </Link>
          </div>

          <div className="space-y-3">
            {labOrders.slice(0, 2).map((lab) => (
              <div
                key={lab.id}
                className="rounded-xl border border-brand-border p-3 flex items-center justify-between hover:bg-brand-bg/50"
              >
                <div>
                  <h4 className="font-bold text-xs text-brand-text">{lab.testName}</h4>
                  <p className="text-[11px] text-brand-text-secondary">
                    {lab.department} • Barcode: {lab.barcode}
                  </p>
                </div>
                <div className="text-right">
                  <span className="rounded bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                    {lab.status}
                  </span>
                  <Link
                    href="/patient/medical-records"
                    className="block text-[11px] text-brand-primary font-semibold mt-1 hover:underline"
                  >
                    View Result →
                  </Link>
                </div>
              </div>
            ))}

            {radiology.slice(0, 1).map((rad) => (
              <div
                key={rad.id}
                className="rounded-xl border border-brand-border p-3 flex items-center justify-between hover:bg-brand-bg/50"
              >
                <div>
                  <h4 className="font-bold text-xs text-brand-text">
                    {rad.modality}: {rad.bodyPart}
                  </h4>
                  <p className="text-[11px] text-brand-text-secondary">{rad.clinicalIndication}</p>
                </div>
                <div className="text-right">
                  <span className="rounded bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                    Report Signed
                  </span>
                  <Link
                    href="/patient/medical-records"
                    className="block text-[11px] text-brand-primary font-semibold mt-1 hover:underline"
                  >
                    View Impression →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WhatsApp Message Preview Modal */}
      {whatsappModalData.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4 text-xs">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">WhatsApp Reminder Dispatched</h3>
                  <p className="text-[11px] text-slate-500">Auto-formatted for your mobile phone</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappModalData({ open: false, message: '' })}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 font-mono text-[11px] text-slate-800 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                {whatsappModalData.message}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(whatsappModalData.message);
                  showToast('✓ WhatsApp reminder text copied to clipboard!');
                }}
                className="rounded-xl border border-slate-300 px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Copy Text
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(whatsappModalData.message)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 font-bold shadow-xs"
              >
                <Send className="h-3.5 w-3.5" />
                Open WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
