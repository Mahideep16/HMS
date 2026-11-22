'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BedDouble,
  UserPlus,
  RefreshCw,
  ArrowRightLeft,
  LogOut,
  Sparkles,
  Building,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  X,
  Search,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  getStoredBeds,
  getStoredAdmissions,
  transferPatientBed,
  dischargePatient,
  updateBedMaintenance,
} from '@/lib/ipd-service';
import type { BedDetail, Admission } from '@/lib/types';

export default function IpdBedsMatrixPage() {
  const [beds, setBeds] = useState<BedDetail[]>([]);
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [selectedWard, setSelectedWard] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Modals
  const [transferBedModal, setTransferBedModal] = useState<BedDetail | null>(null);
  const [targetBedId, setTargetBedId] = useState<string>('');
  const [dischargeModal, setDischargeModal] = useState<BedDetail | null>(null);
  const [dischargeSummary, setDischargeSummary] = useState<string>('');
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setBeds(getStoredBeds());
    setAdmissions(getStoredAdmissions());
  };

  const handleBedTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferBedModal?.currentAdmissionId || !targetBedId) return;

    const res = transferPatientBed(transferBedModal.currentAdmissionId, targetBedId);
    if (res.success) {
      setActionMessage(`Patient successfully transferred to new bed!`);
      setTransferBedModal(null);
      setTargetBedId('');
      refreshData();
      setTimeout(() => setActionMessage(null), 3000);
    } else {
      alert(res.error || 'Failed to transfer bed');
    }
  };

  const handleDischargeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dischargeModal?.currentAdmissionId) return;

    const res = dischargePatient(dischargeModal.currentAdmissionId, dischargeSummary);
    if (res.success) {
      setActionMessage(`Discharge initiated. Bed released for sanitization and transferred to Billing Desk.`);
      setDischargeModal(null);
      setDischargeSummary('');
      refreshData();
      setTimeout(() => setActionMessage(null), 4000);
    } else {
      alert(res.error || 'Failed to discharge patient');
    }
  };

  const handleCleaningDone = (bedId: string) => {
    updateBedMaintenance(bedId, 'vacant');
    refreshData();
    setActionMessage('Bed sanitized and marked VACANT for new admissions.');
    setTimeout(() => setActionMessage(null), 3000);
  };

  // Metrics
  const totalBedsCount = beds.length;
  const occupiedCount = beds.filter((b) => b.status === 'occupied').length;
  const vacantCount = beds.filter((b) => b.status === 'vacant').length;
  const cleaningCount = beds.filter((b) => b.status === 'cleaning' || b.status === 'maintenance').length;
  const occupancyPercent = Math.round((occupiedCount / totalBedsCount) * 100);

  // Filtered
  const filteredBeds = beds.filter((bed) => {
    const matchesWard = selectedWard === 'all' || bed.wardName === selectedWard;
    const matchesStatus = selectedStatus === 'all' || bed.status === selectedStatus;
    const matchesSearch =
      bed.bedNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (bed.patientName && bed.patientName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (bed.uhid && bed.uhid.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesWard && matchesStatus && matchesSearch;
  });

  const vacantBedsList = beds.filter((b) => b.status === 'vacant');

  const getStatusBadge = (status: BedDetail['status']) => {
    switch (status) {
      case 'occupied':
        return <Badge variant="warning">Occupied</Badge>;
      case 'vacant':
        return <Badge variant="success">Vacant</Badge>;
      case 'cleaning':
        return <Badge variant="info">Sanitizing</Badge>;
      case 'maintenance':
        return <Badge variant="danger">Maintenance</Badge>;
      case 'reserved':
        return <Badge variant="default">Reserved</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header and Quick Admission CTA */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <BedDouble className="h-6 w-6 text-brand-primary" />
            <h1 className="text-2xl font-bold tracking-tight text-brand-text">
              Inpatient (IPD) & Bed Census Matrix
            </h1>
          </div>
          <p className="mt-0.5 text-xs sm:text-sm text-brand-text-secondary">
            Live hospital ward allocation, bed turnover, and inpatient clinical census (100–200 Beds)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/dashboard/ipd-beds/admit">
            <Button variant="primary" size="md" className="shadow-xs flex items-center gap-1.5">
              <UserPlus className="h-4 w-4" />
              <span>Admit Patient to Bed</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Action Notification Alert */}
      {actionMessage && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Census High-Level KPI Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <span className="text-xs text-brand-text-secondary block">Total Capacity</span>
          <p className="mt-1 text-2xl font-bold text-brand-text">{totalBedsCount} Beds</p>
          <span className="text-[10px] text-brand-text-secondary">Across 6 Wards</span>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <span className="text-xs text-amber-800 block">Occupied Beds</span>
          <p className="mt-1 text-2xl font-bold text-amber-900">{occupiedCount} ({occupancyPercent}%)</p>
          <span className="text-[10px] text-amber-700 font-semibold">Active Inpatients</span>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-xs text-emerald-800 block">Available Vacant</span>
          <p className="mt-1 text-2xl font-bold text-emerald-900">{vacantCount} Beds</p>
          <span className="text-[10px] text-emerald-700 font-semibold">Ready for Admission</span>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-xs text-blue-800 block">Cleaning / Maintenance</span>
          <p className="mt-1 text-2xl font-bold text-blue-900">{cleaningCount} Beds</p>
          <span className="text-[10px] text-blue-700">Turnover Sanitization</span>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <Card padding="sm">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-brand-text-secondary" />
            <input
              type="text"
              placeholder="Search bed no, patient name, or UHID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-brand-border bg-brand-bg/40 py-1.5 pl-8 pr-3 text-xs focus:bg-white focus-ring"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedWard}
              onChange={(e) => setSelectedWard(e.target.value)}
              className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 text-xs font-medium text-brand-text focus-ring cursor-pointer"
            >
              <option value="all">All Hospital Wards</option>
              <option value="ICU / CCU">ICU / CCU</option>
              <option value="General Medical Ward">General Medical Ward</option>
              <option value="Pediatric Ward">Pediatric Ward</option>
              <option value="Surgical Ward">Surgical Ward</option>
              <option value="Maternity Ward">Maternity Ward</option>
              <option value="Private AC Deluxe">Private AC Deluxe</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 text-xs font-medium text-brand-text focus-ring cursor-pointer"
            >
              <option value="all">All Bed Statuses</option>
              <option value="vacant">Vacant Only</option>
              <option value="occupied">Occupied Only</option>
              <option value="cleaning">Cleaning / Turnover</option>
              <option value="maintenance">Maintenance</option>
            </select>

            <button
              type="button"
              onClick={refreshData}
              className="rounded-lg border border-brand-border bg-white p-1.5 text-brand-text-secondary hover:bg-brand-light"
              title="Refresh Bed Census"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Card>

      {/* Visual Ward Bed Matrix Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredBeds.map((bed) => {
          const isOccupied = bed.status === 'occupied';
          const isCleaning = bed.status === 'cleaning';

          return (
            <div
              key={bed.id}
              className={`rounded-xl border p-4 shadow-xs transition-all relative flex flex-col justify-between ${
                isOccupied
                  ? 'border-amber-300 bg-amber-50/30'
                  : isCleaning
                  ? 'border-blue-300 bg-blue-50/30'
                  : bed.status === 'maintenance'
                  ? 'border-red-300 bg-red-50/20'
                  : 'border-emerald-300 bg-emerald-50/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <BedDouble
                      className={`h-4 w-4 ${
                        isOccupied ? 'text-amber-700' : 'text-emerald-700'
                      }`}
                    />
                    <strong className="font-mono text-sm font-bold text-brand-text">
                      {bed.bedNumber}
                    </strong>
                  </div>
                  {getStatusBadge(bed.status)}
                </div>

                <div className="text-[11px] text-brand-text-secondary space-y-0.5">
                  <p className="font-medium text-brand-text">{bed.wardName}</p>
                  <p>Tariff: ₹{bed.dailyTariff.toLocaleString('en-IN')}/day</p>
                </div>

                {/* Patient Information if Occupied */}
                {isOccupied && bed.patientName ? (
                  <div className="mt-3 rounded-lg bg-white p-2.5 border border-brand-border text-xs space-y-1">
                    <p className="font-bold text-brand-text">{bed.patientName}</p>
                    <p className="font-mono text-[10px] text-brand-text-secondary">
                      UHID: {bed.uhid}
                    </p>
                    <p className="text-[10px] text-brand-text-secondary">
                      Admitted: {bed.admittedDate}
                    </p>
                    <p className="text-[10px] text-brand-primary font-medium truncate">
                      Dr: {bed.attendingDoctor}
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 py-4 text-center text-xs text-brand-text-secondary/70">
                    {bed.status === 'vacant' ? (
                      <span className="text-emerald-700 font-semibold">Available for Admission</span>
                    ) : (
                      <span>{bed.status === 'cleaning' ? 'Sanitization in progress' : 'Out of order'}</span>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-end gap-1.5 text-xs">
                {isOccupied && (
                  <>
                    <button
                      type="button"
                      onClick={() => setTransferBedModal(bed)}
                      className="rounded bg-white border border-brand-border px-2 py-1 text-[11px] font-medium text-brand-text hover:bg-brand-light flex items-center gap-1"
                      title="Transfer patient to another bed"
                    >
                      <ArrowRightLeft className="h-3 w-3" />
                      <span>Transfer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDischargeModal(bed)}
                      className="rounded bg-white border border-amber-300 px-2 py-1 text-[11px] font-medium text-amber-700 hover:bg-amber-50 flex items-center gap-1"
                      title="Initiate clinical discharge"
                    >
                      <LogOut className="h-3 w-3" />
                      <span>Discharge</span>
                    </button>
                  </>
                )}

                {isCleaning && (
                  <button
                    type="button"
                    onClick={() => handleCleaningDone(bed.id)}
                    className="w-full rounded bg-emerald-700 text-white py-1 text-[11px] font-semibold hover:bg-emerald-800 flex items-center justify-center gap-1"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Mark Sanitized (Vacant)</span>
                  </button>
                )}

                {bed.status === 'vacant' && (
                  <Link
                    href={`/dashboard/ipd-beds/admit?bedId=${bed.id}`}
                    className="w-full text-center rounded bg-[#167D55] text-white py-1 text-[11px] font-semibold hover:bg-[#105B3E]"
                  >
                    Admit Here →
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bed Transfer Modal */}
      {transferBedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-brand-border animate-in fade-in">
            <h3 className="text-sm font-bold text-brand-text mb-1">
              Transfer Patient: {transferBedModal.patientName}
            </h3>
            <p className="text-xs text-brand-text-secondary mb-4">
              Current Bed: <strong>{transferBedModal.bedNumber} ({transferBedModal.wardName})</strong>
            </p>

            <form onSubmit={handleBedTransfer} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Select Target Vacant Bed <span className="text-red-500">*</span>
                </label>
                <select
                  value={targetBedId}
                  onChange={(e) => setTargetBedId(e.target.value)}
                  className="w-full rounded-lg border border-brand-border bg-white p-2.5 text-xs text-brand-text focus-ring cursor-pointer"
                  required
                >
                  <option value="">-- Choose Vacant Bed --</option>
                  {vacantBedsList.map((vb) => (
                    <option key={vb.id} value={vb.id}>
                      {vb.bedNumber} — {vb.wardName} (₹{vb.dailyTariff}/day)
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-brand-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setTransferBedModal(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Confirm Bed Transfer
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Discharge Approval Modal */}
      {dischargeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-brand-border animate-in fade-in">
            <h3 className="text-sm font-bold text-brand-text mb-1">
              Clinical Discharge Authorization
            </h3>
            <p className="text-xs text-brand-text-secondary mb-3">
              Patient: <strong>{dischargeModal.patientName}</strong> (UHID: {dischargeModal.uhid}) · Bed: {dischargeModal.bedNumber}
            </p>

            <form onSubmit={handleDischargeSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-brand-text mb-1">
                  Discharge Summary & Instructions <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={dischargeSummary}
                  onChange={(e) => setDischargeSummary(e.target.value)}
                  placeholder="Patient condition at discharge, discharge medications, dietary guidelines, and date of follow-up..."
                  className="w-full rounded-lg border border-brand-border p-2.5 text-xs focus-ring"
                  required
                />
              </div>

              <p className="text-[11px] text-brand-text-secondary bg-brand-bg p-2 rounded">
                Note: Approving discharge releases the bed for cleaning and immediately sends the case file to the Cash Counter for final invoice settlement.
              </p>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-brand-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setDischargeModal(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Sign Off & Release Bed
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
