'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  HeartPulse,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Eye,
  EyeOff,
  Stethoscope,
  Phone,
  Home,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { patientLogin } from '@/lib/patient-auth';
import { BRAND } from '@/lib/constants';

export default function PatientLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('CS-2026-001041');
  const [password, setPassword] = useState('Patient@123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = patientLogin(identifier, password);
    if (!res.success) {
      setError(res.error || 'Authentication failed. Please check your UHID or Password.');
      setLoading(false);
    } else {
      router.push('/patient');
    }
  };

  const handleSelectDemoPatient = (uhid: string) => {
    setIdentifier(uhid);
    setPassword('Patient@123');
    setError('');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#E8F3ED] via-[#F4F9F6] to-white p-4 sm:p-6 lg:p-8">
      {/* Top Header */}
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between pb-4">
        <Link href="/" className="inline-flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 border border-emerald-200 shadow-2xs group-hover:border-emerald-600 transition-colors overflow-hidden">
            <img
              src={BRAND.logoPath}
              alt="VARA MULTI SPECIALITY HOSPITAL"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <span className="font-extrabold text-sm sm:text-base text-[#0D3825] block leading-tight">
              {BRAND.name}
            </span>
            <span className="text-[10px] text-slate-500 font-medium">
              {BRAND.city} Center &bull; Patient Care Portal
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3 text-xs">
          <Link
            href="/"
            className="text-slate-600 hover:text-emerald-800 font-semibold hidden sm:flex items-center gap-1"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/30 bg-white hover:bg-emerald-50 px-3 py-1.5 font-bold text-emerald-900 transition-colors shadow-2xs"
          >
            <Stethoscope className="h-3.5 w-3.5 text-emerald-700" />
            <span>Doctor / Staff Login</span>
          </Link>
        </div>
      </div>

      {/* Main Login Card */}
      <div className="w-full max-w-md mx-auto my-auto space-y-6">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xl space-y-5 relative overflow-hidden">
          {/* Subtle top decorative accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-700" />

          {/* Heading */}
          <div className="text-center space-y-1.5 pt-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-900 px-3 py-0.5 text-[11px] font-bold">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
              <span>Verified Health Records Access</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Patient Portal Sign In
            </h1>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Check your doctor follow-up schedule, upcoming OPD tokens, diagnostic reports &amp; billing.
            </p>
          </div>

          {/* Quick Demo Selector Chips */}
          <div className="space-y-1.5">
            <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
              Quick-Select Demo Patient Profile:
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleSelectDemoPatient('CS-2026-001041')}
                className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                  identifier === 'CS-2026-001041'
                    ? 'border-emerald-600 bg-emerald-50/70 text-emerald-950 font-bold ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="block text-[11px] font-bold truncate">Anita Sharma</span>
                <span className="font-mono text-[10px] text-emerald-800">CS-2026-001041</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectDemoPatient('CS-2026-001042')}
                className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                  identifier === 'CS-2026-001042'
                    ? 'border-emerald-600 bg-emerald-50/70 text-emerald-950 font-bold ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="block text-[11px] font-bold truncate">Vikram Patel</span>
                <span className="font-mono text-[10px] text-emerald-800">CS-2026-001042</span>
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 p-3 border border-red-200 text-xs text-red-700 flex items-start gap-2.5 animate-in fade-in">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1.5 uppercase text-[11px] tracking-wider">
                Hospital UHID or Registered Mobile Number
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. CS-2026-001041"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-2.5 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none font-mono text-xs font-semibold bg-white"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-bold text-slate-700 uppercase text-[11px] tracking-wider">
                  Password
                </label>
                <Link
                  href="/patient/forgot-password"
                  className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-900 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-10 py-2.5 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none font-mono text-xs bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] hover:from-[#0D4C33] hover:to-[#126846] py-3 text-xs font-bold text-white transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {loading ? 'Verifying Medical Record...' : 'Sign In to Patient Portal'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Demo Universal Notice */}
          <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-3 text-[11px] text-amber-950 flex items-start gap-2">
            <Sparkles className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-900">Standard Demo Password: <code className="font-mono bg-white px-1 py-0.5 rounded border border-amber-300">12345678</code> or <code className="font-mono bg-white px-1 py-0.5 rounded border border-amber-300">Patient@123</code></p>
              <p className="text-[10px] text-amber-800 mt-0.5">Instant sign-in for patient test accounts.</p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 text-center text-xs text-slate-600">
            First time at Vara Multi Speciality Hospital?{' '}
            <Link href="/patient/register" className="font-bold text-emerald-800 hover:underline">
              Register Patient Profile
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-5xl mx-auto w-full text-center text-xs text-slate-500 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-200/60">
        <p>© {new Date().getFullYear()} {BRAND.name}, Gannavaram. Patient Portal.</p>
        <div className="flex items-center gap-3">
          <a href={`tel:${BRAND.phone}`} className="font-bold text-emerald-800">
            Emergency Casualty: {BRAND.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
