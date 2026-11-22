'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  HeartPulse,
  User,
  Calendar,
  FileText,
  Receipt,
  BedDouble,
  Bell,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
  Clock,
  Phone,
  Home,
  CheckCircle2,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { getPatientSession, clearPatientSession, type PatientSession } from '@/lib/patient-auth';
import { BRAND } from '@/lib/constants';

export default function PatientPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState<PatientSession | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Pages that don't need auth session
  const isAuthPage =
    pathname === '/patient/login' ||
    pathname === '/patient/register' ||
    pathname === '/patient/forgot-password';

  useEffect(() => {
    const active = getPatientSession();
    if (!active && !isAuthPage) {
      router.push('/patient/login');
    } else {
      setSession(active);
    }
  }, [pathname, isAuthPage, router]);

  const handleLogout = () => {
    clearPatientSession();
    router.push('/patient/login');
  };

  if (isAuthPage) {
    return <div className="min-h-screen bg-brand-bg text-brand-text">{children}</div>;
  }

  const navLinks = [
    { name: 'My Health Overview', href: '/patient', icon: HeartPulse },
    { name: 'Doctor Follow-Ups', href: '/patient/follow-up', icon: Clock, badge: '5/10 Day Plan' },
    { name: 'Diet & Nutrition Plan', href: '/patient/diet', icon: UtensilsCrossed },
    { name: 'Appointments & Queue', href: '/patient/appointments', icon: Calendar },
    { name: 'Medical Records & Labs', href: '/patient/medical-records', icon: FileText },
    { name: 'Invoices & Billing', href: '/patient/billing', icon: Receipt },
    { name: 'Notifications & Alerts', href: '/patient/notifications', icon: Bell },
    { name: 'Profile & Insurance', href: '/patient/profile', icon: User },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9F7] text-slate-900">
      {/* ========================================================================= */}
      {/* 1. TOP PATIENT PORTAL HEADER (EXPERT 10-15 YR SENIOR UI/UX CRAFTSMANSHIP) */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200/90 shadow-2xs">
        {/* Top Emergency & Public Website Quick Bar */}
        <div className="bg-[#09261A] text-white text-xs px-4 sm:px-6 lg:px-8 py-1.5 border-b border-emerald-950/60">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Patient Health Network Active</span>
              </span>
              <span className="text-emerald-700 hidden sm:inline">&bull;</span>
              <span className="text-emerald-200/80 hidden sm:inline font-mono">
                Helpline: {BRAND.phone}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-emerald-200 hover:text-white transition-colors flex items-center gap-1 font-medium"
              >
                <Home className="h-3 w-3" />
                <span>Public Website</span>
              </Link>
              <span className="text-emerald-700">|</span>
              <Link
                href="/login"
                className="text-emerald-200 hover:text-white transition-colors font-medium"
              >
                Doctor / Staff Login
              </Link>
            </div>
          </div>
        </div>

        {/* Main Hospital & Patient Profile Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-18 sm:h-20 items-center justify-between gap-4">
            {/* Left: Hospital Brand & Portal Title */}
            <div className="flex items-center gap-3.5 shrink-0">
              <Link href="/patient" className="flex items-center gap-3 group">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-white p-1 border-2 border-emerald-200 shadow-2xs group-hover:border-emerald-600 transition-colors overflow-hidden shrink-0">
                  <img
                    src={BRAND.logoPath}
                    alt="Vara Multi Speciality Hospital"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#0D3825]">
                      {BRAND.name}
                    </span>
                    <span className="rounded-md bg-amber-500/15 text-amber-800 border border-amber-300/60 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider hidden sm:inline">
                      PATIENT PORTAL
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {BRAND.city} Center &bull; <span className="font-serif italic text-emerald-800">&ldquo;{BRAND.tagline}&rdquo;</span>
                  </p>
                </div>
              </Link>
            </div>

            {/* Right: Authenticated Patient Badge & Actions */}
            <div className="hidden md:flex items-center gap-3 text-xs">
              {session && (
                <div className="flex items-center gap-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/90 px-3.5 py-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-700 text-white font-bold text-xs shrink-0 shadow-2xs">
                    {session.fullName.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1.5">
                      <p className="font-bold text-slate-900 leading-tight">{session.fullName}</p>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    </div>
                    <p className="font-mono text-[11px] text-emerald-800 font-bold">
                      UHID: {session.uhid}
                    </p>
                  </div>
                </div>
              )}

              <div className="h-8 w-px bg-slate-200" />

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 font-bold text-slate-700 hover:text-red-700 transition-colors shadow-2xs cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5 text-slate-500" />
                Sign Out
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              {session && (
                <span className="rounded-lg bg-emerald-100 text-emerald-900 font-mono text-[10px] font-bold px-2 py-1">
                  {session.uhid}
                </span>
              )}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* ======================================================================= */}
        {/* 2. SECONDARY HORIZONTAL TAB NAVIGATION (SMOOTH ACTIVE PILLS)            */}
        {/* ======================================================================= */}
        <div className="hidden md:block bg-white border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 sm:space-x-3 text-xs font-semibold overflow-x-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 py-3 px-3 border-b-2 transition-all whitespace-nowrap ${
                    isActive
                      ? 'border-[#105B3E] text-[#105B3E] font-bold bg-emerald-50/40'
                      : 'border-transparent text-slate-600 hover:text-[#105B3E] hover:border-slate-300'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-[#105B3E]' : 'text-slate-400'}`} />
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="ml-1 rounded-full bg-amber-500 text-slate-900 px-2 py-0.2 text-[9px] font-extrabold uppercase shadow-2xs">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 text-xs animate-in fade-in slide-in-from-top-2 shadow-lg">
            {session && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900">{session.fullName}</p>
                  <p className="font-mono text-emerald-800 font-bold text-[11px]">UHID: {session.uhid}</p>
                </div>
                <span className="rounded bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5">
                  Verified
                </span>
              </div>
            )}

            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${
                      isActive
                        ? 'bg-emerald-100/70 text-emerald-950 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-emerald-700" />
                      <span>{link.name}</span>
                    </div>
                    {link.badge && (
                      <span className="rounded-full bg-amber-500 text-slate-900 px-2 py-0.2 text-[9px] font-bold">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-600 hover:text-emerald-800 font-semibold"
              >
                ← Back to Home
              </Link>
              <button
                onClick={handleLogout}
                className="text-red-600 font-bold flex items-center gap-1.5 py-1"
              >
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      {/* Patient Portal Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} {BRAND.name} &bull; Patient Care Portal. All records strictly confidential.</p>
          <div className="flex items-center gap-3 text-slate-600">
            <span>NABH Standards Compliant</span>
            <span>&bull;</span>
            <a href={`tel:${BRAND.phone}`} className="font-bold text-emerald-800">
              Helpline: {BRAND.phone}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
