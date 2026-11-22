'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  User,
  Plus,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { getPatientSession } from '@/lib/patient-auth';
import { getStoredPatients } from '@/lib/patient-service';
import {
  getStoredAppointments,
  rescheduleAppointment,
  cancelAppointment,
  getLocalDateString,
  getTomorrowDateString,
  getAvailableSlotsForDate,
  getNextAvailableAppointment,
} from '@/lib/appointment-service';
import type { Appointment } from '@/lib/types';

export default function PatientAppointmentsPage() {
  const initialNext = React.useMemo(() => getNextAvailableAppointment(), []);
  const todayStr = getLocalDateString();
  const tomorrowStr = getTomorrowDateString();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [rescheduleModalApt, setRescheduleModalApt] = useState<Appointment | null>(null);
  const [newDate, setNewDate] = useState(initialNext.date);
  const [newTime, setNewTime] = useState(initialNext.slot);

  const availableRescheduleSlots = React.useMemo(() => {
    return getAvailableSlotsForDate(newDate, rescheduleModalApt?.doctorId);
  }, [newDate, rescheduleModalApt?.doctorId]);

  const loadAppointments = () => {
    const session = getPatientSession();
    if (!session) return;
    const all = getStoredAppointments();
    setAppointments(all.filter((a) => a.uhid === session.uhid));
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleCancel = (id: string) => {
    if (confirm('Are you sure you want to cancel this appointment slot?')) {
      cancelAppointment(id);
      loadAppointments();
    }
  };

  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleModalApt) return;

    const res = rescheduleAppointment(rescheduleModalApt.id, newDate, newTime);
    if (!res.success) {
      alert(res.error);
    } else {
      alert('Your appointment has been rescheduled successfully.');
      setRescheduleModalApt(null);
      loadAppointments();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text">My Appointments & Token Queue</h1>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            View scheduled consultations, live token numbers, and manage appointment bookings.
          </p>
        </div>
        <Link
          href="/book-appointment"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
        >
          <Plus className="h-4 w-4" /> Book New Consultation
        </Link>
      </div>

      {/* Doctor Follow-Up Banner */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white shrink-0 shadow-2xs">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <strong className="block font-bold text-slate-900">
              Doctor Advised 5-Day / 10-Day Follow-Up Review?
            </strong>
            <p className="text-slate-600 text-[11px] mt-0.5">
              Check your doctor&apos;s return schedule, pre-visit fasting instructions, and WhatsApp reminders in the Follow-Up Hub.
            </p>
          </div>
        </div>
        <Link
          href="/patient/follow-up"
          className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-2 font-bold shrink-0 transition-all shadow-2xs text-center"
        >
          View Follow-Up Plan →
        </Link>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white shadow-xs overflow-hidden">
        <div className="border-b border-brand-border bg-brand-light/30 px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-xs text-brand-text">Consultation History ({appointments.length})</span>
        </div>

        <div className="divide-y divide-brand-border">
          {appointments.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No appointments found for your UHID record.
            </div>
          ) : (
            appointments.map((apt) => (
              <div key={apt.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-brand-bg/40">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-brand-light px-2 py-0.5 text-xs font-bold text-brand-primary">
                      Token #{apt.tokenNumber}
                    </span>
                    <strong className="text-sm text-brand-text">{apt.doctorName}</strong>
                    <span className="text-xs text-brand-text-secondary">• {apt.department}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono">
                    Ref: {apt.appointmentNumber} • Date: <strong className="text-brand-text">{apt.date}</strong> at {apt.time}
                  </p>
                  <p className="text-xs text-slate-600">Chief Complaint: {apt.chiefComplaint || 'Consultation'}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      apt.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : apt.status === 'cancelled'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {apt.status}
                  </span>

                  {apt.status === 'scheduled' || apt.status === 'confirmed' ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setRescheduleModalApt(apt)}
                        className="rounded border border-brand-border px-3 py-1.5 text-xs font-medium text-brand-text hover:bg-brand-bg"
                      >
                        Reschedule
                      </button>
                      <button
                        onClick={() => handleCancel(apt.id)}
                        className="rounded border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Reschedule Modal */}
      {rescheduleModalApt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-brand-border animate-in fade-in zoom-in-95 text-xs">
            <h3 className="font-bold text-base text-brand-text">Reschedule Consultation</h3>
            <p className="text-slate-500 mt-1">
              Select new date and slot for {rescheduleModalApt.doctorName} ({rescheduleModalApt.department}).
            </p>

            <form onSubmit={handleRescheduleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">New Date</label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  min={todayStr}
                  className="w-full rounded-lg border border-brand-border p-2 font-mono focus:border-brand-primary focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">New Time Slot</label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full rounded-lg border border-brand-border bg-white p-2 font-mono focus:border-brand-primary focus:outline-hidden"
                >
                  {availableRescheduleSlots.map((item) => (
                    <option key={item.slot} value={item.slot} disabled={!item.available}>
                      {item.slot} {item.available ? '(Available)' : item.reason === 'past' ? '(Expired / Passed)' : '(Booked)'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRescheduleModalApt(null)}
                  className="rounded-lg border border-brand-border px-4 py-2 font-medium text-brand-text"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-brand-primary px-4 py-2 font-semibold text-white hover:bg-brand-primary-dark"
                >
                  Confirm Reschedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
