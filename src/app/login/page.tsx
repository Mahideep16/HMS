import { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  Award,
  Phone,
  UserCheck,
  Stethoscope,
  Building2,
  HeartPulse,
} from 'lucide-react';
import { LoginForm } from '@/components/auth/LoginForm';
import { BRAND } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Hospital Portal Sign In | Vara Multi Speciality Hospital',
  description:
    'Secure unified clinical and administrative authentication gateway for Vara Multi Speciality Hospital, Gannavaram.',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAF9] text-slate-800">
      {/* 1. Global Top Bar */}
      <header className="w-full px-4 sm:px-8 py-3.5 flex items-center justify-between border-b border-slate-200/80 bg-white/90 backdrop-blur-md sticky top-0 z-30">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-emerald-800 transition-colors group"
        >
          <div className="h-7 w-7 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200 group-hover:bg-emerald-50 group-hover:border-emerald-200 transition-colors">
            <ArrowLeft className="h-3.5 w-3.5 text-slate-600 group-hover:text-emerald-700" />
          </div>
          <span>Return to Hospital Website</span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] text-emerald-800 font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
            </span>
            <span>{BRAND.city} Hospital Gateway</span>
          </div>

          <Link
            href="/patient/login"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#E5A93C] hover:bg-[#d6992d] text-[#14261B] px-3.5 py-1.5 text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <UserCheck className="h-3.5 w-3.5 text-[#14261B]" />
            <span>Patient Portal</span>
          </Link>
        </div>
      </header>

      {/* 2. Main Executive Split-Screen Layout (World-Class International Clinical Standard) */}
      <main className="flex-1 flex flex-col lg:flex-row items-stretch max-w-[1440px] mx-auto w-full">
        {/* Left Editorial Visual Section (Desktop) */}
        <div className="hidden lg:flex lg:w-7/12 relative overflow-hidden bg-slate-900 justify-between flex-col p-12 xl:p-16">
          {/* High-Resolution Medical Photography with Architectural Daylight Grading */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/hero-doctor-patient.jpg"
              alt="Vara Multi Speciality Hospital Clinical Excellence"
              className="w-full h-full object-cover object-center scale-105 filter brightness-95 contrast-105"
            />
            {/* Cinematic Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#062016]/95 via-[#062016]/60 to-[#062016]/30" />
          </div>

          {/* Top Overlay Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-white border border-white/20 shadow-xs">
              <Building2 className="h-3.5 w-3.5 text-emerald-300" />
              <span>Gannavaram NH-16 Corridor &bull; 150 Inpatient Beds</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 backdrop-blur-md px-3 py-1 text-xs font-bold text-amber-200 border border-amber-400/30">
              <Award className="h-3.5 w-3.5 text-amber-400" />
              <span>NABH Standards</span>
            </div>
          </div>

          {/* Center Subtle Motto Watermark */}
          <div className="relative z-10 my-auto py-12 max-w-lg space-y-4">
            <span className="text-emerald-300 font-serif italic text-lg tracking-wide block">
              &ldquo;{BRAND.tagline}&rdquo;
            </span>
            <h2 className="text-3xl xl:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Compassionate Clinical Science &bull; Trusted Community Healthcare.
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed font-medium">
              Unified operational portal linking outpatient appointments, intensive CCU/ICU bed monitoring, digital pathology, pharmacy dispensary, and patient electronic health records.
            </p>
          </div>

          {/* Bottom Floating Stats Bar */}
          <div className="relative z-10 grid grid-cols-3 gap-4 pt-6 border-t border-white/15 text-white">
            <div>
              <span className="block text-2xl font-black font-mono text-emerald-300">150+</span>
              <span className="text-[11px] text-white/70 font-semibold uppercase tracking-wider">Sanctioned Beds</span>
            </div>
            <div>
              <span className="block text-2xl font-black font-mono text-emerald-300">16 Beds</span>
              <span className="text-[11px] text-white/70 font-semibold uppercase tracking-wider">Critical Care ICU</span>
            </div>
            <div>
              <span className="block text-2xl font-black font-mono text-emerald-300">24/7</span>
              <span className="text-[11px] text-white/70 font-semibold uppercase tracking-wider">Emergency Triage</span>
            </div>
          </div>
        </div>

        {/* Right Authentication Panel (Crisp, High-Art Minimalist White Aesthetic) */}
        <div className="w-full lg:w-5/12 flex items-center justify-center p-6 sm:p-10 lg:p-12 xl:p-16 bg-white">
          <div className="w-full max-w-[420px] space-y-7">
            {/* Header: Prominent Hospital Logo & Dignified Title */}
            <div className="flex flex-col items-center text-center space-y-3">
              <Link href="/" className="group inline-block">
                <div className="h-20 w-20 sm:h-22 sm:w-22 rounded-2xl bg-white p-2 border-2 border-emerald-100 shadow-md group-hover:border-emerald-600 transition-all flex items-center justify-center overflow-hidden">
                  <img
                    src={BRAND.logoPath}
                    alt="Vara Multi Speciality Hospital Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
              </Link>

              <div>
                <h1 className="text-2xl font-black text-[#0D3825] tracking-tight">
                  {BRAND.name}
                </h1>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Clinical &bull; Nursing &bull; Administrative Portal
                </p>
              </div>
            </div>

            {/* Login Form Component with Apple-Style Precision */}
            <LoginForm />

            {/* Trust Footer */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1 text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                <span>256-Bit SSL Encrypted</span>
              </span>
              <a
                href={`tel:${BRAND.phone}`}
                className="font-mono font-bold text-emerald-800 hover:underline"
              >
                Helpline: {BRAND.phone}
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* 3. Global Footer */}
      <footer className="w-full py-3 px-4 text-center text-[11px] text-slate-400 border-t border-slate-200/60 bg-white/60">
        &copy; {new Date().getFullYear()} {BRAND.name}, Gannavaram, Krishna District. All rights reserved.
      </footer>
    </div>
  );
}
