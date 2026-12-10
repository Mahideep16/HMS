'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HeartPulse,
  Phone,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
  Calendar,
  UserCheck,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  ChevronDown,
  Stethoscope,
  Activity,
  Award,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

export function WebsiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Doctors', href: '/doctors' },
    { name: 'Specialities', href: '/departments' },
    { name: 'Facilities', href: '/facilities' },
    { name: 'Insurance', href: '/insurance' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all bg-white shadow-xs">
      {/* ========================================================================= */}
      {/* 1. TOP UTILITY & EMERGENCY BANNER (PRECISE ALIGNMENT & CONTRAST)          */}
      {/* ========================================================================= */}
      <div className="bg-[#08261A] text-white text-xs border-b border-[#144630]">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: Emergency & Center Details */}
          <div className="flex items-center flex-wrap gap-3 sm:gap-4 lg:gap-6 text-[11px] sm:text-xs">
            <a
              href={`tel:${BRAND.phone}`}
              className="flex items-center gap-1.5 sm:gap-2 font-bold hover:text-emerald-300 transition-colors group"
            >
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-red-500" />
              </span>
              <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="text-emerald-100 font-medium hidden sm:inline">24x7 Emergency:</span>
              <span className="font-mono font-black text-white underline decoration-emerald-400/80 underline-offset-2">
                {BRAND.displayPhone}
              </span>
            </a>

            <span className="hidden sm:inline text-emerald-600">|</span>

            <span className="hidden md:flex items-center gap-1.5 text-emerald-200/90 font-medium text-[11px]">
              <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>Davajigudem, Vidya Nagar Main Road, Gannavaram</span>
            </span>

            <span className="hidden lg:inline text-emerald-600">|</span>

            <span className="hidden lg:flex items-center gap-1.5 text-emerald-200/90 font-medium text-[11px]">
              <Award className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span>24-Hour Multi-Specialty &amp; Laparoscopic Center</span>
            </span>
          </div>

          {/* Right: Quick Access Portals */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/login"
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-2 sm:px-2.5 py-1 text-[11px] font-semibold text-emerald-100 transition-all border border-emerald-500/30 hover:text-white"
            >
              <Stethoscope className="h-3 w-3 text-emerald-300 shrink-0" />
              <span className="hidden sm:inline">Doctor &amp; Staff Login</span>
              <span className="sm:hidden">Staff</span>
            </Link>

            <Link
              href="/patient/login"
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-lg bg-[#E5A93C] hover:bg-[#d6992d] px-2 sm:px-2.5 py-1 text-[11px] font-bold text-[#14261B] transition-all shadow-2xs cursor-pointer"
            >
              <UserCheck className="h-3 w-3 text-[#14261B] shrink-0" />
              <span>Patient Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN PRIMARY HEADER (PRECISION 15-YR SENIOR DESIGNER ALIGNMENT)       */}
      {/* ========================================================================= */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex h-18 sm:h-20 items-center justify-between gap-2 sm:gap-4">
            {/* Logo & Brand Identity */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-white p-1 border-2 border-emerald-200 shadow-xs group-hover:border-emerald-600 transition-all overflow-hidden shrink-0">
                <img
                  src={BRAND.logoPath}
                  alt="VARA MULTI SPECIALITY HOSPITAL Logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm sm:text-base lg:text-lg tracking-tight text-[#0D3825] group-hover:text-emerald-700 transition-colors leading-tight">
                    {BRAND.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] sm:text-[11px] font-serif italic text-emerald-800">
                    &ldquo;{BRAND.tagline}&rdquo;
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-300 hidden md:inline" />
                  <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium hidden md:inline">
                    Gannavaram, Krishna Dt.
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Links (Fluid Spacing, No Overflow) */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 text-xs xl:text-sm font-semibold text-slate-700">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`whitespace-nowrap px-2 xl:px-2.5 py-1.5 rounded-lg transition-all ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-900 font-bold'
                        : 'hover:bg-slate-50 hover:text-emerald-800 text-slate-700'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Action CTA: Sleek, Uncompromising 'Book Appointment' Button */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] hover:from-[#0D4C33] hover:to-[#126846] px-2.5 sm:px-4.5 py-1.5 sm:py-2.5 text-xs sm:text-sm font-bold text-white transition-all shadow-sm hover:shadow-md cursor-pointer whitespace-nowrap shrink-0"
              >
                <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span className="hidden sm:inline">Book Appointment</span>
                <span className="sm:hidden">Book</span>
              </Link>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. MOBILE NAVIGATION DRAWER (CLEAN TOUCH-FRIENDLY HIERARCHY)             */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-5 pt-4 pb-6 space-y-4 animate-in fade-in slide-in-from-top-2 shadow-lg">
          {/* Quick Helpline Box */}
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs flex items-center justify-between">
            <div>
              <span className="font-bold text-emerald-950 block">24/7 Hospital Helpline:</span>
              <a href={`tel:${BRAND.phone}`} className="font-mono font-black text-sm text-emerald-800">
                {BRAND.phone}
              </a>
            </div>
            <a
              href={`tel:${BRAND.phone}`}
              className="rounded-xl bg-emerald-700 text-white px-3.5 py-1.5 font-bold shadow-xs"
            >
              Call Now
            </a>
          </div>

          {/* Navigation Links Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-800">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl hover:bg-emerald-50 transition-colors border border-transparent hover:border-emerald-100"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <Link
              href="/patient/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#E5A93C] text-[#14261B] py-2.5 font-bold text-xs shadow-xs"
            >
              <UserCheck className="h-4 w-4" />
              Patient Portal Sign In
            </Link>

            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 py-2.5 font-bold text-xs hover:bg-slate-100"
            >
              <Stethoscope className="h-4 w-4 text-emerald-700" />
              Doctor &amp; Staff Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function WebsiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300 text-xs">
      {/* Footer Top Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Col 1 & 2: Hospital Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-white p-1 border border-white/20 overflow-hidden shrink-0">
                <img
                  src={BRAND.logoPath}
                  alt="Vara Multi Speciality Hospital"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white tracking-tight">
                  {BRAND.name}
                </h3>
                <p className="text-[11px] text-emerald-400 italic font-serif">
                  &ldquo;{BRAND.tagline}&rdquo;
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              24-Hour Multi-Specialty &amp; Laparoscopic Center in Davajigudem, Gannavaram, bringing minimally invasive surgery, neurology consultations, and 24/7 emergency response.
            </p>

            <div className="space-y-1.5 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{BRAND.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <a href={`tel:${BRAND.phone}`} className="hover:text-white font-mono font-bold">
                  {BRAND.phone} (Reception &amp; 24/7 Emergency)
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                  {BRAND.email}
                </a>
              </p>
            </div>
          </div>

          {/* Col 3: Clinical Specialities */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">
              Clinical Specialities
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/#services" className="hover:text-white transition-colors">24/7 Emergency &amp; Critical Care</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Advanced Laparoscopic &amp; Surgery</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">ENT (Ear, Nose &amp; Throat) Care</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Orthopedics &amp; Fracture Surgeries</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Visiting Neurology Clinic</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">OPD, Diagnostics &amp; 24/7 Pharmacy</Link></li>
            </ul>
          </div>

          {/* Col 4: Quick Portals */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">
              Patient &amp; Staff Access
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white font-semibold text-emerald-300 transition-colors">WhatsApp Appointment Desk</a></li>
              <li><Link href="/book-appointment" className="hover:text-white transition-colors">Book Doctor Appointment</Link></li>
              <li><Link href="/patient-info" className="hover:text-white transition-colors">Patient &amp; Visitor Guide</Link></li>
              <li><Link href="/patient/login" className="hover:text-white transition-colors">Patient Portal Sign In</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Doctor &amp; Staff EMR</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Hospital Management (HMS)</Link></li>
            </ul>
          </div>

          {/* Col 5: Accreditation & Hours */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">
              Hospital Operations
            </h4>
            <div className="space-y-2 text-slate-400">
              <p><strong className="text-white">Emergency &amp; Trauma:</strong><br />Open 24 Hours (Mon–Sun)</p>
              <p><strong className="text-white">Morning Regular OP:</strong><br />10:00 AM – 01:30 PM</p>
              <p><strong className="text-white">Evening Regular OP:</strong><br />05:30 PM – 08:30 PM</p>
              <p><strong className="text-white">Dr. Naveen Thota (Neurology):</strong><br /><span className="text-amber-400">Visiting Clinic (Prior Slot)</span></p>
              <p><strong className="text-white">Diagnostics &amp; Pharmacy:</strong><br />24/7 Support Available</p>
            </div>
            <div className="pt-2">
              <span className="inline-block rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-300 px-2.5 py-1 text-[11px] font-bold">
                24/7 Emergency &amp; Trauma Care
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-800 bg-slate-950 py-4 text-center text-[11px] text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} {BRAND.name}. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms of Care</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
