'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HeartPulse, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';
import { requestPasswordReset } from '@/lib/patient-auth';

export default function PatientForgotPasswordPage() {
  const [identifier, setIdentifier] = useState('');
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    const res = requestPasswordReset(identifier);
    setStatus(res);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <HeartPulse className="h-8 w-8 text-brand-primary" />
            <span className="font-extrabold text-2xl text-brand-text">CareSphere</span>
          </Link>
          <h1 className="text-xl font-bold text-brand-text">Reset Patient Portal Password</h1>
          <p className="text-xs text-brand-text-secondary">
            Enter your UHID or registered email address to receive secure OTP verification.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-md space-y-4">
          {status && (
            <div
              className={`rounded-lg p-3 border text-xs flex items-start gap-2 ${
                status.success ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              {status.success ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-brand-text mb-1">UHID or Email</label>
              <input
                type="text"
                required
                placeholder="e.g. CS-2026-001041"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-brand-primary py-2.5 text-xs font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
            >
              Send OTP Code
            </button>
          </form>

          <div className="pt-2 border-t border-brand-border text-center">
            <Link
              href="/patient/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Return to Patient Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
