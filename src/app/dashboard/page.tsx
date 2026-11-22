'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BRAND } from '@/lib/constants';
import {
  getLocalDateString,
  getNextAvailableAppointment,
  isSlotInPast,
} from '@/lib/appointment-service';
import {
  Users,
  Calendar,
  Pill,
  Activity,
  Scissors,
  Sparkles,
  Plus,
  Stethoscope,
  UtensilsCrossed,
  Star,
  CheckCircle2,
  Clock,
  MessageSquare,
  Copy,
  X,
  FileText,
  TrendingUp,
  Building,
  UserPlus,
  Flame,
  Check,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

interface PatientQueueItem {
  id: string;
  name: string;
  uhid: string;
  time: string;
  type: string;
  doctor: string;
  phone: string;
  condition: string;
  status: 'Completed' | 'In Consultation' | 'Waiting';
}

const INITIAL_QUEUE: PatientQueueItem[] = [
  {
    id: 'q-1',
    name: 'sk strategies',
    uhid: 'VARA-1002',
    time: '10:00 AM',
    type: 'First Consultation',
    doctor: 'Dr: SHYAM',
    phone: '8560303216',
    condition: 'CARDIAC CHECKUP',
    status: 'Completed',
  },
  {
    id: 'q-2',
    name: 'sk strategies',
    uhid: 'VARA-1001',
    time: '10:00 AM',
    type: 'Camp Follow-up',
    doctor: 'Dr: sss',
    phone: '8560303216',
    condition: 'General Consultation & Vitals',
    status: 'Completed',
  },
];

export default function HospitalDashboardPage() {
  // If authenticated as Doctor, automatically direct to Doctor Consultation Desk
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('caresphere_demo_auth');
        if (raw) {
          const u = JSON.parse(raw);
          if (u.role === 'Doctor') {
            window.location.href = '/dashboard/doctor';
          }
        }
      } catch {}
    }
  }, []);

  // Modal states
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [showDietModal, setShowDietModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showThreadChangeModal, setShowThreadChangeModal] = useState(false);

  // Active filter tab
  const [activeOperationsTab, setActiveOperationsTab] = useState<
    'flow' | 'procedure' | 'diet' | 'departments'
  >('flow');

  // To-do filter and task creation
  const [todoFilter, setTodoFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [newTaskInput, setNewTaskInput] = useState('');
  const [todoList, setTodoList] = useState<
    { id: string; title: string; completed: boolean }[]
  >([
    { id: 't-1', title: 'Review Minor OT thread change schedule for Bed 02', completed: false },
    { id: 't-2', title: 'Post-Op Ward Karma observation and vitals recording', completed: true },
    { id: 't-3', title: 'Medication stock audit for Kashaya preparations', completed: false },
  ]);

  // Doctor's Scratchpad state
  const [scratchpadText, setScratchpadText] = useState('[31/10/2026 23:45] - ');
  const [scratchpadSaved, setScratchpadSaved] = useState(true);

  // Review selected patient
  const [selectedReviewPatient, setSelectedReviewPatient] = useState('sk strategies (8560303216)');

  // Form states
  const [patientForm, setPatientForm] = useState({
    fullName: '',
    age: '45',
    gender: 'Female',
    mobile: '+91 98450 12345',
    bloodGroup: 'B +ve',
    specialtyCondition: 'Bilateral knee stiffness (Sandhigata Vata) or Chronic Plaque Psoriasis',
    admissionCategory: 'OPD (Outpatient Consultation)',
    residentialAddress: 'Gannavaram, Vijayawada',
    referralSource: 'Direct Walk-in',
  });

  const [appointmentForm, setAppointmentForm] = useState(() => {
    const nextApt = getNextAvailableAppointment();
    return {
      patient: 'sk strategies (VARA-1002) - 8560303216',
      date: nextApt.date,
      time: nextApt.slot || '11:00 AM',
      doctor: 'Dr. Suresh Mehta',
      visitCategory: 'First Consultation',
      chiefComplaints: '',
    };
  });

  const [dietTemplate, setDietTemplate] = useState('CARDIAC CHECKUP');
  const [dietText, setDietText] = useState(
`*TIMED DAILY REGIMEN:*
*Early Morning:* Warm water with herbs
*Breakfast:* Steamed warm grains
*Mid-Day Drink:* Herbal decoction or Takra
*Lunch:* Old boiled rice, Moong dal, seasonal gourd vegetables with Cow Ghee
*Evening:* Roasted seeds or light fruits
*Dinner (before 7:30 PM):* Light vegetable soup and soft phulka`
  );

  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNotification(label);
    setTimeout(() => setCopiedNotification(null), 2500);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskInput.trim()) return;
    setTodoList([
      { id: `t-${Date.now()}`, title: newTaskInput.trim(), completed: false },
      ...todoList,
    ]);
    setNewTaskInput('');
  };

  const toggleTask = (id: string) => {
    setTodoList(
      todoList.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const addTimestamp = () => {
    const now = new Date();
    const ts = `\n[${now.toLocaleDateString('en-GB')} ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}] - `;
    setScratchpadText((prev) => prev + ts);
    setScratchpadSaved(true);
  };

  const completedCount = todoList.filter((t) => t.completed).length;

  return (
    <div className="space-y-6">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION: 1:1 REPLICATION OF USER REFERENCE b052b7e8.jpg           */}
      {/* ========================================================================= */}
      <section
        className="relative overflow-hidden rounded-2xl bg-[#0D3825] p-6 sm:p-8 text-white shadow-md border border-[#174630]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 10% 20%, rgba(24, 89, 61, 0.45) 0%, transparent 40%),
            radial-gradient(circle at 90% 80%, rgba(18, 71, 48, 0.5) 0%, transparent 45%)
          `,
        }}
      >
        {/* Curved Wave SVG Overlay */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-25 overflow-hidden">
          <svg
            className="absolute -right-20 -bottom-24 w-[600px] h-[340px] text-emerald-400"
            viewBox="0 0 500 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,150 C120,50 300,250 500,100 L500,300 L0,300 Z"
              fill="currentColor"
              opacity="0.3"
            />
            <path
              d="M0,200 C150,120 350,220 500,160 L500,300 L0,300 Z"
              fill="currentColor"
              opacity="0.2"
            />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Left Column: Greeting, Hospital Info & Action Buttons */}
          <div className="max-w-2xl space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#7FA993]">
              HOSPITAL OVERVIEW
            </span>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight font-sans">
              Good evening,<br />
              VARA MULTI SPECIALITY!
            </h1>

            <p className="text-xs sm:text-sm text-[#A8C7B7] leading-relaxed max-w-xl font-normal">
              {BRAND.name} &bull; {BRAND.city} Center. Monitor today&apos;s OPD, Inpatient admissions and pharmacy stock, and keep every patient&apos;s care on track from one place.
            </p>

            {/* Action Buttons in 2 Distinct Rows */}
            <div className="space-y-2.5 pt-1">
              {/* Row 1: + New Patient (Gold), Consult & Rx (White), Book Appointment (Dark Pine) */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowNewPatientModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#E5A93C] hover:bg-[#d6992d] text-[#1B2B20] px-4 py-2 text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>+ New Patient</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAppointmentModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-slate-100 text-[#0E3D2A] px-4 py-2 text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <Stethoscope className="h-4 w-4 text-[#0E3D2A]" />
                  <span>Consult &amp; Rx</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAppointmentModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#092B1D]/80 hover:bg-[#072317] text-white border border-[#174630] px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-[#7FA993]" />
                  <span>Book Appointment</span>
                </button>
              </div>

              {/* Row 2: Diet Chart Builder & Google Review Link */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowDietModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#092B1D]/80 hover:bg-[#072317] text-white border border-[#174630] px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer"
                >
                  <UtensilsCrossed className="h-4 w-4 text-[#7FA993]" />
                  <span>Diet Chart Builder</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowReviewModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#092B1D]/80 hover:bg-[#072317] text-white border border-[#174630] px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer"
                >
                  <Star className="h-4 w-4 text-[#7FA993]" />
                  <span>Google Review Link</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Compact Status Cards */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            {/* Tile 1: Today's Appointments */}
            <div className="w-28 sm:w-32 h-28 rounded-xl bg-[#08261A] border border-[#174630] p-3 flex flex-col justify-between shadow-2xs">
              <span className="text-[11px] text-[#A8C7B7] font-medium leading-tight">
                Today&apos;s Appointments
              </span>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xl font-black text-white">0</span>
              </div>
              <span className="text-[10px] text-[#7FA993] truncate">
                Gannavaram - Main
              </span>
            </div>

            {/* Tile 2: Active Inpatients */}
            <div className="w-28 sm:w-32 h-28 rounded-xl bg-[#08261A] border border-[#174630] p-3 flex flex-col justify-between shadow-2xs">
              <span className="text-[11px] text-[#A8C7B7] font-medium leading-tight">
                Active Inpatients
              </span>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xl font-black text-white">1</span>
              </div>
              <span className="text-[10px] text-[#7FA993] truncate">
                0 rooms available
              </span>
            </div>

            {/* Tile 3: Pharmacy Alerts */}
            <div className="w-28 sm:w-32 h-28 rounded-xl bg-[#08261A] border border-[#174630] p-3 flex flex-col justify-between shadow-2xs">
              <span className="text-[11px] text-[#A8C7B7] font-medium leading-tight">
                Pharmacy Alerts
              </span>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xl font-black text-white">0</span>
              </div>
              <span className="text-[10px] text-[#7FA993] truncate">
                All stock healthy
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ROW OF 6 METRIC STAT CARDS (EXACT MATCH FROM USER ATTACHMENTS)         */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {/* Card 1: PATIENT DOSSIERS */}
        <div className="rounded-xl border border-[#E5EAE7] bg-white p-3.5 shadow-2xs space-y-1.5 hover:border-emerald-400 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">
              PATIENT DOSSIERS
            </span>
            <div className="h-6 w-6 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700">
              <Users className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">2</span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-full">
              +14% MoM
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            <span>OPD: 2</span>
            <span>IPD: 0</span>
          </div>
        </div>

        {/* Card 2: MINOR OT */}
        <div className="rounded-xl border border-[#E5EAE7] bg-white p-3.5 shadow-2xs space-y-1.5 hover:border-emerald-400 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">
              MINOR OT
            </span>
            <div className="relative h-6 w-6 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500">
              <Scissors className="h-3.5 w-3.5" />
              <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-amber-400" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900">1</span>
            <span className="text-xs text-slate-500 font-normal">Day Care &amp; Minor OT</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            <span className="text-rose-600 font-medium">1 Procedure Due</span>
            <span>Weekly Cycle</span>
          </div>
        </div>

        {/* Card 3: INPATIENT CARE */}
        <div className="rounded-xl border border-[#E5EAE7] bg-white p-3.5 shadow-2xs space-y-1.5 hover:border-emerald-400 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">
              INPATIENT CARE
            </span>
            <div className="relative h-6 w-6 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-amber-500" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900">1</span>
            <span className="text-xs text-slate-500 font-normal">Active Sessions</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            <span>0 Rooms</span>
            <span className="text-emerald-700 font-bold">100% Full</span>
          </div>
        </div>

        {/* Card 4: CONSULTATIONS */}
        <div className="rounded-xl border border-[#E5EAE7] bg-white p-3.5 shadow-2xs space-y-1.5 hover:border-emerald-400 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">
              CONSULTATIONS
            </span>
            <div className="h-6 w-6 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <Calendar className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900">2</span>
            <span className="text-xs text-slate-500 font-normal">Scheduled</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            <span>2 Seen</span>
            <button
              onClick={() => setShowAppointmentModal(true)}
              className="text-blue-700 font-semibold hover:underline cursor-pointer"
            >
              + Schedule
            </button>
          </div>
        </div>

        {/* Card 5: PHARMACY */}
        <div className="rounded-xl border border-[#E5EAE7] bg-white p-3.5 shadow-2xs space-y-1.5 hover:border-emerald-400 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">
              PHARMACY
            </span>
            <div className="h-6 w-6 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Pill className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900">1</span>
            <span className="text-xs text-slate-500 font-normal">Medicines</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            <span className="text-rose-600 font-medium">0 Expiring</span>
            <span>0 Low Stock</span>
          </div>
        </div>

        {/* Card 6: REVENUE */}
        <div className="rounded-xl border border-[#E5EAE7] bg-white p-3.5 shadow-2xs space-y-1.5 hover:border-emerald-400 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">
              REVENUE
            </span>
            <div className="h-6 w-6 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900">₹19.3k</span>
            <span className="text-[10px] text-purple-800 font-medium bg-purple-50 px-1 py-0.2 rounded">
              Live Branch
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            <span>Pharma: ₹9k</span>
            <span>PK: ₹9k</span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. OPERATIONS VIEW FILTER PILLS                                           */}
      {/* ========================================================================= */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          onClick={() => setActiveOperationsTab('flow')}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeOperationsTab === 'flow'
              ? 'bg-[#0E3D2A] text-white shadow-2xs'
              : 'bg-white border border-[#E5EAE7] text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Activity className="h-3.5 w-3.5" />
          <span>Clinical Operations &amp; Daily Flow</span>
        </button>

        <button
          onClick={() => setActiveOperationsTab('procedure')}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeOperationsTab === 'procedure'
              ? 'bg-[#0E3D2A] text-white shadow-2xs'
              : 'bg-white border border-[#E5EAE7] text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Scissors className="h-3.5 w-3.5 text-rose-500" />
          <span>Day Care & Minor OT Tracker</span>
          <span className="rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold px-1.5 py-0.2">
            1
          </span>
        </button>

        <button
          onClick={() => setShowDietModal(true)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#E5EAE7] text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
        >
          <UtensilsCrossed className="h-3.5 w-3.5 text-amber-600" />
          <span>Clinical Diet Chart Builder</span>
        </button>

        <button
          onClick={() => setActiveOperationsTab('departments')}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeOperationsTab === 'departments'
              ? 'bg-[#0E3D2A] text-white shadow-2xs'
              : 'bg-white border border-[#E5EAE7] text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Building className="h-3.5 w-3.5 text-emerald-700" />
          <span>Specialty Departments</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 4. TWO-COLUMN CLINICAL DASHBOARD WORKSPACE (MATCHING IMAGES 1 & 3)         */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* ======================================================================= */}
        {/* LEFT COLUMN (7 COLS): Queue + Minor OT + Specialized Departments     */}
        {/* ======================================================================= */}
        <div className="lg:col-span-7 space-y-5">
          {/* Card 1: Patient Consultations & Walk-In Queue Today */}
          <div className="rounded-xl border border-[#E5EAE7] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#0E3D2A]" />
                  <h2 className="text-sm font-bold text-slate-900">
                    Patient Consultations &amp; Walk-In Queue Today
                  </h2>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Live outpatient schedule, status indicators, and 1-click WhatsApp follow-ups
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAppointmentModal(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#4338CA]/10 text-[#4338CA] hover:bg-[#4338CA]/20 border border-[#4338CA]/20 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Schedule Patient</span>
              </button>
            </div>

            {/* Queue Items List (Exact Match to Image 1) */}
            <div className="space-y-3">
              {INITIAL_QUEUE.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-slate-100 bg-[#F9FBFA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-emerald-300 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                        {item.time}
                      </span>
                      <strong className="text-xs font-bold text-slate-900 truncate">
                        {item.name}
                      </strong>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                        {item.status}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 truncate">
                      Type: {item.type} &bull; {item.doctor} &bull; <span className="font-mono">{item.phone}</span>
                    </p>

                    <p className="text-[11px] font-semibold text-slate-700 italic">
                      &quot;{item.condition}&quot;
                    </p>
                  </div>

                  {/* Action Buttons: Consult, Star, WhatsApp */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => alert(`Opening Consultation station for ${item.name}`)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0E3D2A] hover:bg-[#092B1D] text-white px-3 py-1.5 text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
                    >
                      <Stethoscope className="h-3.5 w-3.5" />
                      <span>Consult</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => alert(`Marked ${item.name} as priority starred patient`)}
                      className="rounded-lg p-1.5 border border-slate-200 bg-white text-amber-500 hover:bg-amber-50 transition-colors cursor-pointer"
                      title="Mark Important"
                    >
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                    </button>

                    <button
                      type="button"
                      onClick={() => alert(`WhatsApp chat opened for ${item.phone}`)}
                      className="rounded-lg p-1.5 border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
                      title="Send WhatsApp"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Minor OT 1-Week Thread Change Due Tracking (Image 1 & 3) */}
          <div className="rounded-xl border border-[#E5EAE7] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Scissors className="h-4 w-4 text-rose-500" />
                  <h2 className="text-sm font-bold text-slate-900">
                    Day Care & Minor OT Procedure Tracking
                  </h2>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Track fistulous tract cut-through, granulation progress, and exchange schedule
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-800">
                  Day Care Protocol
                </span>
                <span className="text-xs font-bold text-rose-700 hover:underline cursor-pointer">
                  Full Unit &rarr;
                </span>
              </div>
            </div>

            {/* Inner Patient Tracking Card */}
            <div className="p-4 rounded-xl border border-rose-100 bg-[#FFFBFB] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-slate-900">sk strategies</span>
                  <span className="font-mono text-[10px] text-slate-500">(VARA-1002)</span>
                  <span className="rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5">
                    Due Today!
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-700 font-medium">
                Diagnosis: Post-Op Dressing & Minor OT Suite
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-500 block">
                    Sitting: #1 of 8 &bull; Tract: 5.8 cm (was 5.8 cm)
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-slate-500">Cutting Progress</span>
                    <div className="h-1.5 w-28 rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: '0%' }} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-700">0% Cut-Through</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowThreadChangeModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#881337] hover:bg-[#70102d] text-white px-3.5 py-1.5 text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <Scissors className="h-3.5 w-3.5" />
                  <span>Log Procedure Update</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Specialized Multi-Specialty Clinical Departments (Image 3) */}
          <div className="rounded-xl border border-[#E5EAE7] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-[#0E3D2A]" />
                  <h2 className="text-sm font-bold text-slate-900">
                    Specialized Multi-Specialty Clinical Departments
                  </h2>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Core classical divisions according to Sushruta &amp; Charaka Samhitas
                </p>
              </div>

              <span className="text-xs font-bold text-[#881337] hover:underline cursor-pointer">
                View All Departments &rarr;
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Dept 1: General Surgery */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-[#F9FBFA] space-y-1.5 hover:border-emerald-300 transition-colors">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900">General Surgery</h3>
                  <span className="rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-bold px-1.5 py-0.2 border border-emerald-200">
                    18 Active
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium">
                  Multi-Specialty Surgery &amp; Parasurgical Care
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Procedures: Minor OT Ligation (Fistula &amp; Piles), Agnikarma, Siravedha...
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-200/60">
                  <span>HOD: Dr. Akhilesh Tripathi</span>
                  <span className="font-mono">09:00 AM - 01:00 PM</span>
                </div>
              </div>

              {/* Dept 2: Inpatient Care */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-[#F9FBFA] space-y-1.5 hover:border-emerald-300 transition-colors">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900">Inpatient Care</h3>
                  <span className="rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-bold px-1.5 py-0.2 border border-emerald-200">
                    24 Active
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium">
                  Bio-Purification &amp; Detoxification
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Procedures: Post-Op Ward Karma (Therapeutic Emesis), Virechana, Basti, Nasya...
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-200/60">
                  <span>HOD: Dr. K. N. Namboodiri</span>
                  <span className="font-mono truncate max-w-[120px]">08:00 AM - 08:00 PM</span>
                </div>
              </div>

              {/* Dept 3: Kayachikitsa */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-[#F9FBFA] space-y-1.5 hover:border-emerald-300 transition-colors">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900">Kayachikitsa</h3>
                  <span className="rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-bold px-1.5 py-0.2 border border-emerald-200">
                    42 Active
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium">
                  Multi-Specialty Internal Medicine
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Procedures: Clinical Evaluation (Radial Pulse Diagnostics), Chronic Lifestyle Care...
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-200/60">
                  <span>HOD: Dr. Radhika Sharma</span>
                  <span className="font-mono">09:00 AM - 02:00 PM</span>
                </div>
              </div>

              {/* Dept 4: Shalakya Tantra */}
              <div className="p-3.5 rounded-xl border border-slate-100 bg-[#F9FBFA] space-y-1.5 hover:border-emerald-300 transition-colors">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900">Shalakya Tantra</h3>
                  <span className="rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-bold px-1.5 py-0.2 border border-emerald-200">
                    14 Active
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium">
                  Ophthalmology &amp; ENT (Urdhwanga Roga)
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Procedures: Netra Tarpana (Medicated Ghee Eye Bath), Karna Poorana, Nasya...
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-200/60">
                  <span>HOD: Dr. Priya N. Menon</span>
                  <span className="font-mono">10:00 AM - 01:30 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================================= */}
        {/* RIGHT COLUMN (5 COLS): To-Do + Scratchpad + Google Review + Health Assessment     */}
        {/* ======================================================================= */}
        <div className="lg:col-span-5 space-y-5">
          {/* Card 1: Doctor's Daily Action & Ward To-Do List (Image 1 & 3) */}
          <div className="rounded-xl border border-[#E5EAE7] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0E3D2A]" />
                  <h2 className="text-sm font-bold text-slate-900">
                    Doctor&apos;s Daily Action &amp; Ward To-Do List
                  </h2>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {completedCount} of {todoList.length} completed
                </p>
              </div>

              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[10px] font-semibold">
                {(['all', 'pending', 'completed'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setTodoFilter(filter)}
                    className={`px-2 py-0.5 rounded capitalize cursor-pointer transition-colors ${
                      todoFilter === filter
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form for adding new task */}
            <form onSubmit={handleAddTask} className="flex gap-2">
              <input
                type="text"
                placeholder="Add new task (e.g. Minor OT thread change, ICU rounds..."
                value={newTaskInput}
                onChange={(e) => setNewTaskInput(e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#0E3D2A] hover:bg-[#092B1D] text-white px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors"
              >
                + Add
              </button>
            </form>

            {/* Task list items */}
            <div className="space-y-2">
              {todoList
                .filter((item) =>
                  todoFilter === 'all'
                    ? true
                    : todoFilter === 'completed'
                    ? item.completed
                    : !item.completed
                )
                .map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className="p-2.5 rounded-lg border border-slate-100 bg-[#F9FBFA] flex items-center gap-2.5 hover:border-emerald-300 transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => {}}
                      className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-700 pointer-events-none"
                    />
                    <span
                      className={`text-xs flex-1 ${
                        task.completed ? 'line-through text-slate-400' : 'text-slate-800 font-medium'
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Card 2: Doctor's Personal Scratchpad & Clinical Notes (Image 1 & 3) */}
          <div className="rounded-xl border border-[#E5EAE7] bg-white p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-amber-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  Doctor&apos;s Personal Scratchpad &amp; Clinical Notes
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                  <Check className="h-3 w-3" /> Auto-Saved
                </span>
                <button
                  type="button"
                  onClick={addTimestamp}
                  className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
                >
                  <Clock className="h-3 w-3 text-slate-400" />
                  <span>Timestamp</span>
                </button>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-snug">
              Private digital scratchpad for quick observations, bedside handover points, and drug formulas. Stored securely in your clinic database.
            </p>

            <textarea
              rows={4}
              value={scratchpadText}
              onChange={(e) => {
                setScratchpadText(e.target.value);
                setScratchpadSaved(true);
              }}
              className="w-full rounded-lg border border-slate-200 p-2.5 font-mono text-xs text-slate-800 bg-[#FCFDFD] focus:outline-none focus:border-emerald-600 leading-relaxed"
            />

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <span>{scratchpadText.length} characters</span>
              <button
                type="button"
                onClick={() => setScratchpadText('')}
                className="text-slate-400 hover:text-slate-700 text-[10px] font-medium cursor-pointer"
              >
                Clear Notes
              </button>
            </div>
          </div>

          {/* Card 3: Google Review Request on WhatsApp (Image 3) */}
          <div className="rounded-xl border border-[#E5EAE7] bg-white p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-amber-500 fill-amber-400" />
                <h2 className="text-sm font-bold text-slate-900">
                  Google Review Request on WhatsApp
                </h2>
              </div>
              <span className="rounded-md bg-amber-50 text-amber-800 text-[10px] font-bold px-2 py-0.5 border border-amber-200">
                Post-Consult
              </span>
            </div>

            <p className="text-[11px] text-slate-500 leading-snug">
              Immediately send your clinic&apos;s Google Review rating link to any patient after their consultation to build authentic 5-star reputation.
            </p>

            <div className="flex gap-2 pt-1">
              <select
                value={selectedReviewPatient}
                onChange={(e) => setSelectedReviewPatient(e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 p-2 text-xs bg-white text-slate-800 font-medium focus:outline-none focus:border-emerald-600"
              >
                <option>sk strategies (8560303216)</option>
                <option>Deepak Rao (9849011223)</option>
                <option>P. Lakshmi Devi (9440188992)</option>
              </select>

              <button
                type="button"
                onClick={() => setShowReviewModal(true)}
                className="rounded-lg bg-[#D97706] hover:bg-[#b45309] text-white px-3.5 py-2 text-xs font-bold transition-colors shadow-2xs cursor-pointer shrink-0"
              >
                Preview &amp; Send
              </button>
            </div>
          </div>

          {/* Card 4: Health Assessment Census (Patient Dosha Distribution) (Image 3) */}
          <div className="rounded-xl border border-[#E5EAE7] bg-white p-5 shadow-2xs space-y-3.5">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <Flame className="h-4 w-4 text-orange-500" />
              <h2 className="text-sm font-bold text-slate-900">
                Health Assessment Census (Patient Dosha Distribution)
              </h2>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { name: 'Vata Predominance', count: 0, percent: 0, color: 'bg-slate-200' },
                { name: 'Pitta Predominance', count: 0, percent: 0, color: 'bg-slate-200' },
                { name: 'Kapha Predominance', count: 0, percent: 0, color: 'bg-slate-200' },
                { name: 'Vata-Pitta Predominance', count: 2, percent: 100, color: 'bg-blue-600' },
                { name: 'Vata-Kapha Predominance', count: 0, percent: 0, color: 'bg-slate-200' },
                { name: 'Pitta-Kapha Predominance', count: 0, percent: 0, color: 'bg-slate-200' },
                { name: 'Tridosha Predominance', count: 0, percent: 0, color: 'bg-slate-200' },
              ].map((dosha) => (
                <div key={dosha.name} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-600 font-medium">
                    <span>{dosha.name}</span>
                    <span className="font-semibold text-slate-800">
                      {dosha.count} ({dosha.percent}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${dosha.color}`}
                      style={{ width: `${dosha.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: NEW PATIENT REGISTRATION (EXACT MATCH FROM USER ATTACHMENTS)     */}
      {/* ========================================================================= */}
      {showNewPatientModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#881337] text-white shrink-0">
                  <UserPlus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">New Patient Registration</h3>
                  <p className="text-xs text-slate-500">Hospital Intake &amp; Baseline Multi-Specialty Pariksha Dossier</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-mono font-bold text-[#881337]">
                  UHID: KNR2
                </span>
                <button
                  type="button"
                  onClick={() => setShowNewPatientModal(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Patient ${patientForm.fullName || 'New Patient'} admitted successfully under UHID: KNR2!`);
                setShowNewPatientModal(false);
              }}
              className="space-y-3.5 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-medium text-slate-700 mb-1">Patient Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Smt. Gayatri Devi"
                    value={patientForm.fullName}
                    onChange={(e) => setPatientForm({ ...patientForm, fullName: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs focus:border-[#0E3D2A] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Age (Years)</label>
                  <input
                    type="number"
                    required
                    value={patientForm.age}
                    onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs focus:border-[#0E3D2A] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Gender</label>
                  <select
                    value={patientForm.gender}
                    onChange={(e) => setPatientForm({ ...patientForm, gender: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white focus:border-[#0E3D2A] outline-none"
                  >
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Mobile Number (Primary)</label>
                  <input
                    type="tel"
                    required
                    value={patientForm.mobile}
                    onChange={(e) => setPatientForm({ ...patientForm, mobile: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs font-mono focus:border-[#0E3D2A] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Blood Group</label>
                  <select
                    value={patientForm.bloodGroup}
                    onChange={(e) => setPatientForm({ ...patientForm, bloodGroup: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white focus:border-[#0E3D2A] outline-none font-mono"
                  >
                    <option>B +ve</option>
                    <option>A +ve</option>
                    <option>O +ve</option>
                    <option>AB +ve</option>
                    <option>O -ve</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Health Assessment Constitution / Dosha</label>
                  <select className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white focus:border-[#0E3D2A] outline-none">
                    <option>Vata-Pitta (Dual dosha)</option>
                    <option>Pitta-Kapha (Dual dosha)</option>
                    <option>Vata-Kapha (Dual dosha)</option>
                    <option>Tridoshaja (Equilibrium)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Admission Category</label>
                  <select
                    value={patientForm.admissionCategory}
                    onChange={(e) => setPatientForm({ ...patientForm, admissionCategory: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white focus:border-[#0E3D2A] outline-none"
                  >
                    <option>OPD (Outpatient Consultation)</option>
                    <option>IPD (Inpatient Admission)</option>
                    <option>Day-Care Inpatient Care</option>
                    <option>Emergency Casualty</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Primary Multi-Specialty Condition / Chief Complaints</label>
                <input
                  type="text"
                  value={patientForm.specialtyCondition}
                  onChange={(e) => setPatientForm({ ...patientForm, specialtyCondition: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs focus:border-[#0E3D2A] outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Residential Address</label>
                  <input
                    type="text"
                    value={patientForm.residentialAddress}
                    onChange={(e) => setPatientForm({ ...patientForm, residentialAddress: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs focus:border-[#0E3D2A] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Patient Referral Source</label>
                  <select
                    value={patientForm.referralSource}
                    onChange={(e) => setPatientForm({ ...patientForm, referralSource: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white focus:border-[#0E3D2A] outline-none"
                  >
                    <option>Direct Walk-in</option>
                    <option>Doctor Referral</option>
                    <option>Health Camp</option>
                    <option>Online Website</option>
                  </select>
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 text-[11px] text-slate-600">
                # Unique Patient UHID auto-incremented sequentially based on clinic starting sequence: <strong>KNR2</strong>. You can customize the starting number in Clinic Settings.
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowNewPatientModal(false)}
                  className="rounded-lg border border-slate-300 px-3.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#881337] hover:bg-[#70102d] text-white px-4 py-2 font-bold text-xs shadow-xs transition-colors cursor-pointer"
                >
                  Admit &amp; Open Patient Dossier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: SCHEDULE PATIENT APPOINTMENT (EXACT MATCH FROM IMAGE 2)          */}
      {/* ========================================================================= */}
      {showAppointmentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700 shrink-0">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Schedule Patient Appointment</h3>
                  <p className="text-[11px] text-slate-500">Fast front-desk booking with automated WhatsApp reminder</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAppointmentModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (appointmentForm.date < getLocalDateString()) {
                  alert(`Invalid Date: Cannot book appointment for a past date (${appointmentForm.date}).`);
                  return;
                }
                if (isSlotInPast(appointmentForm.date, appointmentForm.time)) {
                  alert(`Time Slot Expired: The slot ${appointmentForm.time} on ${appointmentForm.date} has already passed. Please select an upcoming slot.`);
                  return;
                }
                alert(`Appointment confirmed for ${appointmentForm.patient} on ${appointmentForm.date} at ${appointmentForm.time}!`);
                setShowAppointmentModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-medium text-slate-700 mb-1">Patient</label>
                <select
                  value={appointmentForm.patient}
                  onChange={(e) => setAppointmentForm({ ...appointmentForm, patient: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white focus:border-[#0E3D2A] outline-none font-medium"
                >
                  <option>sk strategies (VARA-1002) - 8560303216</option>
                  <option>sk strategies (VARA-1001) - 8516516161</option>
                  <option>Deepak Rao (VARA-1001) - 9849011223</option>
                  <option>P. Lakshmi Devi (VARA-1003) - 9440188992</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Appointment Date</label>
                  <input
                    type="date"
                    required
                    min={getLocalDateString()}
                    value={appointmentForm.date}
                    onChange={(e) => setAppointmentForm({ ...appointmentForm, date: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Time Slot</label>
                  <select
                    value={appointmentForm.time}
                    onChange={(e) => setAppointmentForm({ ...appointmentForm, time: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white font-mono"
                  >
                    <option>10:00 AM</option>
                    <option>11:00 AM</option>
                    <option>12:00 PM</option>
                    <option>02:30 PM</option>
                    <option>04:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Consulting Vaidya</label>
                  <select
                    value={appointmentForm.doctor}
                    onChange={(e) => setAppointmentForm({ ...appointmentForm, doctor: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white"
                  >
                    <option>Dr. Suresh Mehta</option>
                    <option>Dr. Akhilesh Tripathi</option>
                    <option>Dr. K. N. Namboodiri</option>
                    <option>Dr. Radhika Sharma</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Visit Category</label>
                  <select
                    value={appointmentForm.visitCategory}
                    onChange={(e) => setAppointmentForm({ ...appointmentForm, visitCategory: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white"
                  >
                    <option>First Consultation</option>
                    <option>Follow-up Consultation</option>
                    <option>Camp Review</option>
                    <option>Emergency Triage</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Chief Complaints / Visit Purpose</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Knee pain follow-up, 1-week fistula thread replacement, Clinical Evaluation.."
                  value={appointmentForm.chiefComplaints}
                  onChange={(e) => setAppointmentForm({ ...appointmentForm, chiefComplaints: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs outline-none focus:border-[#0E3D2A]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowAppointmentModal(false)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#4338CA] hover:bg-[#3730A3] text-white px-4 py-1.5 font-bold text-xs transition-colors cursor-pointer"
                >
                  ✓ Confirm Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: SEND CLINICAL DIET CHART                                         */}
      {/* ========================================================================= */}
      {showDietModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 shrink-0">
                  <UtensilsCrossed className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Send Multi-Specialty Diet Chart</h3>
                  <p className="text-[11px] text-slate-500">sk strategies (VARA-1002) &bull; CARDIAC CHECKUP</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowDietModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Patient</label>
                  <select className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white font-medium">
                    <option>sk strategies (8560303216)</option>
                    <option>Deepak Rao (9849011223)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Disease Diet Template</label>
                  <select
                    value={dietTemplate}
                    onChange={(e) => setDietTemplate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white font-semibold"
                  >
                    <option value="CARDIAC CHECKUP">CARDIAC CHECKUP</option>
                    <option value="DIABETES">DIABETES MELLITUS</option>
                    <option value="HYPERTENSION">HYPERTENSION</option>
                    <option value="OSTEOARTHRITIS">OSTEOARTHRITIS</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Vaidya In-Charge: <strong>**</strong></span>
                <textarea
                  rows={7}
                  value={dietText}
                  onChange={(e) => setDietText(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-2.5 font-mono text-xs leading-relaxed outline-none focus:border-[#0E3D2A]"
                />
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => handleCopy(dietText, 'Diet Chart Copied')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 text-xs cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copiedNotification === 'Diet Chart Copied' ? 'Copied ✓' : 'Copy Text'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    alert('Diet Chart sent directly to patient WhatsApp (+91 8560303216)!');
                    setShowDietModal(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E3D2A] hover:bg-[#092B1D] text-white px-3.5 py-1.5 font-semibold text-xs shadow-2xs cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: SEND GOOGLE REVIEW ON WHATSAPP                                   */}
      {/* ========================================================================= */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 shrink-0">
                  <Star className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Send Google Review on WhatsApp</h3>
                  <p className="text-[11px] text-slate-500">Fast 1-click review link with hospital naming</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">Patient</label>
                <select className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white font-medium">
                  <option>sk strategies (8560303216)</option>
                  <option>Deepak Rao (9849011223)</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">WhatsApp Message Content</label>
                <textarea
                  rows={5}
                  defaultValue="Namaste sk strategies, thank you for visiting VARA HOSPITAL, Gannavaram. Please take 30 seconds to rate your clinical care and doctor consultation on Google: https://g.page/r/varahospital-gannavaram/review"
                  className="w-full rounded-lg border border-slate-300 p-2.5 font-sans text-xs leading-relaxed outline-none focus:border-[#0E3D2A]"
                />
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => handleCopy('https://g.page/r/varahospital-gannavaram/review', 'Review Link Copied')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 text-xs cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Message</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    alert('Google review request dispatched to patient WhatsApp (+91 8560303216)!');
                    setShowReviewModal(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E3D2A] hover:bg-[#092B1D] text-white px-3.5 py-1.5 font-semibold text-xs shadow-2xs cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Send WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 5: LOG MINOR OT THREAD CHANGE                                   */}
      {/* ========================================================================= */}
      {showThreadChangeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 shrink-0">
                  <Scissors className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Log Procedure & Dressing Update</h3>
                  <p className="text-[11px] text-slate-500">sk strategies (VARA-1002) &bull; Sitting #2</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowThreadChangeModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Previous Length</label>
                  <input
                    type="text"
                    disabled
                    value="5.8 cm"
                    className="w-full rounded-lg border border-slate-200 p-2 text-xs bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">New Measured Length (cm)</label>
                  <input
                    type="text"
                    defaultValue="5.1 cm"
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs font-mono focus:border-rose-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Thread Lot / Batch</label>
                <input
                  type="text"
                  defaultValue="Apamarga Minor OT Batch #KS-2026-11"
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs focus:border-rose-600 outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Surgeon / Vaidya Notes</label>
                <textarea
                  rows={3}
                  placeholder="Granulation tissue healthy, minimal discharge, patient tolerating procedure well."
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs outline-none focus:border-rose-600"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowThreadChangeModal(false)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert('Minor OT Thread Change Logged successfully! Next due date set for +7 days.');
                    setShowThreadChangeModal(false);
                  }}
                  className="rounded-lg bg-[#881337] hover:bg-[#70102d] text-white px-4 py-1.5 font-bold text-xs shadow-xs transition-colors cursor-pointer"
                >
                  Save Sitting #2
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
