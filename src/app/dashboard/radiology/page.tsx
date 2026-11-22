'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Microscope,
  FileText,
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  FlaskConical,
  Eye,
  PenTool,
} from 'lucide-react';
import {
  getStoredRadiologyStudies,
  signOffRadiologyReport,
} from '@/lib/diagnostic-service';
import type { RadiologyStudy } from '@/lib/diagnostic-types';

export default function RadiologyPage() {
  const [studies, setStudies] = useState<RadiologyStudy[]>([]);
  const [selectedStudy, setSelectedStudy] = useState<RadiologyStudy | null>(null);
  const [search, setSearch] = useState('');
  const [modalityFilter, setModalityFilter] = useState('all');

  // Sign-off modal state
  const [showSignOffModal, setShowSignOffModal] = useState(false);
  const [findingsInput, setFindingsInput] = useState('');
  const [impressionInput, setImpressionInput] = useState('');
  const [radiologistName, setRadiologistName] = useState('Dr. Sanjay Nambiar (MD Radiodiagnosis)');

  useEffect(() => {
    const list = getStoredRadiologyStudies();
    setStudies(list);
    if (list.length > 0) {
      setSelectedStudy(list[0]);
    }
  }, []);

  const handleOpenSignOff = (study: RadiologyStudy) => {
    setSelectedStudy(study);
    setFindingsInput(study.findings || '');
    setImpressionInput(study.impression || '');
    setShowSignOffModal(true);
  };

  const handleSaveSignOff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudy) return;

    signOffRadiologyReport(selectedStudy.id, radiologistName, impressionInput, findingsInput);
    const updated = getStoredRadiologyStudies();
    setStudies(updated);
    setSelectedStudy(updated.find((s) => s.id === selectedStudy.id) || null);
    setShowSignOffModal(false);
  };

  const filteredStudies = studies.filter((s) => {
    const matchesSearch =
      s.patientName.toLowerCase().includes(search.toLowerCase()) ||
      s.uhid.toLowerCase().includes(search.toLowerCase()) ||
      s.requisitionNumber.toLowerCase().includes(search.toLowerCase());
    const matchesModality = modalityFilter === 'all' || s.modality === modalityFilter;
    return matchesSearch && matchesModality;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
              Diagnostic Services (RIS)
            </span>
            <span className="text-xs text-brand-text-secondary">AERB & DICOM Standard</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text mt-1">
            Radiology & Imaging Desk (RIS)
          </h1>
          <p className="text-sm text-brand-text-secondary">
            Modality worklists for X-Ray, CT Scan, MRI, Ultrasound, 2D Echo with radiologist digital reporting.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/lab"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-brand-text border border-brand-border hover:bg-brand-bg transition-colors shadow-2xs"
          >
            <FlaskConical className="h-4 w-4 text-brand-primary" />
            Laboratory Desk (LIS)
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-brand-text-secondary">Total Imaging Studies</p>
          <p className="mt-2 text-2xl font-bold text-brand-text">{studies.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Across all modalities today</p>
        </div>
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-brand-text-secondary">Scheduled Procedures</p>
          <p className="mt-2 text-2xl font-bold text-blue-600">
            {studies.filter((s) => s.status === 'scheduled').length}
          </p>
          <p className="mt-1 text-xs text-blue-600 font-medium">Ultrasound & MRI slot queue</p>
        </div>
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-brand-text-secondary">Awaiting Radiologist Sign-Off</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {studies.filter((s) => s.status === 'procedure-done' || s.status === 'report-drafted').length}
          </p>
          <p className="mt-1 text-xs text-amber-600 font-medium">Scans done; awaiting review</p>
        </div>
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-brand-text-secondary">Signed Off Reports</p>
          <p className="mt-2 text-2xl font-bold text-brand-primary">
            {studies.filter((s) => s.status === 'final-signoff').length}
          </p>
          <p className="mt-1 text-xs text-brand-primary font-medium">Available in EMR</p>
        </div>
      </div>

      {/* Studies Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Worklist Column (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search patient, UHID, modality..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-brand-border pl-9 pr-3 py-2 text-xs focus:border-brand-primary focus:outline-hidden"
              />
            </div>
            <select
              aria-label="Filter by modality"
              value={modalityFilter}
              onChange={(e) => setModalityFilter(e.target.value)}
              className="rounded-lg border border-brand-border bg-white px-3 py-2 text-xs text-brand-text focus:border-brand-primary focus:outline-hidden"
            >
              <option value="all">All Modalities</option>
              <option value="X-Ray">X-Ray</option>
              <option value="CT Scan">CT Scan</option>
              <option value="MRI">MRI</option>
              <option value="Ultrasound">Ultrasound</option>
              <option value="2D Echo">2D Echo</option>
            </select>
          </div>

          <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
            <div className="border-b border-brand-border bg-brand-light/30 px-5 py-3 flex items-center justify-between">
              <span className="font-bold text-xs text-brand-text">Radiology Worklist ({filteredStudies.length})</span>
            </div>

            <div className="divide-y divide-brand-border">
              {filteredStudies.map((std) => {
                const isSelected = selectedStudy?.id === std.id;
                return (
                  <div
                    key={std.id}
                    onClick={() => setSelectedStudy(std)}
                    className={`p-4 transition-colors cursor-pointer ${
                      isSelected ? 'bg-brand-light/40 border-l-4 border-l-brand-primary' : 'hover:bg-brand-bg/50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-brand-text">{std.patientName}</span>
                          <span className="font-mono text-xs text-brand-text-secondary">({std.uhid})</span>
                        </div>
                        <p className="text-xs font-semibold text-brand-primary mt-1">
                          {std.modality}: {std.bodyPart}
                        </p>
                        <p className="text-[11px] text-brand-text-secondary mt-0.5">
                          Indication: {std.clinicalIndication}
                        </p>
                      </div>

                      <div className="text-right">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            std.status === 'final-signoff'
                              ? 'bg-emerald-100 text-emerald-800'
                              : std.status === 'procedure-done'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {std.status === 'final-signoff' ? 'Report Signed' : std.status === 'procedure-done' ? 'Scan Completed' : 'Scheduled'}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-1">{std.scheduledTime || std.orderedAt}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Report Inspection & Sign-off Column (5 cols) */}
        <div className="lg:col-span-5">
          {selectedStudy ? (
            <div className="rounded-xl border border-brand-border bg-white shadow-xs p-5 space-y-4 sticky top-20">
              <div className="border-b border-brand-border pb-3">
                <span className="font-mono text-xs font-semibold text-brand-primary">
                  {selectedStudy.requisitionNumber}
                </span>
                <h3 className="font-bold text-lg text-brand-text mt-1">
                  {selectedStudy.modality} — {selectedStudy.bodyPart}
                </h3>
                <p className="text-xs text-brand-text-secondary">Ordered by {selectedStudy.orderedByDoctor}</p>
              </div>

              {/* Patient Badge */}
              <div className="rounded-lg bg-brand-bg p-3 border border-brand-border text-xs flex justify-between items-center">
                <div>
                  <p className="font-bold text-brand-text">{selectedStudy.patientName}</p>
                  <p className="text-brand-text-secondary font-mono">{selectedStudy.uhid}</p>
                </div>
                <span className="font-semibold text-brand-primary">{selectedStudy.modality}</span>
              </div>

              {/* Clinical Indication */}
              <div className="text-xs">
                <strong className="text-brand-text">Clinical Indication:</strong>
                <p className="text-brand-text-secondary mt-0.5">{selectedStudy.clinicalIndication}</p>
              </div>

              {/* Findings & Impression */}
              <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-200 text-xs space-y-3">
                <div>
                  <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Findings:</h4>
                  <p className="text-slate-700 mt-1 leading-relaxed">
                    {selectedStudy.findings || 'Scan acquisition completed. Awaiting detailed radiologist reading.'}
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Impression:</h4>
                  <p className="text-brand-primary font-medium mt-1 leading-relaxed">
                    {selectedStudy.impression || 'Pending final impression.'}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                {selectedStudy.status === 'final-signoff' ? (
                  <div className="rounded-lg bg-emerald-50 p-3 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div>
                      <p className="font-bold">Electronically Signed by {selectedStudy.radiologistName}</p>
                      <p className="text-[11px] text-emerald-700">Archived to PACS & EMR at {selectedStudy.signedOffAt}</p>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => handleOpenSignOff(selectedStudy)}
                    className="w-full rounded-lg bg-brand-primary text-white py-2 text-xs font-semibold hover:bg-brand-primary-dark shadow-2xs flex items-center justify-center gap-1.5"
                  >
                    <PenTool className="h-4 w-4" />
                    Review & Sign-Off Radiology Report
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-brand-border bg-white p-8 text-center text-brand-text-secondary text-xs">
              Select a radiology study from the worklist to inspect scans and draft reports.
            </div>
          )}
        </div>
      </div>

      {/* Sign-off Modal */}
      {showSignOffModal && selectedStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-xl rounded-xl bg-white p-6 shadow-xl border border-brand-border animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-brand-text">Sign Off Diagnostic Report</h3>
            <p className="text-xs text-brand-text-secondary mt-1">
              {selectedStudy.modality}: {selectedStudy.bodyPart} for {selectedStudy.patientName} ({selectedStudy.uhid})
            </p>

            <form onSubmit={handleSaveSignOff} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-brand-text mb-1">Radiologist Name</label>
                <input
                  type="text"
                  required
                  value={radiologistName}
                  onChange={(e) => setRadiologistName(e.target.value)}
                  className="w-full rounded-lg border border-brand-border p-2 focus:border-brand-primary focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">Detailed Findings</label>
                <textarea
                  rows={4}
                  required
                  value={findingsInput}
                  onChange={(e) => setFindingsInput(e.target.value)}
                  placeholder="Enter anatomical and pathological radiological observations..."
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden font-sans"
                />
              </div>

              <div>
                <label className="block font-semibold text-brand-text mb-1">Diagnostic Impression</label>
                <textarea
                  rows={2}
                  required
                  value={impressionInput}
                  onChange={(e) => setImpressionInput(e.target.value)}
                  placeholder="Summary clinical diagnosis..."
                  className="w-full rounded-lg border border-brand-border p-2.5 focus:border-brand-primary focus:outline-hidden font-sans font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSignOffModal(false)}
                  className="rounded-lg border border-brand-border px-4 py-2 text-brand-text hover:bg-brand-bg font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-4 py-2 font-semibold text-white hover:bg-brand-primary-dark"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Sign & Distribute Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
