'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Ambulance,
  Calendar,
  Building,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    department: 'General Enquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Page Hero Header */}
      <section className="bg-gradient-to-b from-[#E8F5EC] via-[#F3FAF5] to-white border-b border-brand-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-bold border border-emerald-200">
              <MapPin className="h-3.5 w-3.5 text-emerald-600" />
              {BRAND.city} Center &bull; {BRAND.district}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-text tracking-tight">
              Contact {BRAND.name}
            </h1>
            <p className="text-base text-brand-text-secondary leading-relaxed">
              Located in Davajigudem, Vidya Nagar Main Road, Near St. John&apos;s School, Gannavaram. Bringing minimally invasive laparoscopic precision, visiting neurology, and 24-hour multi-specialty emergency care.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Hospital Directory & Emergency Dispatch (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Urgent Trauma Card */}
            <div className="rounded-2xl border-2 border-red-200 bg-red-50/70 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-white shadow-xs shrink-0 animate-pulse">
                  <Ambulance className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-red-700">
                    24x7 Casualty & Trauma Center
                  </span>
                  <h3 className="text-lg font-bold text-red-950">Emergency Ambulance</h3>
                </div>
              </div>

              <p className="text-xs text-red-900/90 leading-relaxed">
                For cardiac arrest, severe trauma, stroke, respiratory distress, and high-risk maternity emergencies in and around Gannavaram and Vijayawada:
              </p>

              <div className="bg-white rounded-xl border border-red-200 p-4 shadow-2xs">
                <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                  Direct Emergency Telephone:
                </span>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="text-2xl sm:text-3xl font-mono font-black text-red-600 hover:text-red-700 transition-colors block"
                >
                  {BRAND.phone}
                </a>
                <span className="text-[11px] text-emerald-800 font-semibold mt-1 block">
                  ✓ 3 ICU-equipped Advance Life Support (ALS) ambulances stationed
                </span>
              </div>
            </div>

            {/* Hospital Contact Details */}
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-6">
              <h3 className="text-base font-bold text-brand-text border-b border-brand-border pb-3">
                Gannavaram Hospital Information
              </h3>

              <div className="space-y-4 text-xs text-brand-text">
                <div className="flex items-start gap-3.5">
                  <div className="h-9 w-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <strong className="block text-sm text-brand-text font-bold">Physical Address</strong>
                    <p className="text-brand-text-secondary mt-1 leading-relaxed">
                      <strong>Vara Hospital</strong> <br />
                      Davajigudem, Vidya Nagar Main Road, <br />
                      Near St. John&apos;s School, <br />
                      Gannavaram, Andhra Pradesh.
                    </p>
                    <span className="inline-block mt-2 text-[11px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Landmark: Right near St. John&apos;s School, Vidya Nagar Main Road
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-9 w-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <strong className="block text-sm text-brand-text font-bold">Reception &amp; 24/7 Emergency</strong>
                    <a
                      href={`tel:${BRAND.phone}`}
                      className="font-mono text-base font-extrabold text-emerald-800 hover:text-emerald-900 mt-0.5 block"
                    >
                      {BRAND.phone}
                    </a>
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-emerald-700 hover:underline font-semibold mt-0.5 block"
                    >
                      💬 WhatsApp Appointment Desk Available
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-9 w-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <strong className="block text-sm text-brand-text font-bold">Email Communications</strong>
                    <p className="text-brand-text-secondary mt-0.5 font-mono">{BRAND.email}</p>
                    <p className="text-[11px] text-slate-400">Response guaranteed within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-9 w-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <strong className="block text-sm text-brand-text font-bold">Hospital &amp; Consultation Hours</strong>
                    <p className="text-brand-text-secondary mt-0.5 space-y-1 text-xs">
                      <span className="block"><strong>Emergency &amp; Trauma:</strong> Open 24 Hours (Mon–Sun)</span>
                      <span className="block"><strong>Morning Regular OP:</strong> 10:00 AM – 01:30 PM</span>
                      <span className="block"><strong>Evening Regular OP:</strong> 05:30 PM – 08:30 PM</span>
                      <span className="block text-amber-700 font-medium"><strong>Dr. Naveen Thota (Neurology):</strong> Visiting Clinic (Prior Slot)</span>
                      <span className="block"><strong>Diagnostics &amp; Pharmacy:</strong> 24/7 Support Available</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Send Online Enquiry Form (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-brand-border bg-white p-8 sm:p-10 shadow-xs space-y-6">
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Patient Support & Assistance
              </span>
              <h2 className="text-2xl font-extrabold text-brand-text mt-1">
                Send an Online Message to Hospital Administration
              </h2>
              <p className="text-xs text-brand-text-secondary mt-1.5 leading-relaxed">
                Whether you need information about doctor schedules, surgery quotes, insurance empanelment, or diagnostic reports, our team in Gannavaram is here to help.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl bg-emerald-50 p-8 text-center space-y-3 border border-emerald-200 animate-in fade-in">
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-lg text-emerald-950">Thank You! Your Message is Received.</h3>
                <p className="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
                  Our Patient Relations Executive at {BRAND.name}, Gannavaram will call you shortly on{' '}
                  <strong className="font-mono">{form.phone}</strong>.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', phone: '', email: '', department: 'General Enquiry', message: '' });
                    }}
                    className="text-xs font-bold text-emerald-800 bg-white px-4 py-2 rounded-lg border border-emerald-300 hover:bg-emerald-50 shadow-2xs"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-brand-text mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Varma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-brand-border p-3 text-xs focus:border-emerald-600 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-brand-text mb-1.5">
                      Phone Number (Mobile) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98490 12345"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-brand-border p-3 text-xs font-mono focus:border-emerald-600 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-brand-text mb-1.5">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-brand-border p-3 text-xs focus:border-emerald-600 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-brand-text mb-1.5">Department / Query Type</label>
                    <select
                      value={form.department}
                      onChange={(e) => setForm({ ...form, department: e.target.value })}
                      className="w-full rounded-xl border border-brand-border p-3 text-xs bg-white focus:border-emerald-600 outline-none transition-colors font-medium"
                    >
                      <option>General Enquiry &amp; Appointments</option>
                      <option>Advanced Laparoscopic &amp; General Surgery (Dr. N. L. Vamsi Krishna)</option>
                      <option>Visiting Neurology Clinic (Dr. Naveen Thota)</option>
                      <option>ENT (Ear, Nose &amp; Throat) Care &amp; Surgeries</option>
                      <option>Orthopedic Care &amp; Fracture/Joint Surgeries</option>
                      <option>24/7 Emergency &amp; Critical Care</option>
                      <option>Outpatient (OP), Diagnostics &amp; Pharmacy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-brand-text mb-1.5">
                    Your Message / Health Requirement <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your health question, preferred doctor, or symptoms..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-brand-border p-3 text-xs focus:border-emerald-600 outline-none transition-colors leading-relaxed"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-[11px] text-brand-text-secondary">
                    🔒 We protect patient privacy in compliance with India's DPDP Act.
                  </p>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] px-7 py-3 font-bold text-white text-xs hover:from-[#0d4c33] hover:to-[#136846] transition-all shadow-md hover:shadow-lg"
                  >
                    <Send className="h-4 w-4" />
                    Submit Hospital Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
