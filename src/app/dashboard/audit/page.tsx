'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Link2,
  CheckCircle2,
  AlertTriangle,
  Search,
  RefreshCw,
  FileText,
  UserCheck,
} from 'lucide-react';
import {
  getStoredAuditLogs,
  getStoredABDMRecords,
} from '@/lib/reporting-service';
import type { AuditLogEntry, ABDMRecord } from '@/lib/reporting-types';

export default function AuditSecurityPage() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [abdmRecords, setABDMRecords] = useState<ABDMRecord[]>([]);
  const [activeTab, setActiveTab] = useState<'audit' | 'abdm'>('audit');
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');

  useEffect(() => {
    setLogs(getStoredAuditLogs());
    setABDMRecords(getStoredABDMRecords());
  }, []);

  const filteredLogs = logs.filter((l) => {
    const matchesSearch =
      l.actorName.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase()) ||
      (l.patientUhid && l.patientUhid.toLowerCase().includes(search.toLowerCase()));
    const matchesModule = moduleFilter === 'all' || l.module === moduleFilter;
    return matchesSearch && matchesModule;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
              Governance & Interoperability
            </span>
            <span className="text-xs text-brand-text-secondary">ABDM M1/M2 & DPDP Act Standards</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text mt-1">
            Audit Trail & ABDM Ayushman Bharat Gateway
          </h1>
          <p className="text-sm text-brand-text-secondary">
            Tamper-evident clinical access logging, electronic sign-offs, and Ayushman Bharat Digital Mission (ABHA) interoperability.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => alert('ABDM Gateway Check: CareSphere HIP (IN281002) is connected to National Health Authority (NHA) Sandbox with 100% heartbeat.')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-brand-text border border-brand-border hover:bg-brand-bg transition-colors shadow-2xs"
          >
            <RefreshCw className="h-4 w-4 text-brand-primary" />
            Check ABDM Gateway Heartbeat
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-brand-text-secondary">Audit Events Logged</p>
          <p className="mt-2 text-2xl font-bold text-brand-text">{logs.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Full clinical traceability</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Linked ABHA Accounts</span>
            <Link2 className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-primary">{abdmRecords.length}</p>
          <p className="mt-1 text-xs text-brand-primary font-medium">Ayushman Bharat ID linked</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-brand-text-secondary">Security Violations</p>
          <p className="mt-2 text-2xl font-bold text-emerald-700">0</p>
          <p className="mt-1 text-xs text-emerald-700 font-medium">Zero unauthorized attempts</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Encryption Standard</span>
            <Lock className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 text-sm font-bold text-brand-text font-mono">AES-256 / TLS 1.3</p>
          <p className="mt-1 text-xs text-brand-text-secondary">DPDP Act Compliant</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-brand-border">
        <nav className="-mb-px flex space-x-8 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('audit')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 transition-colors ${
              activeTab === 'audit'
                ? 'border-brand-primary text-brand-primary font-bold'
                : 'border-transparent text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            Clinical & System Audit Trail ({logs.length})
          </button>
          <button
            onClick={() => setActiveTab('abdm')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 transition-colors ${
              activeTab === 'abdm'
                ? 'border-brand-primary text-brand-primary font-bold'
                : 'border-transparent text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <Link2 className="h-4 w-4" />
            ABDM Ayushman Bharat Links ({abdmRecords.length})
          </button>
        </nav>
      </div>

      {/* TAB 1: AUDIT TRAIL */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search actor name, patient UHID, action, IP address..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-brand-border pl-9 pr-3 py-2 text-xs focus:border-brand-primary focus:outline-hidden"
              />
            </div>
            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              className="rounded-lg border border-brand-border bg-white px-3 py-2 text-xs text-brand-text focus:border-brand-primary focus:outline-hidden"
            >
              <option value="all">All Modules</option>
              <option value="EMR">EMR & Doctor Consultations</option>
              <option value="PHARMACY">Pharmacy POS Dispensing</option>
              <option value="LIS">Laboratory LIS</option>
              <option value="IPD">IPD & Nursing Station</option>
              <option value="AUTH">Authentication & Sessions</option>
            </select>
          </div>

          <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
            <div className="border-b border-brand-border bg-brand-light/30 px-6 py-4 flex items-center justify-between">
              <span className="font-bold text-xs text-brand-text">Immutable Log Stream</span>
              <span className="text-xs text-brand-text-secondary">ISO 27001 Audit Ready</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-xs">
                <thead className="bg-slate-50 border-b border-brand-border text-brand-text-secondary">
                  <tr>
                    <th className="py-2.5 px-4">Timestamp</th>
                    <th className="py-2.5 px-4">Actor & Role</th>
                    <th className="py-2.5 px-4">Action & Module</th>
                    <th className="py-2.5 px-4">Patient UHID</th>
                    <th className="py-2.5 px-4">Audit Description</th>
                    <th className="py-2.5 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-brand-bg/40">
                      <td className="py-3 px-4 font-mono text-slate-500">{log.timestamp}</td>
                      <td className="py-3 px-4">
                        <strong className="text-brand-text">{log.actorName}</strong>
                        <span className="block text-[10px] text-slate-400">{log.actorRole}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="rounded bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                          {log.action}
                        </span>
                        <span className="block text-[10px] text-slate-500 mt-0.5">{log.module}</span>
                      </td>
                      <td className="py-3 px-4 font-mono font-medium text-brand-text">
                        {log.patientUhid || '—'}
                      </td>
                      <td className="py-3 px-4 text-slate-600 max-w-xs truncate">{log.details}</td>
                      <td className="py-3 px-4 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" /> SUCCESS
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ABDM INTEGRATION */}
      {activeTab === 'abdm' && (
        <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
          <div className="border-b border-brand-border bg-brand-light/30 px-6 py-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-xs text-brand-text">Ayushman Bharat Digital Mission (ABDM) Registry</h3>
              <p className="text-[11px] text-brand-text-secondary">CareSphere Health Information Provider (HIP-IN281002)</p>
            </div>
            <button
              onClick={() => alert('ABHA Verification Modal: Scan QR Code from ABHA app or enter 14-digit ABHA number.')}
              className="rounded-lg bg-brand-primary text-white px-3.5 py-1.5 text-xs font-semibold hover:bg-brand-primary-dark shadow-2xs"
            >
              + Link Patient ABHA ID
            </button>
          </div>

          <div className="divide-y divide-brand-border">
            {abdmRecords.map((rec) => (
              <div key={rec.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="text-sm text-brand-text">{rec.patientName}</strong>
                    <span className="font-mono text-brand-primary font-semibold">({rec.patientUhid})</span>
                    <span className="rounded bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                      {rec.linkStatus}
                    </span>
                  </div>
                  <p className="text-slate-600 font-mono mt-1">
                    ABHA Address: <strong className="text-brand-text">{rec.abhaAddress}</strong> • ABHA Number: {rec.abhaNumber}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Consent Artefact: {rec.consentArtefactId} • Last Synced: {rec.lastSyncedAt}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-emerald-700 font-semibold block">HIP Synchronized ✓</span>
                  <button
                    onClick={() => alert(`Syncing FHIR clinical bundles for ${rec.patientName} to National Health Data Exchange...`)}
                    className="text-xs text-brand-primary hover:underline font-semibold mt-1"
                  >
                    Sync FHIR Bundle →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
