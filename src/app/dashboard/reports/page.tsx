'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  Download,
  Calendar,
  TrendingUp,
  Users,
  BedDouble,
  DollarSign,
  Activity,
  FileSpreadsheet,
  FileText,
  Printer,
} from 'lucide-react';
import { getStoredPatients } from '@/lib/patient-service';
import { getStoredAppointments } from '@/lib/appointment-service';
import { getStoredInvoices } from '@/lib/billing-service';
import { getStoredLabOrders, getStoredRadiologyStudies } from '@/lib/diagnostic-service';
import { getStoredMedicines } from '@/lib/pharmacy-service';

export default function ReportsAnalyticsPage() {
  const [dateRange, setDateRange] = useState('Today (2026-11-13)');
  const [activeTab, setActiveTab] = useState<'kpi' | 'department' | 'financial'>('kpi');

  const patients = getStoredPatients();
  const appointments = getStoredAppointments();
  const invoices = getStoredInvoices();
  const labOrders = getStoredLabOrders();
  const radiology = getStoredRadiologyStudies();
  const medicines = getStoredMedicines();

  const totalRevenue = invoices.reduce((acc, i) => acc + i.totalAmount, 0);
  const collectedRevenue = invoices.reduce((acc, i) => acc + i.advancePaid, 0);

  const handleExportCSV = () => {
    alert('Generating consolidated hospital operations CSV ledger export...');
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
              Management Information System (MIS)
            </span>
            <span className="text-xs text-brand-text-secondary">NABH Key Performance Indicators</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text mt-1">
            Clinical Analytics & Operational Reports
          </h1>
          <p className="text-sm text-brand-text-secondary">
            Cross-departmental hospital performance, bed turnover, revenue audits, and statutory healthcare exports.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-white px-3.5 py-2 text-xs font-semibold text-brand-text hover:bg-brand-bg transition-colors shadow-2xs"
          >
            <FileSpreadsheet className="h-4 w-4 text-brand-primary" /> Export Excel / CSV
          </button>
          <button
            onClick={handleExportPDF}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
          >
            <Printer className="h-4 w-4" /> Print MIS Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">OPD Consultations</span>
            <Users className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-text">{appointments.length}</p>
          <p className="mt-1 text-xs text-brand-primary font-medium">92% Average On-Time Arrival</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">IPD Bed Occupancy</span>
            <BedDouble className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-primary">77.9%</p>
          <p className="mt-1 text-xs text-brand-text-secondary">148 / 190 Active Beds</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Gross Billings</span>
            <DollarSign className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-text">₹{totalRevenue.toLocaleString()}</p>
          <p className="mt-1 text-xs text-emerald-700 font-medium">₹{collectedRevenue.toLocaleString()} Collected</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Diagnostic Volume</span>
            <Activity className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-blue-600">{labOrders.length + radiology.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">LIS Assays & PACS Scans</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-brand-border">
        <nav className="-mb-px flex space-x-8 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('kpi')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 transition-colors ${
              activeTab === 'kpi'
                ? 'border-brand-primary text-brand-primary font-bold'
                : 'border-transparent text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            NABH Hospital Quality Indicators
          </button>
          <button
            onClick={() => setActiveTab('department')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 transition-colors ${
              activeTab === 'department'
                ? 'border-brand-primary text-brand-primary font-bold'
                : 'border-transparent text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <Activity className="h-4 w-4" />
            Departmental Volume Breakdown
          </button>
          <button
            onClick={() => setActiveTab('financial')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 transition-colors ${
              activeTab === 'financial'
                ? 'border-brand-primary text-brand-primary font-bold'
                : 'border-transparent text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <DollarSign className="h-4 w-4" />
            Financial Audit & TPA Aging
          </button>
        </nav>
      </div>

      {/* TAB 1: NABH INDICATORS */}
      {activeTab === 'kpi' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-brand-text">Patient Care & Safety Metrics</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2.5 rounded-lg bg-brand-bg">
                <span>Average Door-to-Triage Time (Emergency):</span>
                <strong className="font-mono text-brand-primary">4.2 Minutes</strong>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-lg bg-brand-bg">
                <span>Average Doctor Consultation Time:</span>
                <strong className="font-mono text-brand-primary">14.8 Minutes</strong>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-lg bg-brand-bg">
                <span>Hospital-Acquired Infection (HAI) Rate:</span>
                <strong className="font-mono text-emerald-700">0.02% (Benchmark: &lt; 0.5%)</strong>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-lg bg-brand-bg">
                <span>Medication Administration Errors (e-MAR):</span>
                <strong className="font-mono text-emerald-700">Zero (0) Recorded</strong>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-brand-text">Bed Utilization & Turnaround</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2.5 rounded-lg bg-brand-bg">
                <span>Average Length of Stay (ALOS):</span>
                <strong className="font-mono text-brand-primary">3.4 Days</strong>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-lg bg-brand-bg">
                <span>Bed Turnover Interval (BTI):</span>
                <strong className="font-mono text-brand-primary">1.2 Hours (Sanitization verified)</strong>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-lg bg-brand-bg">
                <span>ICU Bed Occupancy:</span>
                <strong className="font-mono text-red-700">87.5% (14 / 16 Beds Occupied)</strong>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-lg bg-brand-bg">
                <span>Planned vs Unplanned Readmissions (30-day):</span>
                <strong className="font-mono text-emerald-700">1.1% (Low risk)</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DEPARTMENTAL */}
      {activeTab === 'department' && (
        <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
          <div className="border-b border-brand-border bg-brand-light/30 px-6 py-4 flex items-center justify-between">
            <span className="font-bold text-xs text-brand-text">Departmental Patient Load & Revenue Contribution</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="bg-slate-50 border-b border-brand-border text-brand-text-secondary">
              <tr>
                <th className="py-2.5 px-4">Speciality</th>
                <th className="py-2.5 px-4">OPD Consultations</th>
                <th className="py-2.5 px-4">Active Inpatients</th>
                <th className="py-2.5 px-4">Major Procedures</th>
                <th className="py-2.5 px-4 text-right">Revenue Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              <tr>
                <td className="py-3 px-4 font-bold text-brand-text">Cardiology & CCU</td>
                <td className="py-3 px-4 font-mono">18 Today</td>
                <td className="py-3 px-4 font-mono">14 Inpatients</td>
                <td className="py-3 px-4">4 Angiographies, 1 PCI</td>
                <td className="py-3 px-4 text-right font-bold font-mono text-brand-primary">42.5%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-brand-text">Orthopedics & Joint Replacement</td>
                <td className="py-3 px-4 font-mono">14 Today</td>
                <td className="py-3 px-4 font-mono">8 Inpatients</td>
                <td className="py-3 px-4">2 Total Knee Arthroplasties</td>
                <td className="py-3 px-4 text-right font-bold font-mono text-brand-primary">28.0%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-brand-text">General Medicine</td>
                <td className="py-3 px-4 font-mono">22 Today</td>
                <td className="py-3 px-4 font-mono">12 Inpatients</td>
                <td className="py-3 px-4">Endoscopies & Diabetes Protocol</td>
                <td className="py-3 px-4 text-right font-bold font-mono text-brand-primary">16.5%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-brand-text">Pediatrics & Neonatal Care</td>
                <td className="py-3 px-4 font-mono">11 Today</td>
                <td className="py-3 px-4 font-mono">6 Inpatients</td>
                <td className="py-3 px-4">NICU Phototherapy & Vaccines</td>
                <td className="py-3 px-4 text-right font-bold font-mono text-brand-primary">13.0%</td>
              </tr>
            </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: FINANCIAL */}
      {activeTab === 'financial' && (
        <div className="rounded-xl border border-brand-border bg-white shadow-xs p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-brand-border pb-3">
            <h3 className="font-bold text-sm text-brand-text">Cashier Collection Summary & TPA Claims</h3>
            <span className="text-xs text-brand-text-secondary">End-of-Day Audit Report</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="rounded-lg bg-brand-bg p-3 border border-brand-border">
              <span className="text-slate-500 block">UPI / QR Settlements:</span>
              <strong className="text-sm font-mono text-brand-primary">₹3,989.00</strong>
            </div>
            <div className="rounded-lg bg-brand-bg p-3 border border-brand-border">
              <span className="text-slate-500 block">Cash Drawer Balance:</span>
              <strong className="text-sm font-mono text-brand-primary">₹2,500.00</strong>
            </div>
            <div className="rounded-lg bg-brand-bg p-3 border border-brand-border">
              <span className="text-slate-500 block">TPA Cashless Pre-Auth Receivables:</span>
              <strong className="text-sm font-mono text-blue-700">₹10,000.00</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
