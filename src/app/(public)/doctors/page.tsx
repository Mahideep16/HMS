'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  Activity,
  Stethoscope,
  Sparkles,
  ShieldCheck,
  Award,
  Calendar,
  Clock,
  Phone,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Check,
  ChevronRight,
  BadgeCheck,
  Baby,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

interface DepartmentHeroItem {
  id: string;
  deptKey: string;
  navLabel: string;
  deptTitle: string;
  badgeTag: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  heroHeadline: string;
  heroSubtitle: string;
  doctorName: string;
  doctorTitle: string;
  qualifications: string;
  experience: string;
  consultationFee: number;
  availableDays: string;
  availableTiming: string;
  highlights: string[];
  imageSrc: string;
  accentBg: string;
  accentBorder: string;
  accentButton: string;
  bgGradient: string;
  specialIcon: any;
  floatingBadge: {
    title: string;
    subtitle: string;
    icon: string;
  };
}

const DEPARTMENT_HEROES: DepartmentHeroItem[] = [
  {
    id: 'dept-cardio',
    deptKey: 'cardiology',
    navLabel: 'Cardiology',
    deptTitle: 'Cardiology & Critical Coronary Care (CCU)',
    badgeTag: 'CARDIOLOGY & HEART SURVEILLANCE',
    badgeBg: 'bg-rose-50',
    badgeBorder: 'border-rose-200',
    badgeText: 'text-rose-800',
    heroHeadline: 'Comprehensive Cardiac Care, 2D Echo & Cath Lab',
    heroSubtitle:
      'Led by senior interventional cardiologist Dr. Suresh Mehta, providing 24x7 acute myocardial infarction triage, primary angioplasty, 2D color Doppler echocardiography, and long-term hypertension rehabilitation.',
    doctorName: 'Dr. Suresh Mehta',
    doctorTitle: 'Senior Interventional Cardiologist & CCU Director',
    qualifications: 'MBBS, MD (Medicine), DM (Cardiology), FACC',
    experience: '18+ Years Clinical Practice',
    consultationFee: 900,
    availableDays: 'Monday to Saturday',
    availableTiming: '09:00 AM - 01:00 PM',
    highlights: [
      '24x7 Emergency Cath Lab & Primary PTCA Angioplasty',
      'Advanced 2D-Echocardiography & Strain Imaging',
      'Dedicated 8-Bed Intensive Coronary Care Unit (CCU)',
      'Cardiac DASH Diet & Lipid Profile Clinic',
    ],
    imageSrc: '/images/doctor_cardio_cutout.png',
    accentBg: 'bg-gradient-to-br from-rose-600 via-red-600 to-rose-700',
    accentBorder: 'border-rose-300',
    accentButton: 'bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-700 hover:to-red-800 text-white',
    bgGradient: 'from-[#FFF1F2] via-[#FFF5F5] to-white',
    specialIcon: HeartPulse,
    floatingBadge: {
      title: 'Cath Lab Active',
      subtitle: '24x7 Primary PTCA',
      icon: 'heart',
    },
  },
  {
    id: 'dept-gynae',
    deptKey: 'gynecology',
    navLabel: 'Gynecology',
    deptTitle: 'Obstetrics, High-Risk Maternity & Laparoscopic Gynecology',
    badgeTag: 'WOMEN & MATERNITY HEALTH',
    badgeBg: 'bg-pink-50',
    badgeBorder: 'border-pink-200',
    badgeText: 'text-pink-800',
    heroHeadline: 'Gentle Deliveries, Fetal Medicine & Laparoscopic Surgery',
    heroSubtitle:
      'Dedicated care for women through every stage of motherhood and reproductive health. Equipped with modern birthing suites, 4D fetal ultrasound scans, painless labor epidurals, and advanced laparoscopic gynecologic surgery.',
    doctorName: 'Dr. Swathi Reddy',
    doctorTitle: 'Chief Consultant Obstetrician & Laparoscopic Gynecologist',
    qualifications: 'MBBS, MS (OBG), DNB, FMAS (Laparoscopy)',
    experience: '14+ Years Clinical Practice',
    consultationFee: 750,
    availableDays: 'Monday to Saturday',
    availableTiming: '10:00 AM - 03:00 PM',
    highlights: [
      'Painless Normal Delivery & 24/7 Emergency C-Section Suites',
      'High-Risk Pregnancy, Gestational Diabetes & Twin Monitoring',
      'Laparoscopic Ovarian Cystectomy & Uterine Fibroid Removal',
      'Comprehensive Well-Woman & Menopause Screening Programs',
    ],
    imageSrc: '/images/doctor_female_cutout.png',
    accentBg: 'bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600',
    accentBorder: 'border-pink-300',
    accentButton: 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white',
    bgGradient: 'from-[#FDF2F8] via-[#FFF1F2] to-white',
    specialIcon: Baby,
    floatingBadge: {
      title: 'Maternity Care',
      subtitle: 'Painless Labor Suites',
      icon: 'baby',
    },
  },
  {
    id: 'dept-dental',
    deptKey: 'dental',
    navLabel: 'Dental & Oral',
    deptTitle: 'Dental, Maxillofacial Surgery & Smile Design Studio',
    badgeTag: 'ADVANCED DENTAL & SMILE STUDIO',
    badgeBg: 'bg-fuchsia-50',
    badgeBorder: 'border-fuchsia-200',
    badgeText: 'text-fuchsia-800',
    heroHeadline: 'Painless Laser Dentistry, Implants & Cosmetic Smile Design',
    heroSubtitle:
      'Modern digital dental department delivering single-visit rotary root canals, dental implants, invisible aligners, and cosmetic smile makeovers in a sterile, comforting environment designed for anxious patients.',
    doctorName: 'Dr. K. Sneha',
    doctorTitle: 'Consultant Dental & Oral-Maxillofacial Surgeon',
    qualifications: 'BDS, MDS (Oral & Maxillofacial Surgery)',
    experience: '11+ Years Clinical Practice',
    consultationFee: 500,
    availableDays: 'Daily (Monday to Sunday)',
    availableTiming: '10:00 AM - 06:00 PM',
    highlights: [
      'Single-Visit Painless Rotary Endodontics (Root Canal)',
      'Digital Titanium Dental Implants with Lifetime Warranty',
      'Ceramic Zirconia Crowns & Computerized Smile Makeovers',
      'Children Pediatric Preventive Fluoride & Orthodontic Braces',
    ],
    imageSrc: '/images/doctor_dental_cutout.png',
    accentBg: 'bg-gradient-to-br from-[#E11D48] via-[#DB2777] to-[#9333EA]',
    accentBorder: 'border-fuchsia-300',
    accentButton: 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white',
    bgGradient: 'from-[#FDF2F8] via-[#FAF5FF] to-white',
    specialIcon: Sparkles,
    floatingBadge: {
      title: 'Smile Studio',
      subtitle: 'Single-Visit Implants',
      icon: 'sparkles',
    },
  },
  {
    id: 'dept-medicine',
    deptKey: 'medicine',
    navLabel: 'General Medicine',
    deptTitle: 'General Medicine, Diabetology & Infectious Disease Triage',
    badgeTag: 'PHYSICIAN CARE & DIABETOLOGY',
    badgeBg: 'bg-blue-50',
    badgeBorder: 'border-blue-200',
    badgeText: 'text-blue-800',
    heroHeadline: 'Holistic Adult Medicine, Diabetes Titration & Fever Triage',
    heroSubtitle:
      'Comprehensive multi-system clinical care for diabetes mellitus, hypertension, respiratory allergies, acute viral infections, and thyroid disorders. Connected directly with our in-house automated laboratory and pharmacy.',
    doctorName: 'Dr. Priya Joshi',
    doctorTitle: 'Chief Consultant Physician & Clinical Diabetologist',
    qualifications: 'MBBS, MD (General Medicine)',
    experience: '16+ Years Clinical Practice',
    consultationFee: 650,
    availableDays: 'Monday to Saturday',
    availableTiming: '09:00 AM - 04:00 PM',
    highlights: [
      'Tri-Monthly HbA1c & Fasting Glucose Optimization Regimens',
      'Resistant Hypertension & Dyslipidemia Cardiovascular Care',
      'Acute Tropical Fever Bay (Dengue, Typhoid & Viral Panel)',
      'Geriatric Medicine & Preventive Annual Health Checkups',
    ],
    imageSrc: '/images/doctor_surgeon_cutout.png',
    accentBg: 'bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-700',
    accentBorder: 'border-blue-300',
    accentButton: 'bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white',
    bgGradient: 'from-[#EFF6FF] via-[#F0FDF4] to-white',
    specialIcon: Stethoscope,
    floatingBadge: {
      title: 'Diabetes Clinic',
      subtitle: 'Continuous Glucose Care',
      icon: 'stethoscope',
    },
  },
  {
    id: 'dept-ortho',
    deptKey: 'orthopedics',
    navLabel: 'Orthopedics & Spine',
    deptTitle: 'Orthopedics, Robotic Joint Replacement & Spine Care',
    badgeTag: 'JOINT & TRAUMA SURGERY',
    badgeBg: 'bg-indigo-50',
    badgeBorder: 'border-indigo-200',
    badgeText: 'text-indigo-800',
    heroHeadline: 'Robotic Joint Replacements, Spine Decompression & Fracture Bay',
    heroSubtitle:
      'Premier orthopedic and trauma center offering robotic total knee and hip replacements, arthroscopic ACL reconstruction, minimally invasive spine surgery, and 24x7 fracture fixation for accident trauma.',
    doctorName: 'Dr. Ananya Gupta',
    doctorTitle: 'Consultant Orthopedic & Joint Replacement Surgeon',
    qualifications: 'MBBS, MS (Ortho), MCh (Ortho, UK)',
    experience: '14+ Years Clinical Practice',
    consultationFee: 800,
    availableDays: 'Monday to Saturday',
    availableTiming: '10:00 AM - 02:00 PM',
    highlights: [
      'Rapid-Recovery Robotic Total Knee & Hip Arthroplasty',
      'Keyhole Arthroscopic Sports Injury & Ligament Repair',
      'Micro-Endoscopic Disc Decompression for Sciatica & Neck Pain',
      '24/7 Complex Trauma, Poly-Trauma & Pediatric Bone Fixation',
    ],
    imageSrc: '/images/doctor_ortho_cutout.png',
    accentBg: 'bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-800',
    accentBorder: 'border-indigo-300',
    accentButton: 'bg-gradient-to-r from-indigo-600 to-blue-700 hover:from-indigo-700 hover:to-blue-800 text-white',
    bgGradient: 'from-[#EEF2FF] via-[#F8FAFC] to-white',
    specialIcon: Activity,
    floatingBadge: {
      title: 'Robotic Ortho',
      subtitle: 'Computer-Assisted Knee',
      icon: 'activity',
    },
  },
];

export default function DoctorsPage() {
  const [activeTab, setActiveTab] = useState('all');

  const scrollToDept = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-16 pb-20 font-sans text-slate-800">
      {/* 1. TOP HERO HEADER */}
      <section className="bg-gradient-to-b from-[#E8F5EC] via-[#F4F9F6] to-white border-b border-slate-200 py-12 lg:py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-emerald-800 border border-emerald-200 shadow-2xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>NABH Standards &bull; Full-Time Senior Medical Faculty</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Consult With Premier Specialists &amp; Surgeons
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Every clinical department at <strong className="text-slate-900 font-bold">{BRAND.name}</strong> is anchored by distinguished consultants dedicated to ethical diagnosis, personalized clinical care, and compassionate healing.
          </p>

          {/* Sticky Quick-Jump Navigation Bar */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            {DEPARTMENT_HEROES.map((dept) => {
              const Icon = dept.specialIcon;
              const isActive = activeTab === dept.id;
              return (
                <button
                  key={dept.id}
                  onClick={() => scrollToDept(dept.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-2xs cursor-pointer border ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{dept.navLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. SEQUENTIAL DEPARTMENT HERO SHOWCASE (REFERENCE IMAGE AESTHETICS) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {DEPARTMENT_HEROES.map((dept, index) => {
          const Icon = dept.specialIcon;
          const isEven = index % 2 === 0;

          return (
            <section
              key={dept.id}
              id={dept.id}
              className={`rounded-3xl border ${dept.accentBorder} bg-gradient-to-b ${dept.bgGradient} p-6 sm:p-10 lg:p-12 shadow-xl relative overflow-hidden transition-all`}
            >
              {/* Subtle ambient light shape */}
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/40 blur-3xl pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                {/* Text Content (7 cols on desktop) */}
                <div className={`space-y-6 ${isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'}`}>
                  {/* Department Badge */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider border ${dept.badgeBg} ${dept.badgeBorder} ${dept.badgeText}`}>
                      <Icon className="h-3.5 w-3.5" />
                      <span>{dept.badgeTag}</span>
                    </span>
                    <span className="text-xs text-slate-500 font-mono font-bold">
                      {BRAND.city} Center
                    </span>
                  </div>

                  {/* Headline */}
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                    {dept.heroHeadline}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {dept.heroSubtitle}
                  </p>

                  {/* Doctor Profile Card inside Hero */}
                  <div className="rounded-2xl border border-white bg-white/90 backdrop-blur-md p-5 shadow-sm space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base sm:text-lg font-black text-slate-900">
                            {dept.doctorName}
                          </h3>
                          <BadgeCheck className="h-4 w-4 text-blue-600 shrink-0" />
                        </div>
                        <p className="text-xs font-bold text-emerald-800 mt-0.5">
                          {dept.doctorTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {dept.qualifications} &bull; <strong className="text-slate-800">{dept.experience}</strong>
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">OPD Fee</span>
                        <span className="text-lg font-black text-slate-900 font-mono">₹{dept.consultationFee}</span>
                      </div>
                    </div>

                    {/* Highlights Checkmarks */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      {dept.highlights.map((point, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-1.5 text-xs text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-tight font-medium">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Consultation Timings & CTA Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <Link
                      href={`/book-appointment?dept=${dept.deptKey}`}
                      className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer ${dept.accentButton}`}
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Book OPD Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white/80 border border-slate-200 px-3.5 py-3 rounded-xl">
                      <Clock className="h-4 w-4 text-emerald-700 shrink-0" />
                      <div>
                        <span className="block font-bold text-slate-900">{dept.availableDays}</span>
                        <span className="text-[11px] text-slate-500">{dept.availableTiming}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual Cutout Hero Showcase with Reference Image Style (5 cols on desktop) */}
                <div className={`relative ${isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-1'}`}>
                  <div className="relative mx-auto max-w-sm sm:max-w-md">
                    {/* The Reference Style: Curved vibrant backdrop shape with cutout doctor */}
                    <div className={`relative rounded-[3rem] p-4 pt-10 sm:p-6 sm:pt-12 shadow-2xl overflow-hidden ${dept.accentBg}`}>
                      {/* Decorative Background Geometric Shapes matching Reference */}
                      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/20 blur-xl pointer-events-none" />
                      <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-black/10 pointer-events-none" />
                      
                      {/* Department-Specific Architectural Geometry (Cross for General Medicine matching reference) */}
                      {dept.deptKey === 'medicine' && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                          <div className="relative w-48 h-48">
                            <div className="absolute inset-x-12 inset-y-0 bg-white rounded-3xl" />
                            <div className="absolute inset-y-12 inset-x-0 bg-white rounded-3xl" />
                          </div>
                        </div>
                      )}

                      {/* Faint oversized medical icon watermark in background */}
                      <div className="absolute right-4 top-8 text-white/10 pointer-events-none">
                        <Icon className="w-44 h-44" />
                      </div>

                      {/* Transparent Cutout PNG Doctor Image that cleanly pops out */}
                      <div className="relative z-10 flex items-center justify-center min-h-[300px] sm:min-h-[360px]">
                        <img
                          src={dept.imageSrc}
                          alt={`${dept.doctorName} at ${BRAND.name}`}
                          className="w-full max-h-[360px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Floating Specialty Pill on Card Bottom */}
                      <div className="relative z-20 mt-3 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-white/60 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`h-8 w-8 rounded-xl flex items-center justify-center text-white font-bold shadow-xs ${dept.accentBg}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="block text-xs font-black text-slate-900">{dept.doctorName}</span>
                            <span className="text-[10px] text-slate-500 font-bold">{dept.deptTitle.split(' (')[0]}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-black text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          OPD Active
                        </span>
                      </div>
                    </div>

                    {/* Floating Reference Badge: Specialty Crest on Top Left (Matching Dental & Gynecology References) */}
                    <div className="absolute -top-3 -left-2 sm:-left-3 z-30 bg-white/95 backdrop-blur-md rounded-2xl p-2 px-3 shadow-xl border border-slate-200 flex items-center gap-2">
                      <div className={`h-7 w-7 rounded-xl flex items-center justify-center text-white shadow-xs ${dept.accentBg}`}>
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <span className="block text-xs font-black text-slate-900 leading-tight">{dept.floatingBadge.title}</span>
                        <span className="text-[10px] font-medium text-slate-500">{dept.floatingBadge.subtitle}</span>
                      </div>
                    </div>

                    {/* Floating Trust Accent Badge on Top Right */}
                    <div className="absolute -top-3 -right-2 sm:-right-3 z-30 bg-white rounded-2xl p-2 px-3 shadow-xl border border-slate-200 flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-amber-500" />
                      <div>
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">NABH ACCREDITED</span>
                        <span className="text-xs font-black text-slate-900">Hospital Faculty</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3. EMERGENCY 24X7 BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#105B3E] via-[#167D55] to-[#0A3D29] text-white p-8 sm:p-10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-emerald-100">
              <MapPin className="h-3.5 w-3.5 text-emerald-300" />
              Gannavaram &bull; NH-16 (Near Vijayawada Airport)
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Need Urgent Emergency Medical Assistance?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
              24-hour trauma resuscitation, acute cardiac care, stroke protocols, and ambulance fleet dispatch.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={`tel:${BRAND.phone}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-emerald-950 hover:bg-emerald-50 px-6 py-3.5 text-xs sm:text-sm font-black transition-all shadow-md font-mono"
            >
              <Phone className="h-4 w-4 text-red-600" />
              <span>{BRAND.phone}</span>
            </a>

            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 px-5 py-3.5 text-xs sm:text-sm font-black transition-all shadow-md"
            >
              <span>Instant Appointment</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
