'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { HeartPulse, CheckCircle2, AlertCircle } from 'lucide-react';
import { registerPatientAccount } from '@/lib/patient-auth';

export default function PatientRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    dob: '1990-01-01',
    gender: 'Male' as any,
    bloodGroup: 'B+' as any,
    phone: '',
    email: '',
    address: '',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500034',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: 'Family',
  });
  const [password, setPassword] = useState('Patient@123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const res = registerPatientAccount(form, password);
    if (!res.success) {
      setError(res.error || 'Registration failed');
    } else {
      router.push('/patient');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center space-y-2 mb-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-brand-primary" />
          <span className="font-extrabold text-2xl text-brand-text">CareSphere</span>
        </Link>
        <h1 className="text-2xl font-bold text-brand-text">New Patient Registration</h1>
        <p className="text-xs text-brand-text-secondary">
          Register to receive a unique hospital UHID and access your clinical consultations online.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-md">
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 text-xs">
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-brand-text border-b border-brand-border pb-2">
              1. Personal Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">First Name</label>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">Last Name</label>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Date of Birth</label>
                <input
                  type="date"
                  required
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">Gender</label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value as any })}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 focus:border-brand-primary focus:outline-hidden"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">Blood Group</label>
                <select
                  value={form.bloodGroup}
                  onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as any })}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
                >
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-sm text-brand-text border-b border-brand-border pb-2">
              2. Contact & Security Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Mobile Phone (Primary)</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-brand-text mb-1">Residential Address</label>
              <input
                type="text"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block font-semibold text-brand-text mb-1">Portal Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-brand-primary py-3.5 text-xs font-bold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
          >
            Create Patient Account & Generate UHID
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-brand-border text-center text-xs text-brand-text-secondary">
          Already registered?{' '}
          <Link href="/patient/login" className="font-semibold text-brand-primary hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}
