'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  Calendar,
  ShieldCheck,
  Stethoscope,
  Activity,
  Award,
  Clock,
  Phone,
  BedDouble,
  ArrowRight,
  ArrowDownRight,
  CheckCircle2,
  Users,
  Sparkles,
  MapPin,
  Ambulance,
  BadgeCheck,
  Navigation,
  Building2,
  ChevronRight,
  MessageCircle,
  Scissors,
  Brain,
  Pill,
  Filter,
  Search,
  Check,
  Copy,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

export default function PublicHomePage() {
  // --- Interactive State ---
  const [selectedSpecialtyFilter, setSelectedSpecialtyFilter] = useState<string>('all');
  const [activeDoctorTab, setActiveDoctorTab] = useState<'all' | 'vamsi' | 'naveen'>('all');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [showMapPreview, setShowMapPreview] = useState(false);
  const [activeHubTab, setActiveHubTab] = useState<number>(0);

  // Express booking desk state
  const [quickDept, setQuickDept] = useState<'surgery' | 'neurology' | 'ent' | 'ortho' | 'emergency' | 'opd'>('surgery');
  const [quickDate, setQuickDate] = useState('2026-11-28');
  const [selectedSlot, setSelectedSlot] = useState<string>('10:30 AM');
  const [patientName, setPatientName] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [bookingMode, setBookingMode] = useState<'token' | 'whatsapp'>('token');
  const [generatedToken, setGeneratedToken] = useState<{
    tokenNo: string;
    doctor: string;
    specialty: string;
    date: string;
    time: string;
    patient: string;
    phone: string;
  } | null>(null);

  // Specialty & Doctor Data mapping for the interactive desk
  const departmentConfig = {
    surgery: {
      name: 'Advanced Laparoscopic & General Surgery',
      doctor: 'Dr. N. L. Vamsi Krishna',
      degree: 'M.B.B.S., M.S. — Chief Surgeon & MD',
      initials: 'VK',
      room: 'Chamber 101 (Surgical OPD)',
      type: 'Daily Regular OP',
      timings: '10:00 AM – 01:30 PM & 05:30 PM – 08:30 PM',
      slots: ['10:30 AM', '11:15 AM', '12:00 PM', '06:00 PM', '07:15 PM'],
      fee: '₹0 (Pay at Hospital Desk)',
      icon: Scissors,
      color: 'emerald',
    },
    neurology: {
      name: 'Visiting Neurology Clinic',
      doctor: 'Dr. Naveen Thota',
      degree: 'Visiting Neurologist',
      initials: 'NT',
      room: 'Chamber 204 (Neuro Suite)',
      type: 'Specialist Visiting Clinic',
      timings: 'Scheduled Visiting Slots (Prior Confirmation)',
      slots: ['11:00 AM', '11:45 AM', '12:30 PM', '05:30 PM', '06:15 PM'],
      fee: 'Prior Slot Confirmation',
      icon: Brain,
      color: 'purple',
    },
    ent: {
      name: 'ENT (Ear, Nose & Throat) Care & Surgeries',
      doctor: 'ENT Surgical Specialist',
      degree: 'M.S. (ENT), DLO',
      initials: 'ENT',
      room: 'Chamber 103 (ENT Diagnostic Unit)',
      type: 'Daily OPD & Endoscopy',
      timings: '10:00 AM – 01:30 PM & 05:30 PM – 08:30 PM',
      slots: ['10:45 AM', '11:30 AM', '12:15 PM', '06:30 PM', '07:45 PM'],
      fee: '₹0 (Pay at Hospital Desk)',
      icon: Stethoscope,
      color: 'amber',
    },
    ortho: {
      name: 'Orthopedic Care & Fracture/Joint Surgeries',
      doctor: 'Orthopedic Consultant',
      degree: 'M.B.B.S., M.S. (Ortho), Fellowship in Arthroscopy',
      initials: 'ORT',
      room: 'Chamber 105 (Ortho & Trauma)',
      type: 'Daily Fracture & Joint OPD',
      timings: '10:00 AM – 01:30 PM & 05:30 PM – 08:30 PM',
      slots: ['10:15 AM', '11:00 AM', '12:30 PM', '05:45 PM', '07:00 PM'],
      fee: '₹0 (Pay at Hospital Desk)',
      icon: Activity,
      color: 'blue',
    },
    emergency: {
      name: '24/7 Emergency & Critical Care',
      doctor: 'Emergency Medical Officer & Trauma Team',
      degree: '24/7 Resuscitation Intensivists',
      initials: 'EMG',
      room: 'Ground Floor Emergency Trauma Bay',
      type: '24/7 Casualty Resuscitation',
      timings: 'Open 24 Hours / 365 Days',
      slots: ['Immediate Triage', 'Direct Casualty Intake', 'Ambulance Bay'],
      fee: 'Priority Immediate Care',
      icon: Ambulance,
      color: 'rose',
    },
    opd: {
      name: 'Outpatient (OP), Diagnostics & Pharmacy',
      doctor: 'General Physician & Resident Clinical Team',
      degree: 'M.B.B.S., MD (Internal Medicine)',
      initials: 'OPD',
      room: 'OP Intake & Lab Desk',
      type: 'Daily General OP',
      timings: '10:00 AM – 01:30 PM & 05:30 PM – 08:30 PM',
      slots: ['10:00 AM', '11:00 AM', '12:00 PM', '05:30 PM', '07:30 PM'],
      fee: '₹0 (Pay at Hospital Desk)',
      icon: Pill,
      color: 'teal',
    },
  };

  const currentDeptInfo = departmentConfig[quickDept];

  const handleGenerateToken = (e: React.FormEvent) => {
    e.preventDefault();
    const tokenNumber = `VAR-${Math.floor(100 + Math.random() * 900)}`;
    setGeneratedToken({
      tokenNo: tokenNumber,
      doctor: currentDeptInfo.doctor,
      specialty: currentDeptInfo.name,
      date: quickDate,
      time: selectedSlot,
      patient: patientName.trim() || 'Patient Guest',
      phone: patientPhone.trim() || '+91 98480 12345',
    });
  };

  // Copy address helper
  const handleCopyAddress = () => {
    navigator.clipboard.writeText(
      'Vara Hospital, Davajigudem, Vidya Nagar Main Road, Near St. John\'s School, Gannavaram, Andhra Pradesh - 521101'
    );
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  // Immediate Care Hub items from Reference Image 1
  const hubFeatures = [
    {
      title: 'Advanced Laparoscopy',
      tag: 'Minimally Invasive',
      desc: 'Minimally invasive surgical solutions for faster healing, minimal pain, and early return to daily life.',
      icon: Activity,
      color: 'emerald',
      action: 'Book Surgical OP',
      link: '/book-appointment?specialty=surgery',
    },
    {
      title: 'Multi-Specialty Excellence',
      tag: 'Comprehensive Care',
      desc: 'General Surgery, ENT, Orthopedics, and Visiting Neurology consultations under one roof.',
      icon: Stethoscope,
      color: 'amber',
      action: 'View All Clinics',
      link: '#services',
    },
    {
      title: '24/7 Emergency & Critical Care',
      tag: 'Immediate Resuscitation',
      desc: 'Round-the-clock trauma stabilization, diagnostic support, and in-house pharmacy.',
      icon: Ambulance,
      color: 'rose',
      action: 'Call Emergency Desk',
      link: `tel:${BRAND.phone}`,
    },
  ];

  // 6 Core Specialities from Reference Image 3
  const allServices = [
    {
      id: 'emergency',
      category: 'emergency',
      title: '24/7 Emergency & Critical Care',
      desc: 'Round-the-clock emergency resuscitation, trauma stabilization, acute abdominal emergencies, and continuous critical care monitoring.',
      linkText: 'Emergency Directions >',
      href: '/contact',
      badge: 'Open 24/7',
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
      icon: Ambulance,
    },
    {
      id: 'surgery',
      category: 'surgery',
      title: 'Advanced Laparoscopic & General Surgery',
      desc: 'Keyhole surgeries for gallbladder stones, appendix, hernia repairs, thyroid disorders, and anorectal procedures with rapid recovery.',
      linkText: 'Book Surgical Consultation >',
      href: '/book-appointment?specialty=surgery',
      badge: 'Dr. N. L. Vamsi Krishna',
      badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      icon: Scissors,
    },
    {
      id: 'ent',
      category: 'specialty',
      title: 'ENT (Ear, Nose & Throat) Care & Surgeries',
      desc: 'Complete diagnosis and microsurgical treatment for sinusitis, tonsillitis, nasal polyps, ear infections, vertigo, and hearing issues.',
      linkText: 'Consult ENT Specialist >',
      href: '/book-appointment?specialty=ent',
      badge: 'Micro-Endoscopy',
      badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
      icon: Stethoscope,
    },
    {
      id: 'ortho',
      category: 'specialty',
      title: 'Orthopedic Care & Fracture/Joint Surgeries',
      desc: 'Comprehensive fracture fixation, trauma orthopedics, joint pain and arthritis care, spine evaluation, and mobility restoration.',
      linkText: 'Consult Orthopedics >',
      href: '/book-appointment?specialty=orthopedics',
      badge: 'Joint & Trauma Care',
      badgeColor: 'bg-blue-50 text-blue-800 border-blue-200',
      icon: Activity,
    },
    {
      id: 'neurology',
      category: 'neurology',
      title: 'Visiting Neurology Clinic',
      desc: 'Expert evaluation by Dr. Naveen Thota for migraine, stroke prevention & recovery, seizure disorders, neuropathy, and memory concerns.',
      linkText: 'Schedule Neurology Visit >',
      href: '/book-appointment?doc=dr-naveen-thota',
      badge: 'Dr. Naveen Thota (Visiting)',
      badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
      icon: Brain,
    },
    {
      id: 'diagnostics',
      category: 'diagnostics',
      title: 'Outpatient (OP), Diagnostics & Pharmacy',
      desc: 'Streamlined daily OP consultations supported by reliable clinical laboratory diagnostics and an in-house 24/7 pharmacy.',
      linkText: 'Book General OP >',
      href: '/book-appointment',
      badge: '24/7 In-House Support',
      badgeColor: 'bg-teal-50 text-teal-800 border-teal-200',
      icon: Pill,
    },
  ];

  // Filtered services
  const filteredServices = useMemo(() => {
    if (selectedSpecialtyFilter === 'all') return allServices;
    return allServices.filter((s) => s.category === selectedSpecialtyFilter);
  }, [selectedSpecialtyFilter]);

  return (
    <div className="space-y-14 sm:space-y-20 pb-20">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION: Refined Clinical Frosted Glass + Doctors Showcase       */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F6FAF7] via-[#EAF6EE] to-[#D6EDE0] border-b border-emerald-200/75">
        {/* Subtle Luminous Ambient Lighting (Mint, Warm Cream, & Soft Studio Halo Behind Doctors) */}
        <div className="absolute -top-20 -left-16 w-[420px] h-[420px] rounded-full bg-emerald-200/40 blur-3xl pointer-events-none" />
        <div className="absolute top-6 left-[28%] w-[320px] h-[320px] rounded-full bg-amber-100/45 blur-3xl pointer-events-none" />
        <div className="hidden lg:block absolute top-10 right-[10%] w-[380px] h-[340px] rounded-full bg-white/55 blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#0D3825 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Upper Split Composition */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 lg:pt-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-end">
            {/* Left Column (6 cols): Refined Frosted Glass Content Card */}
            <div className="lg:col-span-6 pb-2 sm:pb-4 lg:pb-12 relative z-20">
              <div className="rounded-2xl sm:rounded-3xl bg-white/70 backdrop-blur-xl border border-white/95 shadow-[0_18px_45px_-15px_rgba(13,56,37,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] p-5 sm:p-7 space-y-4">
                {/* Eyebrow Row: Editorial Tagline + Patient Rating Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-950/10 pb-3">
                  <p className="text-[15px] sm:text-lg font-serif italic text-[#B45309] font-semibold tracking-normal">
                    &ldquo;Every life is a varam&rdquo;
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-amber-200/90 px-3 py-1 text-[11px] font-bold text-[#0D3825] shadow-2xs whitespace-nowrap">
                    <span className="text-amber-500 tracking-tight" aria-hidden="true">★★★★★</span>
                    <span>4.9 / 5</span>
                    <span className="text-slate-300">|</span>
                    <span className="inline-flex items-center gap-1.5 text-[#167D55]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#167D55]" />
                      24/7 Care
                    </span>
                  </span>
                </div>

                {/* Editorial Serif Headline Hierarchy */}
                <h1 className="font-serif font-bold tracking-[-0.015em] text-[#0D3825]">
                  <span className="block text-[30px] sm:text-[38px] lg:text-[42px] text-[#167D55] leading-[1.1]">
                    Vara Hospital
                  </span>
                  <span className="block text-[21px] sm:text-[27px] lg:text-[31px] text-[#0D3825] mt-1.5 leading-[1.22]">
                    <span className="whitespace-nowrap">24-Hour</span> Multi-Specialty &amp;{' '}
                    <br className="hidden sm:inline" />
                    Laparoscopic Center
                  </span>
                </h1>

                {/* Narrative Copy with Optimal Reading Measure */}
                <p className="text-[13.5px] sm:text-[14.5px] text-slate-600 max-w-[52ch] leading-[1.68] font-normal">
                  Located in the heart of Davajigudem, Gannavaram, Vara Hospital brings together minimally invasive laparoscopic precision, multi-specialty surgical care, and round-the-clock emergency response with genuine warmth and clinical integrity.
                </p>

                {/* Balanced Single-Row Clinical Highlights */}
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/80 border border-emerald-200/75 px-2.5 py-1.5 text-[11px] font-semibold text-[#0D3825] shadow-2xs whitespace-nowrap">
                    <MapPin className="h-3.5 w-3.5 text-[#167D55] shrink-0" />
                    <span>Davajigudem, Gannavaram</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/80 border border-emerald-200/75 px-2.5 py-1.5 text-[11px] font-semibold text-[#0D3825] shadow-2xs whitespace-nowrap">
                    <Activity className="h-3.5 w-3.5 text-[#167D55] shrink-0" />
                    <span>Keyhole Laparoscopy</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/80 border border-emerald-200/75 px-2.5 py-1.5 text-[11px] font-semibold text-[#0D3825] shadow-2xs whitespace-nowrap">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#167D55] shrink-0" />
                    <span>24/7 Lab &amp; Pharmacy</span>
                  </span>
                </div>

                {/* Conversion-Focused CTA Buttons (Preserved Labels & Destinations) */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#167D55] to-[#105B3E] hover:from-[#136947] hover:to-[#0C4630] min-h-[46px] px-5 sm:px-6 py-3 text-[13px] sm:text-sm font-semibold tracking-[0.01em] text-white transition-all shadow-md shadow-emerald-950/15 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Book Appointment via WhatsApp</span>
                  </a>

                  <a
                    href="#services"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white/85 hover:bg-white border border-emerald-700/35 hover:border-[#167D55] min-h-[46px] px-5 sm:px-6 py-3 text-[13px] sm:text-sm font-semibold tracking-[0.01em] text-[#0D3825] transition-all shadow-2xs hover:shadow-sm"
                  >
                    <span>Explore Services</span>
                    <ArrowDownRight className="h-4 w-4 text-[#167D55] shrink-0 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column (6 cols): Tall Portrait Indian Doctors Cutout Eliminating Top Empty Space */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-center items-end z-10 pointer-events-none select-none">
              <div className="relative w-full max-w-[350px] sm:max-w-[410px] lg:max-w-[465px] -mb-10 sm:-mb-14 lg:-mb-20 lg:ml-6">
                <img
                  src="/images/vara-hero-doctors.png"
                  alt="Vara Hospital Surgical & Medical Specialists"
                  className="w-full h-auto object-contain object-bottom drop-shadow-[0_20px_32px_rgba(13,56,37,0.14)] [mask-image:linear-gradient(to_bottom,black_68%,transparent_98%)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Overlapping 3-Card Clinical Highlights */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-2 sm:-mt-4 lg:-mt-6 pb-10 sm:pb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {/* Card 1: Advanced Laparoscopy */}
            <div className="rounded-2xl bg-gradient-to-b from-white/95 via-white/92 to-white/85 backdrop-blur-md border border-white p-5 sm:p-6 shadow-[0_14px_34px_-12px_rgba(13,56,37,0.12)] hover:shadow-[0_18px_38px_-10px_rgba(22,125,85,0.18)] hover:-translate-y-0.5 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full bg-[#167D55] text-white shadow-sm">
                    <HeartPulse className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#167D55] bg-[#E8F5EC] px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    Minimally Invasive
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-[17px] lg:text-lg text-[#0D3825]">
                    Advanced Laparoscopy
                  </h3>
                  <div className="w-8 h-[2px] bg-[#167D55] rounded-full" />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Minimally invasive surgical solutions for faster healing, minimal pain, and early return to daily life.
                </p>
              </div>

              <div className="pt-1">
                <Link
                  href="/book-appointment?specialty=surgery"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#167D55] hover:text-[#0D3825] hover:underline"
                >
                  <span>Book Surgical OP</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 2: Multi-Specialty Excellence */}
            <div className="rounded-2xl bg-gradient-to-b from-white/95 via-white/92 to-white/85 backdrop-blur-md border border-white p-5 sm:p-6 shadow-[0_14px_34px_-12px_rgba(13,56,37,0.12)] hover:shadow-[0_18px_38px_-10px_rgba(22,125,85,0.18)] hover:-translate-y-0.5 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full bg-[#167D55] text-white shadow-sm">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/70 whitespace-nowrap">
                    Comprehensive Care
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-[17px] lg:text-lg text-[#0D3825]">
                    Multi-Specialty Excellence
                  </h3>
                  <div className="w-8 h-[2px] bg-[#167D55] rounded-full" />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  General Surgery, ENT, Orthopedics, and Visiting Neurology consultations under one roof.
                </p>
              </div>

              <div className="pt-1">
                <a
                  href="#services"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#167D55] hover:text-[#0D3825] hover:underline"
                >
                  <span>Explore Clinics</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Card 3: 24/7 Emergency & Critical Care */}
            <div className="rounded-2xl bg-gradient-to-b from-white/95 via-white/92 to-white/85 backdrop-blur-md border border-white p-5 sm:p-6 shadow-[0_14px_34px_-12px_rgba(13,56,37,0.12)] hover:shadow-[0_18px_38px_-10px_rgba(22,125,85,0.18)] hover:-translate-y-0.5 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full bg-[#167D55] text-white shadow-sm">
                    <Ambulance className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#167D55] bg-[#E8F5EC] px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#167D55]" />
                    Open 24 Hours
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-[17px] lg:text-lg text-[#0D3825]">
                    24/7 Emergency Help
                  </h3>
                  <div className="w-8 h-[2px] bg-[#167D55] rounded-full" />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Round-the-clock trauma stabilization, diagnostic support, and in-house pharmacy at Vidya Nagar Main Road, Davajigudem.
                </p>
              </div>

              <div className="pt-1 flex items-center justify-between gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#167D55] hover:text-[#0D3825] hover:underline shrink-0"
                >
                  <span>Directions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="text-[10px] text-slate-500 font-medium truncate">Near St. John&apos;s School</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* HIGHLY INTERACTIVE EXPRESS CONSULTATION DESK & INSTANT APPOINTMENT HUB    */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-emerald-200/80 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(13,56,37,0.08)] space-y-6">
            {/* Top Bar Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0D3825] text-emerald-300 shadow-xs shrink-0">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[#0D3825] tracking-tight">
                    Express Consultation Desk
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    Instant OPD Appointment &bull; Live Schedule &bull; Davajigudem, Gannavaram
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[#167D55] font-bold bg-[#E8F5EC] px-3 py-1.5 rounded-full border border-emerald-200/80 inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#167D55]" />
                  No Pre-payment Required &bull; Pay at Hospital Desk
                </span>
              </div>
            </div>

            {/* Quick Interactive Department Switcher Pills */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                1. Select Clinical Speciality:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {[
                  { id: 'surgery', name: 'Laparoscopy & Surgery', icon: Scissors, doc: 'Dr. Vamsi Krishna' },
                  { id: 'neurology', name: 'Visiting Neurology', icon: Brain, doc: 'Dr. Naveen Thota' },
                  { id: 'ent', name: 'ENT Care & Surgeries', icon: Stethoscope, doc: 'ENT Specialist' },
                  { id: 'ortho', name: 'Orthopedics & Fracture', icon: Activity, doc: 'Ortho Consultant' },
                  { id: 'emergency', name: '24/7 Emergency & ICU', icon: Ambulance, doc: 'Trauma Team' },
                  { id: 'opd', name: 'General OP & Pharmacy', icon: Pill, doc: 'Resident Physician' },
                ].map((dept) => {
                  const DeptIcon = dept.icon;
                  const isCurrent = quickDept === dept.id;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => {
                        setQuickDept(dept.id as any);
                        setGeneratedToken(null);
                      }}
                      className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                        isCurrent
                          ? 'border-emerald-600 bg-emerald-50/80 shadow-xs ring-1 ring-emerald-600'
                          : 'border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                            isCurrent ? 'bg-emerald-700 text-white' : 'bg-slate-200/80 text-slate-700'
                          }`}
                        >
                          <DeptIcon className="h-3.5 w-3.5" />
                        </div>
                        {isCurrent && <CheckCircle2 className="h-4 w-4 text-emerald-700" />}
                      </div>
                      <div>
                        <p className={`text-xs font-extrabold line-clamp-1 ${isCurrent ? 'text-emerald-950' : 'text-slate-800'}`}>
                          {dept.name}
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium truncate">{dept.doc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Active Specialist & Chamber Live Preview Card */}
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 via-emerald-50/30 to-white p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-[#0D3825] text-white font-serif font-black text-lg sm:text-xl shadow-xs shrink-0">
                  {currentDeptInfo.initials}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-sm sm:text-base text-slate-900">
                      {currentDeptInfo.doctor}
                    </span>
                    <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-full border border-emerald-200">
                      {currentDeptInfo.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">
                    {currentDeptInfo.degree} &bull; <strong className="text-slate-800">{currentDeptInfo.room}</strong>
                  </p>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                    🕒 Consultation Timings: {currentDeptInfo.timings}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
                <span className="text-xs font-mono font-bold bg-white px-3 py-1.5 rounded-xl border border-slate-200 text-slate-800 shadow-2xs">
                  Fee: <strong className="text-emerald-700">{currentDeptInfo.fee}</strong>
                </span>
              </div>
            </div>

            {/* Date & Interactive Slot Selector */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              {/* Preferred Date */}
              <div className="md:col-span-4 space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  2. Preferred Date of Visit:
                </label>
                <input
                  aria-label="Preferred Date of Visit"
                  type="date"
                  value={quickDate}
                  onChange={(e) => {
                    setQuickDate(e.target.value);
                    setGeneratedToken(null);
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs font-mono text-slate-800 font-semibold focus:border-emerald-600 outline-none shadow-2xs"
                />
                <span className="text-[10px] text-slate-500 block">
                  Available for same-day triage and scheduled visits.
                </span>
              </div>

              {/* Time Slots */}
              <div className="md:col-span-8 space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  3. Select Preferred Time Slot:
                </label>
                <div className="flex flex-wrap gap-2">
                  {currentDeptInfo.slots.map((slot) => {
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-800 text-white shadow-sm ring-2 ring-emerald-600 scale-102'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-emerald-300'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Instant Token Generator Form or Generated Token Card */}
            {!generatedToken ? (
              <form
                onSubmit={handleGenerateToken}
                className="pt-2 border-t border-slate-100 flex flex-col lg:flex-row items-center gap-3"
              >
                <div className="w-full lg:w-1/3">
                  <input
                    type="text"
                    required
                    placeholder="Patient Full Name *"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div className="w-full lg:w-1/3">
                  <input
                    type="tel"
                    required
                    placeholder="Patient Mobile Number *"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs font-mono text-slate-800 placeholder-slate-400 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div className="w-full lg:w-1/3 flex items-center gap-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] hover:from-[#0D4C33] hover:to-[#126846] py-2.5 px-4 text-xs font-bold text-white transition-all shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Generate Instant OPD Token</span>
                  </button>

                  <a
                    href={`https://wa.me/919848012345?text=Hello%20Vara%20Hospital,%20I%20would%20like%20to%20book%20an%20OPD%20appointment%20with%20${encodeURIComponent(
                      currentDeptInfo.doctor
                    )}%20for%20${encodeURIComponent(currentDeptInfo.name)}%20on%20${quickDate}%20at%20${selectedSlot}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-all shrink-0 cursor-pointer"
                    title="Book directly via WhatsApp"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </form>
            ) : (
              /* Live Instant OPD Token Slip Preview */
              <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 p-5 space-y-4 animate-in fade-in zoom-in-95">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-200/80 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white font-bold">
                      <Check className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-emerald-950">
                        OPD Consultation Token Generated Successfully!
                      </h4>
                      <p className="text-xs text-emerald-800">
                        Please present this token at Vara Hospital reception desk in Davajigudem.
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-base font-black px-3 py-1 bg-white rounded-xl border border-emerald-300 text-emerald-900 shadow-2xs self-start sm:self-auto">
                    Token #{generatedToken.tokenNo}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-white p-3.5 rounded-xl border border-emerald-200">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Patient</span>
                    <strong className="text-slate-900">{generatedToken.patient}</strong>
                    <span className="text-[11px] text-slate-500 block font-mono">{generatedToken.phone}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Consultant Doctor</span>
                    <strong className="text-emerald-900">{generatedToken.doctor}</strong>
                    <span className="text-[11px] text-slate-500 block truncate">{generatedToken.specialty}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Appointment Date</span>
                    <strong className="text-slate-900 font-mono">{generatedToken.date}</strong>
                    <span className="text-[11px] text-emerald-700 block font-bold">Slot: {generatedToken.time}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Hospital Desk</span>
                    <strong className="text-slate-900">Davajigudem Center</strong>
                    <span className="text-[10px] text-slate-500 block">Pay ₹0 Pre-payment</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://wa.me/919848012345?text=Hello%20Vara%20Hospital,%20I%20have%20generated%20OPD%20Token%20%23${generatedToken.tokenNo}%20for%20Patient%20${encodeURIComponent(
                        generatedToken.patient
                      )}%20with%20${encodeURIComponent(generatedToken.doctor)}%20on%20${generatedToken.date}%20at%20${generatedToken.time}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white font-bold text-xs hover:bg-emerald-800 transition-all shadow-xs"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Send Token to WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-xs"
                    >
                      <span>Print Slip</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setGeneratedToken(null);
                      setPatientName('');
                      setPatientPhone('');
                    }}
                    className="text-xs font-bold text-emerald-800 hover:underline"
                  >
                    + Book Another Consultation
                  </button>
                </div>
              </div>
            )}
          </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SPECIALISTS SHOWCASE (COHESIVE EDITORIAL SHOWCASE BAND)                */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-b from-[#F5FAF7]/90 via-[#F1F8F4]/70 to-white border-y border-emerald-100/80 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-emerald-900/10 pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-block text-[11px] font-bold text-[#167D55] uppercase tracking-wider bg-[#E8F5EC] px-3 py-1 rounded-full border border-emerald-200/80">
              Clinical Leadership
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0D3825] tracking-tight">
              Our Medical Specialists
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Led by dedicated surgical and medical specialists committed to ethical care, clear patient communication, and modern clinical outcomes.
            </p>
          </div>

          {/* Interactive Doctor Switcher Tab */}
          <div className="flex items-center gap-1.5 rounded-xl bg-white p-1 border border-emerald-200/80 shadow-2xs shrink-0 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveDoctorTab('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeDoctorTab === 'all'
                  ? 'bg-[#167D55] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-[#0D3825]'
              }`}
            >
              All Specialists
            </button>
            <button
              type="button"
              onClick={() => setActiveDoctorTab('vamsi')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeDoctorTab === 'vamsi'
                  ? 'bg-[#167D55] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-[#0D3825]'
              }`}
            >
              Dr. Vamsi Krishna
            </button>
            <button
              type="button"
              onClick={() => setActiveDoctorTab('naveen')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeDoctorTab === 'naveen'
                  ? 'bg-[#167D55] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-[#0D3825]'
              }`}
            >
              Dr. Naveen Thota
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Doctor 1: Dr. N. L. Vamsi Krishna */}
          {(activeDoctorTab === 'all' || activeDoctorTab === 'vamsi') && (
            <div className="rounded-3xl border border-slate-200/90 border-t-4 border-t-[#167D55] bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group hover:border-emerald-300">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  {/* Initials Avatar Box matching Image 2 */}
                  <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-[#167D55] text-white font-serif font-bold text-2xl sm:text-3xl shadow-md shrink-0 group-hover:scale-105 transition-transform">
                    VK
                  </div>

                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 border border-emerald-200">
                      Chief Surgeon &amp; Managing Director
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0D3825] group-hover:text-[#167D55] transition-colors">
                      Dr. N. L. Vamsi Krishna
                    </h3>
                    <p className="text-xs sm:text-sm text-[#B45309] font-bold">
                      M.B.B.S., M.S. — General &amp; Laparoscopic Surgeon
                    </p>
                  </div>
                </div>

                {/* Doctor Bio from Reference Photo 2 */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  As Chief Surgeon and Managing Director of Vara Hospital, Dr. N. L. Vamsi Krishna leads our surgical and emergency services. He specializes in advanced minimally invasive laparoscopic surgeries, gastrointestinal and general surgical procedures, and trauma care with a compassionate, patient-first philosophy.
                </p>
              </div>

              {/* Tags and CTA from Reference Photo 2 */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 hover:bg-emerald-50 hover:border-emerald-200 transition-colors">
                    <Scissors className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Minimally Invasive Laparoscopy</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 hover:bg-emerald-50 hover:border-emerald-200 transition-colors">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>24/7 Surgical Emergency Care</span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Regular OPD Schedule</span>
                    <span className="text-xs font-bold text-slate-800">
                      10:00 AM – 01:30 PM &bull; 05:30 PM – 08:30 PM
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-all"
                      title="Quick WhatsApp Booking"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <Link
                      href="/book-appointment?doc=dr-vamsi-krishna"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] text-white px-4 py-2 text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Doctor 2: Dr. Naveen Thota */}
          {(activeDoctorTab === 'all' || activeDoctorTab === 'naveen') && (
            <div className="rounded-3xl border border-slate-200/90 border-t-4 border-t-amber-500 bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group hover:border-amber-300">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  {/* Initials Avatar Box matching Image 2 */}
                  <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-[#1C3F3B] text-white font-serif font-bold text-2xl sm:text-3xl shadow-md shrink-0 group-hover:scale-105 transition-transform">
                    NT
                  </div>

                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 border border-amber-200">
                      Visiting Specialist Clinic
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0D3825] group-hover:text-[#B45309] transition-colors">
                      Dr. Naveen Thota
                    </h3>
                    <p className="text-xs sm:text-sm text-[#167D55] font-bold">
                      Visiting Neurologist
                    </p>
                  </div>
                </div>

                {/* Doctor Bio from Reference Photo 2 */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Dr. Naveen Thota conducts dedicated visiting neurology clinics at Vara Hospital, providing specialized neurological consultations and diagnostics for migraines, chronic headaches, stroke management, epilepsy, vertigo, neuropathy, and nerve disorders.
                </p>
              </div>

              {/* Tags and CTA from Reference Photo 2 */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 hover:bg-amber-50 hover:border-amber-200 transition-colors">
                    <Brain className="h-3.5 w-3.5 text-amber-600" />
                    <span>Neurological Diagnostics</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 hover:bg-amber-50 hover:border-amber-200 transition-colors">
                    <Calendar className="h-3.5 w-3.5 text-amber-600" />
                    <span>Scheduled Visiting Slots</span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Visiting Clinic Schedule</span>
                    <span className="text-xs font-bold text-amber-800">
                      Prior Slot Confirmation via WhatsApp Desk
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 transition-all"
                      title="Inquire Visiting Slot on WhatsApp"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <Link
                      href="/book-appointment?doc=dr-naveen-thota"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] text-white px-4 py-2 text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Book Visiting Slot</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SPECIALITIES & SERVICES SECTION (SCROLL-MARGIN + COHESIVE EDITORIAL)   */}
      {/* ========================================================================= */}
      <section id="services" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block text-[11px] font-bold text-[#167D55] uppercase tracking-wider bg-[#E8F5EC] px-3.5 py-1 rounded-full border border-emerald-200/80">
              Departments &bull; Clinical Excellence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0D3825] tracking-tight">
              Specialities &amp; Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
              State-of-the-art medical and surgical capabilities tailored for comprehensive care in Gannavaram.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex items-center flex-wrap gap-1.5 text-xs font-semibold">
            {[
              { id: 'all', label: 'All Services (6)' },
              { id: 'emergency', label: 'Emergency (24/7)' },
              { id: 'surgery', label: 'Laparoscopy' },
              { id: 'neurology', label: 'Neurology' },
              { id: 'specialty', label: 'ENT & Ortho' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedSpecialtyFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  selectedSpecialtyFilter === tab.id
                    ? 'bg-[#167D55] text-white font-bold shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Specialities Grid from Reference Photo 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((card) => {
            const CardIcon = card.icon;
            return (
              <div
                key={card.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between group space-y-4 hover:border-emerald-300 hover:-translate-y-0.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                      <CardIcon className="h-5 w-5" />
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${card.badgeColor}`}>
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-base sm:text-lg text-[#0D3825] group-hover:text-[#167D55] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
                  >
                    <span>{card.linkText}</span>
                  </Link>

                  <Link
                    href={`/book-appointment?specialty=${card.category}`}
                    className="text-[11px] font-semibold text-slate-500 hover:text-emerald-700"
                  >
                    Check Slots →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. HOURS & ADDRESS SECTION (EXACT TO REFERENCE PHOTO 4 + LIVE FEATURES)   */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Hospital & Consultation Hours (Light Card) */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-md flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0D3825] text-emerald-300 shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#0D3825] tracking-tight">
                      Hospital &amp; Consultation Hours
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Open all 7 days of the week
                    </p>
                  </div>
                </div>

                {/* Live Open Status Indicator */}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EC] px-3 py-1 text-[11px] font-bold text-[#167D55] border border-emerald-200/80">
                  <span className="h-2 w-2 rounded-full bg-[#167D55]" />
                  Active OPD Desk
                </span>
              </div>

              {/* Emergency Banner from Reference Photo 4 */}
              <div className="rounded-xl bg-[#167D55] text-white p-3.5 px-4 flex items-center justify-between text-xs font-bold shadow-xs">
                <span>Emergency &amp; Trauma Services</span>
                <span className="font-mono">Open 24 Hours (Mon–Sun)</span>
              </div>

              {/* Timing Rows from Reference Photo 4 */}
              <div className="space-y-2 text-xs">
                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 flex items-center justify-between hover:bg-emerald-50/30 transition-colors">
                  <span className="font-medium text-slate-700">Morning Regular OP</span>
                  <span className="font-bold text-slate-900 font-mono">10:00 AM – 01:30 PM</span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 flex items-center justify-between hover:bg-emerald-50/30 transition-colors">
                  <span className="font-medium text-slate-700">Evening Regular OP</span>
                  <span className="font-bold text-slate-900 font-mono">05:30 PM – 08:30 PM</span>
                </div>

                <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-3.5 flex items-center justify-between hover:bg-amber-100/50 transition-colors">
                  <span className="font-medium text-slate-700">Dr. Naveen Thota (Neurology)</span>
                  <span className="font-bold text-amber-800">Visiting Clinic (Prior Slot)</span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 flex items-center justify-between hover:bg-emerald-50/30 transition-colors">
                  <span className="font-medium text-slate-700">Diagnostics &amp; Pharmacy</span>
                  <span className="font-bold text-slate-900">24/7 Support Available</span>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 italic pt-2 border-t border-slate-100">
              * For specialist visiting timings or urgent surgical consultations, please confirm via our WhatsApp desk.
            </p>
          </div>

          {/* Card 2: Hospital Address & Landmark (Dark Pine Green Card) */}
          <div className="rounded-3xl bg-gradient-to-br from-[#0D3825] via-[#12392A] to-[#082218] text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-amber-400 shrink-0 border border-white/10">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-white tracking-tight">
                      Hospital Address &amp; Landmark
                    </h3>
                    <p className="text-xs text-emerald-200/80 font-medium">
                      Gannavaram, Krishna District, Andhra Pradesh
                    </p>
                  </div>
                </div>

                {/* 1-Click Copy Address Button */}
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:text-white transition-all cursor-pointer border border-white/15"
                  title="Copy full address to clipboard"
                >
                  {copiedAddress ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedAddress ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              {/* Inner card with exact details */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-4">
                <div>
                  <h4 className="text-base font-extrabold text-amber-400">
                    Vara Hospital
                  </h4>
                  <p className="text-xs text-emerald-100/90 leading-relaxed mt-1 font-medium">
                    Davajigudem, Vidya Nagar Main Road, <br />
                    Near St. John&apos;s School, <br />
                    Gannavaram, Andhra Pradesh.
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 text-xs text-amber-300 font-medium flex items-center gap-2">
                  <Building2 className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>Landmark: Right near St. John&apos;s School, Vidya Nagar Main Road</span>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                  <p className="flex items-center gap-2 text-white">
                    <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>+91 98480 12345 (Reception &amp; 24/7 Emergency)</span>
                  </p>
                  <p className="flex items-center gap-2 text-emerald-200">
                    <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>WhatsApp Appointment Desk Available</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Buttons from Reference Photo 4 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href="https://maps.google.com/?q=Davajigudem+Vidya+Nagar+Gannavaram"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5A93C] hover:bg-[#d49930] px-4 py-3 text-xs font-bold text-slate-950 transition-all shadow-md cursor-pointer text-center"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Google Maps Directions</span>
              </a>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#167D55] hover:bg-[#105B3E] px-4 py-3 text-xs font-bold text-white transition-all shadow-md cursor-pointer text-center"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Share Location on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}