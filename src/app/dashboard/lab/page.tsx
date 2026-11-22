'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FlaskConical,
  Barcode,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  Microscope,
  FileCheck,
  Building,
  UserCheck,
} from 'lucide-react';
import {
  getStoredLabOrders,
  updateLabOrderStatus,
} from '@/lib/diagnostic-service';
import type { LabTestOrder } from '@/lib/diagnostic-types';

export default function LaboratoryPage() {
  const [orders, setOrders] = useState<LabTestOrder[]>([]);
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<LabTestOrder | null>(null);
  const [pathologistName, setPathologistName] = useState('Dr. Anita Desai (Consultant Pathologist)');

  useEffect(() => {
    const list = getStoredLabOrders();
    setOrders(list);
    if (list.length > 0) {
      setSelectedOrder(list[0]);
    }
  }, []);

  const handleUpdateStatus = (id: string, newStatus: LabTestOrder['status']) => {
    updateLabOrderStatus(id, newStatus, pathologistName);
    const updated = getStoredLabOrders();
    setOrders(updated);
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder(updated.find((o) => o.id === id) || null);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.patientName.toLowerCase().includes(search.toLowerCase()) ||
      o.uhid.toLowerCase().includes(search.toLowerCase()) ||
      o.barcode.toLowerCase().includes(search.toLowerCase()) ||
      o.requisitionNumber.toLowerCase().includes(search.toLowerCase());
    const matchesDept = departmentFilter === 'all' || o.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const criticalOrders = orders.filter((o) => o.criticalFlag);
  const pendingCollection = orders.filter((o) => o.status === 'ordered').length;
  const inProcessing = orders.filter((o) => o.status === 'analyzing' || o.status === 'sample-collected').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
              Diagnostic Services (LIS)
            </span>
            <span className="text-xs text-brand-text-secondary">NABL ISO 15189 Standard</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text mt-1">
            Laboratory Information System (LIS)
          </h1>
          <p className="text-sm text-brand-text-secondary">
            Barcoded specimen accessioning, bidirectional analyzer result entry, critical panic alerts & pathologist verification.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/radiology"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-brand-text border border-brand-border hover:bg-brand-bg transition-colors shadow-2xs"
          >
            <Microscope className="h-4 w-4 text-brand-primary" />
            Radiology & Imaging (RIS)
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Total Test Orders</span>
            <FlaskConical className="h-4 w-4 text-brand-text-secondary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-text">{orders.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Today across all OPD/IPD/ER</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">Pending Collection</span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-600">{pendingCollection}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Phlebotomy room queue</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">In Processing / Analyzer</span>
            <Microscope className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-blue-600">{inProcessing}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Biochemistry & Hematology</p>
        </div>

        <div className="rounded-xl border border-red-200 bg-red-50/40 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-red-800">Critical Panic Values</span>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-red-600">{criticalOrders.length}</p>
          <p className="mt-1 text-xs text-red-700 font-medium">Troponin-T high (ICU Bed 01)</p>
        </div>
      </div>

      {/* Main Work Area: Order Queue & Test Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Test Requisitions (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by UHID, patient name, barcode, requisition..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-brand-border pl-9 pr-3 py-2 text-xs focus:border-brand-primary focus:outline-hidden"
                />
              </div>

              <select
                aria-label="Filter by department"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="rounded-lg border border-brand-border bg-white px-3 py-2 text-xs text-brand-text focus:border-brand-primary focus:outline-hidden"
              >
                <option value="all">All Departments</option>
                <option value="Biochemistry">Biochemistry</option>
                <option value="Hematology">Hematology</option>
                <option value="Clinical Pathology">Clinical Pathology</option>
              </select>

              <select
                aria-label="Filter by test status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-brand-border bg-white px-3 py-2 text-xs text-brand-text focus:border-brand-primary focus:outline-hidden"
              >
                <option value="all">All Statuses</option>
                <option value="ordered">Ordered</option>
                <option value="sample-collected">Sample Collected</option>
                <option value="analyzing">Analyzing</option>
                <option value="completed">Completed</option>
                <option value="verified">Verified</option>
              </select>
            </div>
          </div>

          {/* List of Orders */}
          <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
            <div className="border-b border-brand-border bg-brand-light/30 px-5 py-3 flex items-center justify-between">
              <span className="font-bold text-xs text-brand-text">Laboratory Worklist ({filteredOrders.length})</span>
              <span className="text-xs text-brand-text-secondary">Click row to review parameters</span>
            </div>

            <div className="divide-y divide-brand-border">
              {filteredOrders.map((ord) => {
                const isSelected = selectedOrder?.id === ord.id;
                return (
                  <div
                    key={ord.id}
                    onClick={() => setSelectedOrder(ord)}
                    className={`p-4 transition-colors cursor-pointer ${
                      isSelected ? 'bg-brand-light/40 border-l-4 border-l-brand-primary' : 'hover:bg-brand-bg/50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-brand-text">{ord.patientName}</span>
                          <span className="font-mono text-xs text-brand-text-secondary">({ord.uhid})</span>
                          {ord.criticalFlag && (
                            <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700 animate-pulse">
                              CRITICAL
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-semibold text-brand-primary mt-1">{ord.testName}</p>
                        <p className="text-[11px] text-brand-text-secondary mt-0.5">
                          {ord.department} • Specimen: <span className="font-medium text-slate-700">{ord.specimen}</span>
                        </p>
                      </div>

                      <div className="text-right">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${
                            ord.status === 'verified'
                              ? 'bg-emerald-100 text-emerald-800'
                              : ord.status === 'completed'
                              ? 'bg-blue-100 text-blue-800'
                              : ord.status === 'analyzing'
                              ? 'bg-purple-100 text-purple-800'
                              : ord.status === 'sample-collected'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {ord.status}
                        </span>
                        <div className="mt-1 flex items-center justify-end gap-1 text-[11px] font-mono text-slate-500">
                          <Barcode className="h-3 w-3" />
                          <span>{ord.barcode}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Selected Order Parameters & Verification (5 cols) */}
        <div className="lg:col-span-5">
          {selectedOrder ? (
            <div className="rounded-xl border border-brand-border bg-white shadow-xs p-5 space-y-5 sticky top-20">
              <div className="border-b border-brand-border pb-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-brand-primary">
                    {selectedOrder.requisitionNumber}
                  </span>
                  <span className="text-xs text-brand-text-secondary">{selectedOrder.orderedAt}</span>
                </div>
                <h3 className="font-bold text-lg text-brand-text mt-1">{selectedOrder.testName}</h3>
                <p className="text-xs text-brand-text-secondary">Ordered by: {selectedOrder.orderedByDoctor}</p>
              </div>

              {/* Patient Banner */}
              <div className="rounded-lg bg-brand-bg p-3 border border-brand-border text-xs flex justify-between items-center">
                <div>
                  <p className="font-bold text-brand-text">{selectedOrder.patientName}</p>
                  <p className="text-brand-text-secondary font-mono">{selectedOrder.uhid}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs bg-white px-2 py-1 rounded border border-brand-border text-slate-700">
                    {selectedOrder.barcode}
                  </span>
                </div>
              </div>

              {/* Observed Test Parameters Table */}
              <div>
                <h4 className="font-semibold text-xs text-brand-text uppercase tracking-wider mb-2">
                  Test Results & Reference Ranges
                </h4>
                <div className="rounded-lg border border-brand-border overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-xs">
                    <thead className="bg-slate-50 border-b border-brand-border text-brand-text-secondary font-semibold">
                      <tr>
                        <th className="py-2 px-3">Parameter</th>
                        <th className="py-2 px-3">Result</th>
                        <th className="py-2 px-3">Ref Range</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border">
                      {selectedOrder.parameters.map((p) => (
                        <tr key={p.id} className={p.isAbnormal ? 'bg-red-50/60' : ''}>
                          <td className="py-2.5 px-3">
                            <span className="font-medium text-brand-text">{p.name}</span>
                            <span className="text-[10px] text-slate-400 block">{p.unit}</span>
                          </td>
                          <td className="py-2.5 px-3 font-mono font-bold">
                            {p.observedValue ? (
                              <span className={p.isAbnormal ? 'text-red-700 font-extrabold' : 'text-brand-text'}>
                                {p.observedValue} {p.isAbnormal && '▲'}
                              </span>
                            ) : (
                              <span className="text-slate-400 italic">Pending</span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-[11px] text-slate-500 font-mono">
                            {p.referenceRange}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pathologist Verification Notes */}
              {selectedOrder.pathologistNotes && (
                <div className="rounded-lg bg-amber-50 p-3 border border-amber-200 text-xs">
                  <p className="font-bold text-amber-900">Pathologist Clinical Interpretation:</p>
                  <p className="text-amber-800 mt-1">{selectedOrder.pathologistNotes}</p>
                </div>
              )}

              {/* Action Buttons based on status */}
              <div className="pt-2 border-t border-brand-border space-y-2">
                {selectedOrder.status === 'ordered' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'sample-collected')}
                    className="w-full rounded-lg bg-amber-600 text-white py-2 text-xs font-semibold hover:bg-amber-700 shadow-2xs"
                  >
                    Mark Specimen Collected (Barcode: {selectedOrder.barcode})
                  </button>
                )}

                {selectedOrder.status === 'sample-collected' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'analyzing')}
                    className="w-full rounded-lg bg-purple-600 text-white py-2 text-xs font-semibold hover:bg-purple-700 shadow-2xs"
                  >
                    Transfer to Analyzer (Run Assay)
                  </button>
                )}

                {selectedOrder.status === 'analyzing' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'completed')}
                    className="w-full rounded-lg bg-blue-600 text-white py-2 text-xs font-semibold hover:bg-blue-700 shadow-2xs"
                  >
                    Import Results from Analyzer
                  </button>
                )}

                {selectedOrder.status === 'completed' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'verified')}
                    className="w-full rounded-lg bg-brand-primary text-white py-2 text-xs font-semibold hover:bg-brand-primary-dark shadow-2xs flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Verify & Release Digital Report (e-Sign)
                  </button>
                )}

                {selectedOrder.status === 'verified' && (
                  <div className="rounded-lg bg-emerald-50 p-3 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div>
                      <p className="font-bold">Verified by {selectedOrder.verifiedBy}</p>
                      <p className="text-[11px] text-emerald-700">Released to Doctor Desk & Patient Portal at {selectedOrder.verifiedAt}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-brand-border bg-white p-8 text-center text-brand-text-secondary text-xs">
              Select a test requisition to inspect findings and sign off results.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
