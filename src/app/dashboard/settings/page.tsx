'use client';

import React, { useState } from 'react';
import {
  Settings,
  Building,
  ShieldCheck,
  Bell,
  Database,
  CheckCircle2,
  Lock,
  Globe,
  Printer,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

export default function SettingsPage() {
  const [hospitalName, setHospitalName] = useState<string>(BRAND.name);
  const [tagline, setTagline] = useState('Multispeciality Hospital & Research Center');
  const [bedCapacity, setBedCapacity] = useState(190);
  const [abdmHipId, setAbdmHipId] = useState('IN281002');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
            System Configuration
          </span>
          <span className="text-xs text-brand-text-secondary">Hospital Administrative Settings</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-text mt-1">
          Hospital & Application Settings
        </h1>
        <p className="text-sm text-brand-text-secondary">
          Manage institutional profile, ABDM national registry parameters, SMS gateway endpoints, and printer profiles.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-xs space-y-6">
        {saved && (
          <div className="rounded-lg bg-emerald-50 p-3 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Hospital configuration parameters saved successfully.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6 text-xs">
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-brand-text flex items-center gap-2 border-b border-brand-border pb-2">
              <Building className="h-4 w-4 text-brand-primary" />
              1. Institutional Identity & Accreditation
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Hospital Legal Name</label>
                <input
                  type="text"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Licensed Inpatient Bed Capacity</label>
                <input
                  type="number"
                  value={bedCapacity}
                  onChange={(e) => setBedCapacity(Number(e.target.value))}
                  className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">ABDM Health Facility Registry (HFR / HIP ID)</label>
                <input
                  type="text"
                  value={abdmHipId}
                  onChange={(e) => setAbdmHipId(e.target.value)}
                  className="w-full rounded-lg border border-brand-border p-2.5 font-mono focus:border-brand-primary focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t border-brand-border pt-6">
            <h3 className="font-bold text-sm text-brand-text flex items-center gap-2 border-b border-brand-border pb-2">
              <Bell className="h-4 w-4 text-brand-primary" />
              2. Messaging & Gateway Connectors
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-lg bg-brand-bg p-3 border border-brand-border space-y-1">
                <strong>SMS DLT Gateway (India)</strong>
                <p className="text-slate-500">Route Mobile / Textlocal DLT approved template sender: <code className="bg-white px-1 font-mono">CRSPHR</code></p>
                <span className="text-emerald-700 font-semibold block pt-1">Active & Operational ✓</span>
              </div>
              <div className="rounded-lg bg-brand-bg p-3 border border-brand-border space-y-1">
                <strong>WhatsApp Business API</strong>
                <p className="text-slate-500">Meta Cloud API configured for automated lab report & token notifications.</p>
                <span className="text-emerald-700 font-semibold block pt-1">Active & Operational ✓</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t border-brand-border pt-6">
            <h3 className="font-bold text-sm text-brand-text flex items-center gap-2 border-b border-brand-border pb-2">
              <Printer className="h-4 w-4 text-brand-primary" />
              3. Barcode & Thermal Receipt Printers
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-brand-text mb-1">LIS Specimen Barcode Printer</label>
                <select className="w-full rounded-lg border border-brand-border bg-white p-2.5 focus:border-brand-primary focus:outline-hidden">
                  <option>Zebra ZD421 (203 dpi) — Phlebotomy Desk 1</option>
                  <option>TSC TE244 — Central Biochemistry Lab</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-brand-text mb-1">OPD Token Thermal Printer</label>
                <select className="w-full rounded-lg border border-brand-border bg-white p-2.5 focus:border-brand-primary focus:outline-hidden">
                  <option>Epson TM-T82X (80mm) — Reception Counter 1</option>
                  <option>Epson TM-T82X — Pharmacy POS Counter</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="rounded-xl bg-brand-primary px-6 py-2.5 text-xs font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
            >
              Save System Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
