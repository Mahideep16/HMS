'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Clock,
  Calendar,
  User,
  Stethoscope,
  AlertCircle,
  CheckCircle2,
  CheckCircle,
  MessageSquare,
  CalendarPlus,
  RefreshCw,
  Phone,
  MapPin,
  ClipboardList,
  ChevronRight,
  Info,
  ShieldCheck,
  Send,
  X,
  FileCheck,
} from 'lucide-react';
import { getPatientSession } from '@/lib/patient-auth';
import {
  getPatientFollowUps,
  confirmPatientAttendance,
  rescheduleFollowUp,
  triggerWhatsAppReminder,
  calculateDaysRemaining,
  type FollowUpRecord,
} from '@/lib/followup-service';

export default function PatientFollowUpPage() {
  const [followups, setFollowups] = useState<FollowUpRecord[]>([]);
  const [activeUhid, setActiveUhid] = useState<string>('CS-2026-001041');
  const [patientName, setPatientName] = useState<string>('Patient');
  const [selectedItemForReschedule, setSelectedItemForReschedule] = useState<FollowUpRecord | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('10:30 AM');
  const [rescheduleReason, setRescheduleReason] = useState('Travelling / Personal engagement');
  const [whatsappModalData, setWhatsappModalData] = useState<{ open: boolean; message: string; record?: FollowUpRecord }>({
    open: false,
    message: '',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>({});

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const loadData = () => {
    const session = getPatientSession();
    const uhid = session ? session.uhid : 'CS-2026-001041';
    setActiveUhid(uhid);
    if (session) setPatientName(session.fullName);

    const records = getPatientFollowUps(uhid);
    setFollowups(records);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleConfirmAttendance = (id: string) => {
    const res = confirmPatientAttendance(id);
    if (res.success) {
      loadData();
      showToast('✓ Attendance Confirmed! Doctor & OPD reception have been notified.');
    }
  };

  const handleOpenWhatsAppReminder = (id: string) => {
    const res = triggerWhatsAppReminder(id);
    if (res.success) {
      const item = followups.find((f) => f.id === id);
      setWhatsappModalData({
        open: true,
        message: res.message,
        record: item,
      });
      loadData();
    }
  };

  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemForReschedule || !newDate) return;

    const res = rescheduleFollowUp(selectedItemForReschedule.id, newDate, newTime, rescheduleReason);
    if (res.success) {
      setSelectedItemForReschedule(null);
      loadData();
      showToast('✓ Follow-up slot updated! We have updated your appointment timetable.');
    }
  };

  const handleDownloadCalendar = (item: FollowUpRecord) => {
    // Generate an .ics calendar file for the patient
    const startIso = item.dueDate.replace(/-/g, '') + 'T103000Z';
    const endIso = item.dueDate.replace(/-/g, '') + 'T113000Z';
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//VARA MULTI SPECIALITY HOSPITAL//FollowUp//EN',
      'BEGIN:VEVENT',
      `SUMMARY:Doctor Follow-Up: ${item.doctorName} (${item.department})`,
      `DESCRIPTION:Doctor Advised Follow-Up (${item.intervalDays} Days Plan). Reason: ${item.reason}. Instructions: ${item.doctorInstructions}`,
      `LOCATION:${item.roomNumber}, VARA MULTI SPECIALITY HOSPITAL, Gannavaram`,
      `DTSTART:${startIso}`,
      `DTEND:${endIso}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Vara-Hospital-FollowUp-${item.dueDate}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('📅 Calendar reminder event (.ics) downloaded to your device!');
  };

  const toggleChecklistItem = (key: string) => {
    setChecklistState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const upcomingFollowUps = followups.filter((f) => f.status !== 'Completed');
  const pastFollowUps = followups.filter((f) => f.status === 'Completed');
  const primaryUpcoming = upcomingFollowUps[0];

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-emerald-900 text-white px-4 py-3 shadow-2xl border border-emerald-600 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 text-xs font-semibold">
          <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
              Care Continuity Program
            </span>
            <span className="text-xs text-brand-text-secondary">UHID: {activeUhid}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text mt-1 flex items-center gap-2">
            <Clock className="h-6 w-6 text-brand-primary" />
            Doctor Follow-Up Schedule & Care Reminders
          </h1>
          <p className="text-xs text-brand-text-secondary mt-0.5 max-w-2xl leading-relaxed">
            Never miss your doctor-advised follow-up appointment. When your doctor prescribes returning after 5 days,
            10 days, or a fortnight, your schedule, reminders, and clinical instructions appear right here.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (primaryUpcoming) handleDownloadCalendar(primaryUpcoming);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3.5 py-2 text-xs font-semibold text-brand-text hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <CalendarPlus className="h-4 w-4 text-brand-primary" />
            Sync to Calendar
          </button>
          <a
            href="tel:07947426358"
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
          >
            <Phone className="h-4 w-4" />
            OPD Helpdesk: 07947426358
          </a>
        </div>
      </div>

      {/* Highlight Stats Banner */}
      {primaryUpcoming && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-brand-border bg-gradient-to-br from-white to-emerald-50/40 p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-brand-text-secondary">Next Doctor Visit</span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <p className="mt-2 text-xl font-black text-brand-primary">
              {calculateDaysRemaining(primaryUpcoming.dueDate).label}
            </p>
            <p className="text-[11px] text-brand-text-secondary font-mono mt-0.5">
              📅 {primaryUpcoming.dueDate} • {primaryUpcoming.timeSlot}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-4 shadow-xs">
            <span className="text-xs font-semibold text-brand-text-secondary">Doctor In-Charge</span>
            <p className="mt-2 text-sm font-bold text-brand-text truncate">{primaryUpcoming.doctorName}</p>
            <p className="text-[11px] text-brand-primary font-semibold">{primaryUpcoming.department}</p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-4 shadow-xs">
            <span className="text-xs font-semibold text-brand-text-secondary">Follow-Up Plan</span>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="rounded-md bg-amber-100 text-amber-900 px-2 py-0.5 text-xs font-bold">
                {primaryUpcoming.intervalDays} Days Review
              </span>
              <span className="text-[11px] text-slate-500">Post-Visit</span>
            </div>
            <p className="text-[11px] text-brand-text-secondary truncate mt-1">{primaryUpcoming.followUpType}</p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-4 shadow-xs">
            <span className="text-xs font-semibold text-brand-text-secondary">Attendance Status</span>
            <div className="mt-2 flex items-center gap-1.5">
              {primaryUpcoming.patientConfirmed ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 text-emerald-800 px-2 py-0.5 text-xs font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirmed by You
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 text-xs font-bold">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Confirmation Awaited
                </span>
              )}
            </div>
            <p className="text-[11px] text-brand-text-secondary mt-1">
              WhatsApp &amp; SMS alerts active
            </p>
          </div>
        </div>
      )}

      {/* Active Upcoming Follow-Up Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-brand-text flex items-center gap-2">
            <Calendar className="h-5 w-5 text-brand-primary" />
            Upcoming Follow-Up Consultations ({upcomingFollowUps.length})
          </h2>
          <span className="text-xs text-brand-text-secondary">
            Prescribed during previous hospital consultation
          </span>
        </div>

        {upcomingFollowUps.length === 0 ? (
          <div className="rounded-2xl border border-brand-border bg-white p-8 text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
            <h3 className="text-sm font-bold text-brand-text">All Follow-Ups Up to Date!</h3>
            <p className="text-xs text-brand-text-secondary max-w-md mx-auto">
              You do not have any pending doctor follow-up visits scheduled right now. If your doctor advised a return visit,
              you can schedule an appointment directly.
            </p>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary px-4 py-2 text-xs font-bold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs mt-2"
            >
              + Book Doctor Consultation
            </Link>
          </div>
        ) : (
          upcomingFollowUps.map((item) => {
            const daysInfo = calculateDaysRemaining(item.dueDate);
            return (
              <div
                key={item.id}
                className="rounded-2xl border-2 border-brand-primary/20 bg-white p-6 shadow-sm hover:border-brand-primary/40 transition-all space-y-5"
              >
                {/* Top Badge Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-amber-500 text-white px-2.5 py-1 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-2xs">
                      <Clock className="h-3.5 w-3.5" />
                      Doctor Advised: {item.intervalDays}-Day Follow-Up
                    </span>

                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold flex items-center gap-1 ${
                        daysInfo.isPast
                          ? 'bg-red-100 text-red-800'
                          : daysInfo.isUrgent
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-current" />
                      {daysInfo.label}
                    </span>

                    <span className="rounded-md bg-slate-100 text-slate-700 px-2 py-0.5 text-xs font-medium">
                      Type: {item.followUpType}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] text-slate-400">Prescribed On:</span>{' '}
                    <strong className="text-xs text-slate-700 font-mono">{item.prescribedDate}</strong>
                  </div>
                </div>

                {/* Doctor & Clinic Info Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Doctor Info */}
                  <div className="lg:col-span-1 space-y-2">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                        <Stethoscope className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-brand-text">{item.doctorName}</h3>
                        <p className="text-xs text-brand-primary font-semibold">{item.department}</p>
                        <p className="text-[11px] text-brand-text-secondary">{item.doctorRole}</p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-brand-bg/70 p-3 text-xs space-y-1 border border-brand-border">
                      <p className="flex items-center gap-1.5 text-slate-700 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-brand-primary shrink-0" />
                        {item.roomNumber}
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-600 font-mono text-[11px]">
                        <Clock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                        Allocated Slot: <strong className="text-brand-text">{item.timeSlot}</strong>
                      </p>
                    </div>
                  </div>

                  {/* Clinical Reason & Doctor Advice */}
                  <div className="lg:col-span-2 space-y-3">
                    <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                        <Info className="h-4 w-4 text-amber-600 shrink-0" />
                        <span>Doctor&apos;s Review Purpose &amp; Clinical Advice:</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-900 leading-relaxed">
                        &quot;{item.reason}&quot;
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed italic border-t border-amber-200/50 pt-2">
                        {item.doctorInstructions}
                      </p>
                    </div>

                    {/* Pre-Visit Checklist (Interactive for Patient) */}
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-brand-text flex items-center gap-1.5">
                        <ClipboardList className="h-4 w-4 text-brand-primary" />
                        Pre-Visit Preparation Checklist (Tick items as you complete):
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {item.preparationChecklist.map((task, idx) => {
                          const key = `${item.id}-${idx}`;
                          const isDone = checklistState[key];
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => toggleChecklistItem(key)}
                              className={`flex items-start gap-2 text-left rounded-xl border p-2.5 transition-all cursor-pointer ${
                                isDone
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900 line-through'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-brand-primary/50'
                              }`}
                            >
                              <div
                                className={`h-4 w-4 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                                  isDone
                                    ? 'bg-emerald-600 border-emerald-600 text-white'
                                    : 'border-slate-300 bg-white'
                                }`}
                              >
                                {isDone && <CheckCircle className="h-3 w-3 stroke-[3]" />}
                              </div>
                              <span className="text-[11px] leading-tight">{task}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons Row */}
                <div className="border-t border-brand-border pt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {item.patientConfirmed ? (
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 text-emerald-800 px-3 py-1.5 text-xs font-bold">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        Attendance Confirmed ✓
                      </span>
                    ) : (
                      <button
                        onClick={() => handleConfirmAttendance(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 text-xs font-bold transition-all shadow-xs cursor-pointer"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Confirm I Will Attend
                      </button>
                    )}

                    <button
                      onClick={() => handleOpenWhatsAppReminder(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3.5 py-2 text-xs font-bold transition-all cursor-pointer"
                    >
                      <MessageSquare className="h-4 w-4 text-emerald-600" />
                      WhatsApp Reminder
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDownloadCalendar(item)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 text-xs font-semibold transition-all cursor-pointer"
                    >
                      <CalendarPlus className="h-4 w-4 text-slate-500" />
                      Add to Calendar
                    </button>

                    <button
                      onClick={() => {
                        setSelectedItemForReschedule(item);
                        setNewDate(item.dueDate);
                        setNewTime(item.timeSlot);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 text-xs font-semibold transition-all cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-slate-500" />
                      Request Date Change
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Past Follow-Ups & History */}
      {pastFollowUps.length > 0 && (
        <div className="rounded-2xl border border-brand-border bg-white shadow-xs overflow-hidden">
          <div className="border-b border-brand-border bg-brand-light/30 px-6 py-4 flex items-center justify-between">
            <h3 className="font-bold text-xs text-brand-text flex items-center gap-2">
              <FileCheck className="h-4 w-4 text-emerald-700" />
              Completed Follow-Up Reviews ({pastFollowUps.length})
            </h3>
            <span className="text-xs text-slate-500">Documented in Medical EMR</span>
          </div>

          <div className="divide-y divide-brand-border">
            {pastFollowUps.map((item) => (
              <div key={item.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-emerald-100 text-emerald-800 px-2 py-0.5 text-xs font-bold">
                      Completed ✓
                    </span>
                    <strong className="text-sm text-brand-text">{item.doctorName}</strong>
                    <span className="text-xs text-brand-text-secondary">• {item.department}</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800">{item.reason}</p>
                  {item.doctorClinicalRemarks && (
                    <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2 border border-slate-200">
                      Doctor Clinical Outcome: {item.doctorClinicalRemarks}
                    </p>
                  )}
                </div>

                <div className="text-right shrink-0">
                  <p className="text-xs text-slate-500 font-mono">Date Attended:</p>
                  <strong className="text-xs text-slate-800 font-mono">{item.dueDate}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Educational & Clinical Guidance Box */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-6 space-y-3 text-xs text-blue-950">
        <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
          <ShieldCheck className="h-5 w-5 text-blue-700" />
          <span>Why is attending your 5-day / 10-day follow-up essential?</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-slate-700 pt-1">
          <div className="rounded-xl bg-white/80 p-3.5 border border-blue-100 space-y-1">
            <strong className="text-blue-900 block font-bold">1. Medicine Dose Titration</strong>
            <p className="text-[11px] leading-relaxed">
              Cardiology, BP, and diabetes medications need fine-tuning after 5 to 10 days to ensure safety and perfect symptom relief.
            </p>
          </div>
          <div className="rounded-xl bg-white/80 p-3.5 border border-blue-100 space-y-1">
            <strong className="text-blue-900 block font-bold">2. Wound &amp; Surgical Healing</strong>
            <p className="text-[11px] leading-relaxed">
              Post-operative dressings and sutures must be inspected to prevent surgical site infections and accelerate tissue recovery.
            </p>
          </div>
          <div className="rounded-xl bg-white/80 p-3.5 border border-blue-100 space-y-1">
            <strong className="text-blue-900 block font-bold">3. Review Lab &amp; Scan Reports</strong>
            <p className="text-[11px] leading-relaxed">
              Tests ordered during first consultation (blood cultures, biopsies, ECG) are reviewed together with your doctor.
            </p>
          </div>
        </div>
      </div>

      {/* Reschedule Modal */}
      {selectedItemForReschedule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4 text-xs">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Request Follow-Up Date Change</h3>
                <p className="text-[11px] text-slate-500">
                  {selectedItemForReschedule.doctorName} ({selectedItemForReschedule.department})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItemForReschedule(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleRescheduleSubmit} className="space-y-3.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">New Preferred Date</label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Preferred Time Slot</label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white"
                >
                  <option value="09:30 AM">09:30 AM - Morning Slot</option>
                  <option value="10:30 AM">10:30 AM - Morning Slot</option>
                  <option value="11:30 AM">11:30 AM - Late Morning</option>
                  <option value="03:00 PM">03:00 PM - Afternoon Slot</option>
                  <option value="04:30 PM">04:30 PM - Evening Slot</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Reason for Rescheduling</label>
                <input
                  type="text"
                  value={rescheduleReason}
                  onChange={(e) => setRescheduleReason(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white"
                  placeholder="e.g. Out of station, need weekend slot"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setSelectedItemForReschedule(null)}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-brand-primary hover:bg-brand-primary-dark text-white px-4 py-2 font-bold shadow-xs"
                >
                  Confirm New Date
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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
                  <h3 className="text-sm font-bold text-slate-900">WhatsApp Reminder Ready</h3>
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
              <p className="text-slate-600">
                This reminder has been dispatched to your registered WhatsApp mobile number. You can also copy the text
                or open it directly in WhatsApp:
              </p>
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
