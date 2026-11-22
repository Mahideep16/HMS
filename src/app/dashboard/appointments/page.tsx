'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
  Phone,
  MessageSquare,
  User,
  Stethoscope,
  Send,
  Building,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';
import { getDemoUser } from '@/lib/auth';
import {
  getLocalDateString,
  getTomorrowDateString,
  getNextAvailableAppointment,
  isSlotInPast,
} from '@/lib/appointment-service';

interface AppointmentItem {
  id: string;
  patientName: string;
  uhid: string;
  phone: string;
  visitType: string;
  doctor: string;
  department: string;
  date: string;
  timeSlot: string;
  reason: string;
  status: 'Confirmed' | 'Scheduled' | 'Completed' | 'Cancelled';
  smsSent: boolean;
}

const INITIAL_APPOINTMENTS: AppointmentItem[] = [
  {
    id: 'apt-001',
    patientName: 'sk strategies',
    uhid: 'VARA-1002',
    phone: '8560303216',
    visitType: 'FIRST CONSULTATION',
    doctor: 'Dr. Suresh Mehta',
    department: 'General Medicine & Diabetology',
    date: '2026-11-19',
    timeSlot: '10:00 AM - 10:30 AM',
    reason: 'Severe joint stiffness & skin rash evaluation',
    status: 'Scheduled',
    smsSent: true,
  },
  {
    id: 'apt-002',
    patientName: 'Deepak Rao',
    uhid: 'VARA-1001',
    phone: '9849011223',
    visitType: 'CARDIOLOGY FOLLOW-UP',
    doctor: 'Dr. Rajesh Kumar',
    department: 'Cardiology & CCU',
    date: '2026-11-19',
    timeSlot: '10:30 AM - 11:00 AM',
    reason: 'Post-PTCA stent review, ECG check, and dual antiplatelet medication titration',
    status: 'Confirmed',
    smsSent: true,
  },
  {
    id: 'apt-003',
    patientName: 'P. Lakshmi Devi',
    uhid: 'VARA-1003',
    phone: '9440188992',
    visitType: 'ORTHOPEDIC POST-OP',
    doctor: 'Dr. Ananya Gupta',
    department: 'Orthopedics & Joint Replacement',
    date: '2026-11-19',
    timeSlot: '11:00 AM - 11:30 AM',
    reason: 'Knee Osteoarthritis checkup & suture line healing review',
    status: 'Confirmed',
    smsSent: false,
  },
  {
    id: 'apt-004',
    patientName: 'M. Venkata Reddy',
    uhid: 'VARA-1004',
    phone: '9848033445',
    visitType: 'SURGICAL OPD REVIEW',
    doctor: 'Dr. K. Srinivas',
    department: 'General & Laparoscopic Surgery',
    date: '2026-11-18',
    timeSlot: '04:00 PM - 04:30 PM',
    reason: 'Post-cholecystectomy ultrasound report review',
    status: 'Completed',
    smsSent: true,
  },
];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<AppointmentItem[]>(INITIAL_APPOINTMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Confirmed' | 'Scheduled' | 'Completed'>('All');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [alertBanner, setAlertBanner] = useState<string | null>(null);

  const initialNext = React.useMemo(() => getNextAvailableAppointment(), []);
  const todayStr = getLocalDateString();

  // New Booking Modal State (Matching Image from user)
  const [bookingForm, setBookingForm] = useState({
    patientName: 'sk strategies',
    uhid: 'VARA-1002',
    phone: '8560303216',
    appointmentType: 'First Consultation',
    doctorInCharge: 'Dr. Suresh Mehta (Senior Consultant Physician)',
    department: 'General Medicine',
    date: initialNext.date,
    timeSlot: '10:00 AM - 10:30 AM',
    clinicalNote: 'Comprehensive health review, routine vitals & lab checkup',
    dispatchSms: true,
  });

  const user = getDemoUser();
  const isDoctor = user?.role === 'Doctor';

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.phone.includes(searchQuery) ||
      apt.uhid.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.doctor.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || apt.status === statusFilter;

    // Strict Doctor Isolation: Only show appointments for logged-in doctor
    let matchesDoctor = true;
    if (isDoctor && user?.name) {
      const cleanDoc = user.name.toLowerCase().replace('dr. ', '');
      const cleanDept = (user.department || '').toLowerCase();
      matchesDoctor =
        apt.doctor.toLowerCase().includes(cleanDoc) ||
        user.name.toLowerCase().includes(apt.doctor.toLowerCase().replace('dr. ', '')) ||
        (cleanDept.length > 0 && apt.department.toLowerCase().includes(cleanDept));
    }

    return matchesSearch && matchesStatus && matchesDoctor;
  });

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();

    if (bookingForm.date < todayStr) {
      alert(`Invalid Date: Cannot book appointment for a past date (${bookingForm.date}).`);
      return;
    }

    if (isSlotInPast(bookingForm.date, bookingForm.timeSlot)) {
      alert(`Time Slot Expired: The slot ${bookingForm.timeSlot} on ${bookingForm.date} has already passed. Please select an upcoming slot or book for tomorrow.`);
      return;
    }

    const newApt: AppointmentItem = {
      id: `apt-${Date.now()}`,
      patientName: bookingForm.patientName,
      uhid: bookingForm.uhid,
      phone: bookingForm.phone,
      visitType: bookingForm.appointmentType.toUpperCase(),
      doctor: bookingForm.doctorInCharge.split(' (')[0],
      department: bookingForm.department,
      date: bookingForm.date,
      timeSlot: bookingForm.timeSlot,
      reason: bookingForm.clinicalNote,
      status: 'Scheduled',
      smsSent: bookingForm.dispatchSms,
    };

    setAppointments([newApt, ...appointments]);
    setIsBookingModalOpen(false);
    setAlertBanner(
      `Appointment booked for ${bookingForm.patientName} with ${bookingForm.doctorInCharge.split(' (')[0]} on ${bookingForm.date} at ${bookingForm.timeSlot}. SMS & WhatsApp confirmation dispatched to +91 ${bookingForm.phone}!`
    );
    setTimeout(() => setAlertBanner(null), 6000);
  };

  const toggleSmsReminder = (id: string) => {
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id === id) {
          const updated = !apt.smsSent;
          if (updated) {
            setAlertBanner(`SMS & WhatsApp reminder queued for ${apt.patientName} (${apt.phone})`);
            setTimeout(() => setAlertBanner(null), 3500);
          }
          return { ...apt, smsSent: updated };
        }
        return apt;
      })
    );
  };

  const handleDirectWhatsApp = (apt: AppointmentItem) => {
    const msg = encodeURIComponent(
      `Dear ${apt.patientName},\n\nThis is a reminder for your upcoming appointment at *VARA MULTI SPECIALITY HOSPITAL, Gannavaram*.\n\n👨‍⚕️ Doctor: ${apt.doctor}\n📅 Date: ${apt.date}\n⏰ Slot: ${apt.timeSlot}\n📍 Address: National Highway 16, Gannavaram, AP.\n📞 Helpdesk: 07947426358\n\nPlease arrive 10 minutes before your slot.`
    );
    window.open(`https://wa.me/91${apt.phone}?text=${msg}`, '_blank');
  };

  return (
    <div className="space-y-6 pb-12 font-sans text-slate-800">
      {/* Top Header matching reference Image 2 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
              <CalendarIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Automated Appointment Scheduling & Patient SMS Alerts
              </h1>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Real-time multi-specialty OP queue, consultant doctor slots, and automated WhatsApp/SMS notifications
              </p>
            </div>
          </div>
        </div>

        {/* Top Right Action Button: Gold "+ Book Appointment" (exact match from Image 2) */}
        <button
          type="button"
          onClick={() => setIsBookingModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e5a93c] hover:bg-[#d4962c] text-[#1c1917] px-4 py-2.5 text-xs font-black transition-all shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>+ Book Appointment</span>
        </button>
      </div>

      {/* Role Isolation Notice */}
      {isDoctor ? (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50/80 p-3.5 flex items-center justify-between text-xs text-emerald-950 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              <strong>Confidential Doctor Cabin Queue:</strong> Logged in as <strong>{user?.name}</strong> ({user?.department}). Only your assigned appointments &amp; patients are displayed.
            </span>
          </div>
          <span className="rounded-md bg-emerald-700 text-white font-bold text-[10px] px-2 py-0.5 shrink-0">
            Cabin Mode
          </span>
        </div>
      ) : (
        <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-3 flex items-center justify-between text-xs text-blue-950">
          <div className="flex items-center gap-2">
            <Building className="h-4 w-4 text-blue-700 shrink-0" />
            <span>
              <strong>Administrator Master View:</strong> Hospital-wide consultation queue across all specialty departments.
            </span>
          </div>
          <span className="rounded-md bg-blue-700 text-white font-bold text-[10px] px-2 py-0.5 shrink-0">
            Admin Master
          </span>
        </div>
      )}

      {alertBanner && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 font-semibold flex items-center justify-between shadow-2xs animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{alertBanner}</span>
          </div>
          <button onClick={() => setAlertBanner(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search Bar & Status Filter Pills (exact match from Image 2) */}
      <div className="rounded-2xl border border-[#E1E9E4] bg-white p-3 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patient, mobile number, or doctor..."
            className="w-full rounded-xl border border-slate-200 bg-[#F7FAF8] py-2 pl-10 pr-4 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 font-medium"
          />
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto pb-1 md:pb-0">
          {(['All', 'Confirmed', 'Scheduled', 'Completed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                statusFilter === status
                  ? 'bg-[#e5a93c] text-[#1c1917] shadow-2xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Appointment Cards Grid (2 Column Cards matching Image 2) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAppointments.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            <CalendarIcon className="mx-auto h-8 w-8 text-slate-400 mb-2" />
            <p className="text-sm font-bold text-slate-700">No appointments found</p>
            <p className="text-xs text-slate-400 mt-1">Try adjusting your search query or status filter.</p>
          </div>
        ) : (
          filteredAppointments.map((apt) => (
            <div
              key={apt.id}
              className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs hover:shadow-md hover:border-emerald-500 transition-all space-y-3.5"
            >
              {/* Top row: Visit Type pill & Status */}
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-extrabold px-2.5 py-1 tracking-wider uppercase font-mono">
                  {apt.visitType}
                </span>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    apt.status === 'Confirmed'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : apt.status === 'Completed'
                      ? 'bg-slate-100 text-slate-700 border border-slate-200'
                      : 'bg-blue-50 text-blue-800 border border-blue-200'
                  }`}
                >
                  {apt.status}
                </span>
              </div>

              {/* Patient Name & Phone */}
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  {apt.patientName}
                </h3>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 font-medium">
                  <span className="flex items-center gap-1">
                    <Phone className="h-3 w-3 text-slate-400" />
                    {apt.phone}
                  </span>
                  <span>•</span>
                  <span className="font-mono text-emerald-700 font-bold">{apt.uhid}</span>
                </div>
              </div>

              {/* Date, Slot, Physician Grid (Exact layout from Image 2) */}
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F7FAF8] border border-slate-100 p-3 text-xs">
                <div>
                  <span className="text-[11px] text-slate-400 font-medium">Date:</span>
                  <p className="font-bold text-slate-800 mt-0.5">{apt.date}</p>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 font-medium">Slot:</span>
                  <p className="font-bold text-slate-800 mt-0.5">{apt.timeSlot}</p>
                </div>
                <div className="col-span-2 pt-1 border-t border-slate-200/60">
                  <span className="text-[11px] text-slate-400 font-medium">Consultant Physician:</span>
                  <p className="font-extrabold text-emerald-900 mt-0.5">{apt.doctor} ({apt.department})</p>
                </div>
              </div>

              {/* Clinical Note / Reason */}
              <div className="text-xs text-slate-600 italic bg-amber-50/40 rounded-lg p-2 border border-amber-100">
                <span className="font-semibold text-slate-700 not-italic">Note: </span>
                &quot;{apt.reason}&quot;
              </div>

              {/* Bottom Actions: Send SMS Reminder checkbox & 1-Click WhatsApp */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={apt.smsSent}
                    onChange={() => toggleSmsReminder(apt.id)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span>Send SMS Reminder</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDirectWhatsApp(apt)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </button>

                  <Link
                    href={`/dashboard/doctor?uhid=${apt.uhid}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0c3b28] hover:bg-[#072415] text-white px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Stethoscope className="h-3.5 w-3.5" />
                    <span>Consult</span>
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* BOOK PATIENT APPOINTMENT MODAL (Exact 1:1 Match from user screenshot Image 1) */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
                  <CalendarIcon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Book Patient Appointment</h3>
                  <p className="text-[11px] text-slate-500">Vara Multi Speciality Hospital, Gannavaram</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleBookAppointment} className="space-y-4 text-xs">
              {/* Select Patient */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Select Patient</label>
                <select
                  value={`${bookingForm.patientName} (${bookingForm.uhid})`}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.includes('VARA-1001')) {
                      setBookingForm({ ...bookingForm, patientName: 'Deepak Rao', uhid: 'VARA-1001', phone: '9849011223' });
                    } else if (val.includes('VARA-1003')) {
                      setBookingForm({ ...bookingForm, patientName: 'P. Lakshmi Devi', uhid: 'VARA-1003', phone: '9440188992' });
                    } else {
                      setBookingForm({ ...bookingForm, patientName: 'sk strategies', uhid: 'VARA-1002', phone: '8560303216' });
                    }
                  }}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                >
                  <option>sk strategies (VARA-1002) - 8560303216</option>
                  <option>Deepak Rao (VARA-1001) - 9849011223</option>
                  <option>P. Lakshmi Devi (VARA-1003) - 9440188992</option>
                  <option>M. Venkata Reddy (VARA-1004) - 9848033445</option>
                </select>
              </div>

              {/* 2-column: Appointment Type & Doctor In-Charge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Appointment Type</label>
                  <select
                    value={bookingForm.appointmentType}
                    onChange={(e) => setBookingForm({ ...bookingForm, appointmentType: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>First Consultation</option>
                    <option>Follow-up Review</option>
                    <option>Pre-Op Assessment</option>
                    <option>Routine Checkup</option>
                    <option>Emergency Triage</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Doctor In-Charge</label>
                  <select
                    value={bookingForm.doctorInCharge}
                    onChange={(e) => setBookingForm({ ...bookingForm, doctorInCharge: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>Dr. Suresh Mehta (Senior Consultant Physician)</option>
                    <option>Dr. Rajesh Kumar (Chief Cardiologist)</option>
                    <option>Dr. Ananya Gupta (Orthopedic Surgeon)</option>
                    <option>Dr. K. Srinivas (General & Laparoscopic Surgeon)</option>
                    <option>Dr. M. Sitaramaiah (Consultant Neurologist)</option>
                  </select>
                </div>
              </div>

              {/* 2-column: Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    min={todayStr}
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Time Slot</label>
                  <select
                    value={bookingForm.timeSlot}
                    onChange={(e) => setBookingForm({ ...bookingForm, timeSlot: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>10:00 AM - 10:30 AM</option>
                    <option>10:30 AM - 11:00 AM</option>
                    <option>11:00 AM - 11:30 AM</option>
                    <option>11:30 AM - 12:00 PM</option>
                    <option>04:00 PM - 04:30 PM</option>
                    <option>04:30 PM - 05:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Clinical Note / Reason for Visit */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Clinical Note / Reason for Visit</label>
                <input
                  type="text"
                  value={bookingForm.clinicalNote}
                  onChange={(e) => setBookingForm({ ...bookingForm, clinicalNote: e.target.value })}
                  placeholder="e.g. Hypertension review, knee joint pain, routine diabetic assessment"
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                />
              </div>

              {/* Automated Patient SMS & WhatsApp badge (Exact box from user image) */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                  <Send className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Automated Patient SMS & WhatsApp</span>
                </div>
                <p className="text-[11px] text-emerald-700 leading-relaxed">
                  Upon booking, the system immediately fires an SMS & WhatsApp alert with consultant doctor name, exact time slot, fasting/medication instructions, and Vara Hospital Gannavaram Google Maps link.
                </p>
              </div>

              {/* Action Buttons: Cancel and Book & Dispatch SMS (Dark green button) */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0c3b28] hover:bg-[#072415] text-white px-5 py-2.5 text-xs font-bold transition-colors shadow-sm cursor-pointer"
                >
                  Book & Dispatch SMS
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
