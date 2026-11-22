'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  CheckCircle2,
  Stethoscope,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { DOCTORS_DIRECTORY } from '@/lib/doctor-service';
import type { Doctor } from '@/lib/types';
import {
  getStoredAppointments,
  bookAppointment,
  getLocalDateString,
  getTomorrowDateString,
  getAvailableSlotsForDate,
  getNextAvailableAppointment,
  isSlotInPast,
  STANDARD_OPD_SLOTS,
} from '@/lib/appointment-service';
import { getStoredPatients } from '@/lib/patient-service';
import { dispatchNotification } from '@/lib/notification-service';

function BookAppointmentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const preselectedDocId = searchParams.get('doctorId') || '';

  // Calculate real-time intelligent default slot and date
  const initialSchedule = React.useMemo(() => getNextAvailableAppointment(), []);
  const todayStr = getLocalDateString();
  const tomorrowStr = getTomorrowDateString();

  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedDoctorId, setSelectedDoctorId] = useState(preselectedDocId);
  const [selectedDate, setSelectedDate] = useState(initialSchedule.date);
  const [selectedSlot, setSelectedSlot] = useState(initialSchedule.slot);

  // Patient Info
  const [isExistingPatient, setIsExistingPatient] = useState(false);
  const [uhid, setUhid] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [chiefComplaint, setChiefComplaint] = useState('');

  // Confirmation state
  const [bookingConfirmed, setBookingConfirmed] = useState<any | null>(null);

  // Departments list
  const departments = ['All', 'Cardiology', 'Orthopedics', 'General Medicine', 'Pediatrics'];

  const filteredDoctors = DOCTORS_DIRECTORY.filter((d: Doctor) =>
    selectedDept === 'All' ? true : d.department.toLowerCase().includes(selectedDept.toLowerCase())
  );

  const selectedDoctor = DOCTORS_DIRECTORY.find((d: Doctor) => d.id === selectedDoctorId) || filteredDoctors[0];

  // Dynamic slot availability for the selected date & doctor
  const availableSlotsList = React.useMemo(() => {
    return getAvailableSlotsForDate(selectedDate, selectedDoctor?.id);
  }, [selectedDate, selectedDoctor?.id]);

  const hasAnyAvailableSlot = availableSlotsList.some((s) => s.available);
  const isSelectedDateToday = selectedDate === todayStr;
  const isSelectedDatePast = selectedDate < todayStr;

  // Auto-switch slot if current selectedSlot is invalid or expired
  useEffect(() => {
    const isCurrentValid = availableSlotsList.some((s) => s.slot === selectedSlot && s.available);
    if (!isCurrentValid) {
      const firstValid = availableSlotsList.find((s) => s.available);
      if (firstValid) {
        setSelectedSlot(firstValid.slot);
      } else {
        setSelectedSlot('');
      }
    }
  }, [availableSlotsList, selectedSlot]);

  const handleUHIDLookup = () => {
    const patients = getStoredPatients();
    const found = patients.find((p) => p.uhid.toLowerCase() === uhid.trim().toLowerCase());
    if (found) {
      setFirstName(found.firstName);
      setLastName(found.lastName);
      setPhone(found.phone);
      setEmail(found.email || '');
    } else {
      alert('No patient record found matching this UHID.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor) return;

    if (!selectedSlot) {
      alert('Please select a valid upcoming time slot.');
      return;
    }

    if (isSlotInPast(selectedDate, selectedSlot)) {
      alert(`The selected slot (${selectedSlot} on ${selectedDate}) has already passed. Please select an upcoming slot or book for tomorrow.`);
      return;
    }

    const patientName = `${firstName.trim()} ${lastName.trim()}`;
    const cleanPhone = phone.trim();

    // Check slot clash or schedule using established appointment-service
    const result = bookAppointment({
      patientId: `pat-online-${Date.now()}`,
      patientName,
      patientPhone: cleanPhone,
      uhid: uhid || `CS-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      department: selectedDoctor.department,
      date: selectedDate,
      time: selectedSlot,
      type: isExistingPatient ? 'Follow-up' : 'New Consultation',
      chiefComplaint,
    });

    if (!result.success) {
      alert(result.error);
      return;
    }

    // Dispatch automated confirmation alert to notification center
    dispatchNotification({
      recipientId: result.appointment?.patientId || 'pat-guest',
      recipientPhone: cleanPhone,
      recipientEmail: email,
      category: 'appointment',
      title: 'Appointment Confirmed',
      message: `Your consultation with ${selectedDoctor.name} (${selectedDoctor.department}) is confirmed for ${selectedDate} at ${selectedSlot}. Token #${result.appointment?.tokenNumber}.`,
      channel: 'SMS',
      actionUrl: '/patient/appointments',
    });

    setBookingConfirmed(result.appointment);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {bookingConfirmed ? (
        <div className="rounded-2xl border border-brand-border bg-white p-8 text-center space-y-6 shadow-md animate-in fade-in zoom-in-95">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-brand-primary mx-auto">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div className="space-y-2">
            <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
              Token #{bookingConfirmed.tokenNumber}
            </span>
            <h2 className="text-2xl font-bold text-brand-text">OPD Appointment Confirmed!</h2>
            <p className="text-xs text-brand-text-secondary">
              Appointment Reference: <strong className="font-mono text-brand-text">{bookingConfirmed.appointmentNumber}</strong>
            </p>
          </div>

          <div className="rounded-xl bg-brand-bg p-5 text-xs text-brand-text space-y-2 max-w-md mx-auto text-left border border-brand-border">
            <p><strong>Patient Name:</strong> {bookingConfirmed.patientName}</p>
            <p><strong>Doctor:</strong> {bookingConfirmed.doctorName} ({bookingConfirmed.department})</p>
            <p><strong>Date & Time:</strong> {bookingConfirmed.date} at {bookingConfirmed.time}</p>
            <p><strong>UHID:</strong> {bookingConfirmed.uhid || 'Will be generated at desk'}</p>
            <p><strong>Consultation Fee:</strong> ₹{selectedDoctor?.consultationFee} (Pay at Hospital Counter)</p>
          </div>

          <p className="text-xs text-brand-text-secondary">
            An SMS confirmation has been dispatched to {bookingConfirmed.patientPhone}. Please arrive 15 minutes prior to your slot.
          </p>

          <div className="flex justify-center gap-3 pt-4">
            <button
              onClick={() => window.print()}
              className="rounded-lg border border-brand-border px-4 py-2 text-xs font-semibold text-brand-text hover:bg-brand-bg"
            >
              Print Slip
            </button>
            <Link
              href="/patient/login"
              className="rounded-lg bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-primary-dark shadow-2xs"
            >
              Go to Patient Portal
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="space-y-2 border-b border-brand-border pb-4">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Online Outpatient Booking</span>
            <h1 className="text-3xl font-extrabold text-brand-text">Book a Doctor Consultation</h1>
            <p className="text-xs text-brand-text-secondary">
              Select your speciality, doctor, preferred date and time slot with zero booking surcharge.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Doctor & Department */}
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-sm text-brand-text flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-brand-primary" />
                Step 1: Select Department & Doctor
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-brand-text mb-1">Department</label>
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="w-full rounded-lg border border-brand-border bg-white p-2.5 focus:border-brand-primary focus:outline-hidden"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-brand-text mb-1">Consultant Doctor</label>
                  <select
                    value={selectedDoctor?.id}
                    onChange={(e) => setSelectedDoctorId(e.target.value)}
                    className="w-full rounded-lg border border-brand-border bg-white p-2.5 focus:border-brand-primary focus:outline-hidden"
                  >
                    {filteredDoctors.map((doc: Doctor) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} — {doc.specialization} (₹{doc.consultationFee})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedDoctor && (
                <div className="rounded-lg bg-brand-bg p-3 border border-brand-border text-xs flex justify-between items-center">
                  <div>
                    <strong className="text-brand-text">{selectedDoctor.name}</strong>
                    <span className="text-slate-500 block">{selectedDoctor.qualification} • {selectedDoctor.experienceYears} Years Exp</span>
                  </div>
                  <span className="font-bold text-brand-primary text-sm">₹{selectedDoctor.consultationFee}</span>
                </div>
              )}
            </div>

            {/* Step 2: Date & Slot */}
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <h3 className="font-bold text-sm text-brand-text flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-brand-primary" />
                  Step 2: Choose Date & Time Slot
                </h3>
                {isSelectedDateToday && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 border border-blue-200">
                    <Clock className="h-3 w-3" /> Same-Day Online OPD
                  </span>
                )}
              </div>

              {/* Real-time Status Alert when today's OPD is closed or past */}
              {isSelectedDateToday && !hasAnyAvailableSlot && (
                <div className="rounded-xl border border-amber-300 bg-amber-50/90 p-4 text-xs space-y-2.5 animate-in fade-in">
                  <div className="flex items-center gap-2 font-bold text-amber-950">
                    <Clock className="h-4 w-4 text-amber-700 shrink-0" />
                    <span>Today&apos;s OPD Consultations Are Closed</span>
                  </div>
                  <p className="text-amber-900 leading-relaxed">
                    All outpatient consultation slots for today ({selectedDate}) have already concluded.
                    The earliest available doctor consultations are open for <strong>Tomorrow ({tomorrowStr})</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedDate(tomorrowStr)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 text-white px-4 py-2 text-xs font-bold hover:bg-emerald-900 transition-all shadow-xs cursor-pointer"
                  >
                    <Calendar className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Book for Tomorrow ({tomorrowStr}) →</span>
                  </button>
                </div>
              )}

              {isSelectedDatePast && (
                <div className="rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800 font-semibold flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                  <span>The selected date ({selectedDate}) is in the past. Please select today or an upcoming date.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-brand-text mb-1">Consultation Date</label>
                  <input
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={todayStr}
                    className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden text-xs bg-white"
                  />
                  <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-500">
                    <button
                      type="button"
                      onClick={() => setSelectedDate(todayStr)}
                      className={`font-semibold hover:underline cursor-pointer ${selectedDate === todayStr ? 'text-emerald-700 font-bold' : ''}`}
                    >
                      Today
                    </button>
                    <span>&bull;</span>
                    <button
                      type="button"
                      onClick={() => setSelectedDate(tomorrowStr)}
                      className={`font-semibold hover:underline cursor-pointer ${selectedDate === tomorrowStr ? 'text-emerald-700 font-bold' : ''}`}
                    >
                      Tomorrow
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-brand-text mb-1">
                    Available Slot {selectedSlot ? `(${selectedSlot})` : ''}
                  </label>
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    disabled={!hasAnyAvailableSlot}
                    className="w-full rounded-lg border border-brand-border bg-white p-2.5 font-mono focus:border-brand-primary focus:outline-hidden text-xs disabled:bg-slate-100 disabled:text-slate-400"
                  >
                    {!hasAnyAvailableSlot ? (
                      <option value="" disabled>
                        No upcoming slots available for this date
                      </option>
                    ) : (
                      availableSlotsList.map((item) => (
                        <option
                          key={item.slot}
                          value={item.slot}
                          disabled={!item.available}
                        >
                          {item.slot} {item.available ? '(Available)' : item.reason === 'past' ? '(Expired / Passed)' : '(Booked)'}
                        </option>
                      ))
                    )}
                  </select>
                </div>
              </div>

              {/* Visual Interactive Time Slot Badges (Morning & Evening OPD) */}
              <div className="pt-2 border-t border-brand-border/60 space-y-3">
                <span className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider font-mono">
                  Select Consultation Window:
                </span>

                {/* Morning OPD Window */}
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 mb-1.5 block">
                    Morning OPD (09:00 AM - 01:00 PM)
                  </span>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {availableSlotsList.slice(0, 8).map((item) => {
                      const isSelected = selectedSlot === item.slot;
                      return (
                        <button
                          key={item.slot}
                          type="button"
                          disabled={!item.available}
                          onClick={() => setSelectedSlot(item.slot)}
                          className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-emerald-700 text-white shadow-xs ring-2 ring-emerald-500/50'
                              : item.available
                              ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 cursor-pointer'
                              : item.reason === 'past'
                              ? 'bg-slate-100 text-slate-400 line-through cursor-not-allowed border border-slate-200'
                              : 'bg-amber-50 text-amber-600 cursor-not-allowed border border-amber-200'
                          }`}
                          title={
                            item.available
                              ? 'Click to select this slot'
                              : item.reason === 'past'
                              ? 'This slot time has already passed for today'
                              : 'Slot fully booked'
                          }
                        >
                          <span>{item.slot}</span>
                          {!item.available && (
                            <span className="text-[9px] font-normal no-underline">
                              {item.reason === 'past' ? 'Passed' : 'Full'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Evening OPD Window */}
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 mb-1.5 block">
                    Evening OPD (04:30 PM - 07:00 PM)
                  </span>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {availableSlotsList.slice(8).map((item) => {
                      const isSelected = selectedSlot === item.slot;
                      return (
                        <button
                          key={item.slot}
                          type="button"
                          disabled={!item.available}
                          onClick={() => setSelectedSlot(item.slot)}
                          className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-emerald-700 text-white shadow-xs ring-2 ring-emerald-500/50'
                              : item.available
                              ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 cursor-pointer'
                              : item.reason === 'past'
                              ? 'bg-slate-100 text-slate-400 line-through cursor-not-allowed border border-slate-200'
                              : 'bg-amber-50 text-amber-600 cursor-not-allowed border border-amber-200'
                          }`}
                          title={
                            item.available
                              ? 'Click to select this slot'
                              : item.reason === 'past'
                              ? 'This slot time has already passed for today'
                              : 'Slot fully booked'
                          }
                        >
                          <span>{item.slot}</span>
                          {!item.available && (
                            <span className="text-[9px] font-normal no-underline">
                              {item.reason === 'past' ? 'Passed' : 'Full'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Patient Demographics */}
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <h3 className="font-bold text-sm text-brand-text flex items-center gap-2">
                  <User className="h-4 w-4 text-brand-primary" />
                  Step 3: Patient Information
                </h3>
                <label className="flex items-center gap-2 text-xs text-brand-text cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isExistingPatient}
                    onChange={(e) => setIsExistingPatient(e.target.checked)}
                    className="rounded border-brand-border text-brand-primary"
                  />
                  <span>I already have a Hospital UHID</span>
                </label>
              </div>

              {isExistingPatient && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter UHID (e.g. CS-2026-001041)"
                    value={uhid}
                    onChange={(e) => setUhid(e.target.value)}
                    className="flex-1 rounded-lg border border-brand-border p-2 text-xs font-mono uppercase focus:border-brand-primary focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={handleUHIDLookup}
                    className="rounded-lg bg-brand-light px-4 text-xs font-semibold text-brand-primary border border-brand-border hover:bg-brand-primary hover:text-white transition-colors"
                  >
                    Auto-Fill Details
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-brand-text mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-brand-text mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-brand-text mb-1">Mobile Phone (for SMS Token)</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-brand-text mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block font-semibold text-brand-text mb-1">Chief Medical Complaint / Reason for Visit</label>
                <textarea
                  rows={2}
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  placeholder="e.g. Chest tightness on exertion, knee pain, routine diabetic review..."
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                />
              </div>
            </div>

            {/* Confirm & Submit */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
              <div className="text-xs text-slate-500">
                {selectedSlot && hasAnyAvailableSlot && !isSelectedDatePast ? (
                  <span>
                    Selected: <strong className="text-slate-900">{selectedDate}</strong> at <strong className="text-emerald-700 font-bold">{selectedSlot}</strong>
                  </span>
                ) : (
                  <span className="text-amber-700 font-bold">
                    ⚠️ Please select an upcoming date and time slot to proceed.
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={!selectedSlot || !hasAnyAvailableSlot || isSelectedDatePast}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-8 py-3.5 text-sm font-bold text-white hover:bg-brand-primary-dark transition-colors shadow-md disabled:bg-slate-300 disabled:cursor-not-allowed cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Confirm OPD Appointment</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default function BookAppointmentPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Loading appointment booking...</div>}>
      <BookAppointmentContent />
    </Suspense>
  );
}

