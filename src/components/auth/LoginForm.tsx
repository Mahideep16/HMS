'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  User as UserIcon,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Info,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  Pill,
  ArrowRight,
  KeyRound,
  CheckCircle2,
  ChevronDown,
  Users,
  Receipt,
  BedDouble,
} from 'lucide-react';
import {
  demoLogin,
  getRememberedEmail,
  setRememberMePreference,
} from '@/lib/auth';

interface FormErrors {
  identifier?: string;
  password?: string;
}

export function LoginForm() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'admin' | 'doctor' | 'nurse' | 'reception' | 'accountant' | 'wardboy' | 'pharmacy'>('admin');
  const [selectedDoctorEmail, setSelectedDoctorEmail] = useState('dr.suresh@varahospital.demo');

  const [identifier, setIdentifier] = useState('admin@varahospital.demo');
  const [password, setPassword] = useState('12345678');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  useEffect(() => {
    const remembered = getRememberedEmail();
    if (remembered) {
      setIdentifier(remembered);
      setRememberMe(true);
    }
  }, []);

  const DOCTORS = [
    { name: 'Dr. Suresh Mehta', dept: 'Cardiology (CCU)', email: 'dr.suresh@varahospital.demo' },
    { name: 'Dr. Swathi Reddy', dept: 'Gynecology (Maternity)', email: 'dr.swathi@varahospital.demo' },
    { name: 'Dr. Ananya Gupta', dept: 'Orthopedics (Robotic Spine)', email: 'dr.ananya@varahospital.demo' },
    { name: 'Dr. Priya Joshi', dept: 'General Medicine (Diab.)', email: 'dr.priya@varahospital.demo' },
  ];

  function handleTabChange(tab: 'admin' | 'doctor' | 'nurse' | 'reception' | 'accountant' | 'wardboy' | 'pharmacy') {
    setActiveTab(tab);
    setPassword('12345678');
    setFieldErrors({});
    setServerError('');

    if (tab === 'admin') {
      setIdentifier('admin@varahospital.demo');
    } else if (tab === 'doctor') {
      setIdentifier(selectedDoctorEmail);
    } else if (tab === 'nurse') {
      setIdentifier('nurse@varahospital.demo');
    } else if (tab === 'reception') {
      setIdentifier('reception@varahospital.demo');
    } else if (tab === 'accountant') {
      setIdentifier('accountant@varahospital.demo');
    } else if (tab === 'wardboy') {
      setIdentifier('wardboy@varahospital.demo');
    } else if (tab === 'pharmacy') {
      setIdentifier('pharmacy@varahospital.demo');
    }
  }

  function handleDoctorSelect(email: string) {
    setSelectedDoctorEmail(email);
    setIdentifier(email);
    setPassword('12345678');
    setFieldErrors({});
    setServerError('');
  }

  function validate(): boolean {
    const errors: FormErrors = {};

    if (!identifier.trim()) {
      errors.identifier = 'User ID or email address is required';
    }

    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    setIsLoading(true);

    try {
      const result = await demoLogin(identifier, password);

      if (result.success && result.user) {
        setRememberMePreference(rememberMe, identifier);

        // Map each role directly to their dedicated operational portal
        let destination = '/dashboard';
        const userRole = result.user.role;

        if (userRole === 'Doctor') {
          destination = '/dashboard/doctor';
        } else if (userRole === 'Nurse') {
          destination = '/dashboard/nursing';
        } else if (userRole === 'Receptionist') {
          destination = '/dashboard/patients/register';
        } else if (userRole === 'Accountant' || userRole === 'Billing Desk') {
          destination = '/dashboard/billing';
        } else if (userRole === 'Pharmacist') {
          destination = '/dashboard/pharmacy';
        } else if (userRole === 'Ward Boy') {
          destination = '/dashboard/ipd-beds';
        }

        // Hard browser redirect to guarantee fresh state hydration across all tabs & ports
        if (typeof window !== 'undefined') {
          window.location.href = destination;
        } else {
          router.push(destination);
        }
      } else {
        setServerError(result.error || 'Invalid credentials. Please verify your hospital login ID.');
        setIsLoading(false);
      }
    } catch {
      setServerError('An unexpected authentication error occurred. Please try again.');
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full space-y-5 text-left">
      {/* 1. Elite Segmented Role Switcher (Apple/Stripe High-Design Standard) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-700">Quick Access Role</span>
          <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
            Pass: 12345678
          </span>
        </div>

        {/* Segmented Tab Grid (2 Elegant Rows for Complete Hospital Roles) */}
        <div className="space-y-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200 text-xs font-semibold">
          {/* Row 1: Executive & Clinical Leadership */}
          <div className="grid grid-cols-3 gap-1">
            <button
              type="button"
              onClick={() => handleTabChange('admin')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
              <span>Admin</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('doctor')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'doctor'
                  ? 'bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5 text-blue-700 shrink-0" />
              <span>Doctor</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('nurse')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'nurse'
                  ? 'bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <HeartPulse className="h-3.5 w-3.5 text-rose-600 shrink-0" />
              <span>Nurse</span>
            </button>
          </div>

          {/* Row 2: Front Desk, Finance & Logistics */}
          <div className="grid grid-cols-4 gap-1 pt-1 border-t border-slate-200/60">
            <button
              type="button"
              onClick={() => handleTabChange('reception')}
              className={`flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-xl transition-all cursor-pointer text-[11px] ${
                activeTab === 'reception'
                  ? 'bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="h-3 w-3 text-indigo-600 shrink-0" />
              <span className="truncate">Reception</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('accountant')}
              className={`flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-xl transition-all cursor-pointer text-[11px] ${
                activeTab === 'accountant'
                  ? 'bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Receipt className="h-3 w-3 text-emerald-700 shrink-0" />
              <span className="truncate">Accounts</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('wardboy')}
              className={`flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-xl transition-all cursor-pointer text-[11px] ${
                activeTab === 'wardboy'
                  ? 'bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BedDouble className="h-3 w-3 text-cyan-600 shrink-0" />
              <span className="truncate">Ward Boy</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('pharmacy')}
              className={`flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-xl transition-all cursor-pointer text-[11px] ${
                activeTab === 'pharmacy'
                  ? 'bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Pill className="h-3 w-3 text-amber-700 shrink-0" />
              <span className="truncate">Pharma</span>
            </button>
          </div>
        </div>

        {/* Doctor Specialty Sub-Selector Dropdown (Active when 'doctor' tab is on) */}
        {activeTab === 'doctor' && (
          <div className="pt-1.5 animate-in fade-in slide-in-from-top-1">
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Select Specialist Cabin:
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {DOCTORS.map((doc) => {
                const isSelected = selectedDoctorEmail === doc.email;
                return (
                  <button
                    key={doc.email}
                    type="button"
                    onClick={() => handleDoctorSelect(doc.email)}
                    className={`p-2 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 text-blue-950 font-bold ring-1 ring-blue-500/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="block truncate font-bold text-[11px] leading-tight">{doc.name}</span>
                    <span className="block truncate text-[10px] text-slate-500 font-medium">{doc.dept}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. Error Message */}
      {serverError && (
        <div
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 animate-in fade-in"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{serverError}</span>
        </div>
      )}

      {/* 3. Credentials Input Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* User ID / Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="identifier"
            className="block text-xs font-bold text-slate-700"
          >
            User ID or Hospital Email
          </label>
          <div className="relative group">
            <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-700 transition-colors">
              <UserIcon className="h-4 w-4" />
            </div>
            <input
              id="identifier"
              name="identifier"
              type="text"
              placeholder="e.g. admin@varahospital.demo"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (fieldErrors.identifier) {
                  setFieldErrors((prev) => ({ ...prev, identifier: undefined }));
                }
              }}
              className={`w-full rounded-xl border bg-slate-50/60 focus:bg-white py-3 pl-10 pr-4 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-600 focus:ring-3 focus:ring-emerald-500/15 transition-all ${
                fieldErrors.identifier
                  ? 'border-red-400'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
              autoComplete="username"
              required
            />
          </div>
          {fieldErrors.identifier && (
            <p className="text-[11px] text-red-600 font-medium" role="alert">
              {fieldErrors.identifier}
            </p>
          )}
        </div>

        {/* Security Password */}
        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-xs font-bold text-slate-700"
          >
            Password
          </label>
          <div className="relative group">
            <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-700 transition-colors">
              <Lock className="h-4 w-4" />
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter security password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              className={`w-full rounded-xl border bg-slate-50/60 focus:bg-white py-3 pl-10 pr-10 text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-600 focus:ring-3 focus:ring-emerald-500/15 transition-all ${
                fieldErrors.password
                  ? 'border-red-400'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-emerald-800 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {fieldErrors.password && (
            <p className="text-[11px] text-red-600 font-medium" role="alert">
              {fieldErrors.password}
            </p>
          )}
        </div>

        {/* Remember me and Demo Hint */}
        <div className="flex items-center justify-between pt-0.5 text-xs text-slate-600">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-500/30"
            />
            <span className="text-[11px] font-medium text-slate-600">Remember credentials</span>
          </label>

          <span className="text-[11px] text-emerald-800 font-medium">
            Demo pass: <strong className="font-mono font-bold">12345678</strong>
          </span>
        </div>

        {/* Primary Action Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-[#0D3825] to-[#125838] hover:from-[#092619] hover:to-[#0D442B] text-white py-3.5 px-4 text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer disabled:opacity-70 mt-2 flex items-center justify-center gap-2"
        >
          <span>{isLoading ? 'Authenticating Credentials...' : 'Sign In to Hospital Portal'}</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </div>
  );
}
