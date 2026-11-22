'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  Wrench,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Search,
  Plus,
  ShieldCheck,
  Building,
  UserCheck,
  Calendar,
  Activity,
  Cpu,
} from 'lucide-react';
import {
  getStoredStaff,
  getStoredEquipment,
  updateEquipmentStatus,
} from '@/lib/staff-service';
import type { StaffMember, BiomedicalEquipment } from '@/lib/staff-types';

export default function StaffManagementPage() {
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [equipmentList, setEquipmentList] = useState<BiomedicalEquipment[]>([]);
  const [activeTab, setActiveTab] = useState<'staff' | 'biomedical' | 'incentives'>('staff');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    setStaffList(getStoredStaff());
    setEquipmentList(getStoredEquipment());
  }, []);

  const handleCalibrate = (id: string) => {
    updateEquipmentStatus(id, 'operational');
    setEquipmentList(getStoredEquipment());
    alert('Biomedical equipment calibrated and certified operational for 6 months!');
  };

  const filteredStaff = staffList.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.employeeCode.toLowerCase().includes(search.toLowerCase()) ||
      s.department.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'all' || s.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const presentCount = staffList.filter((s) => s.attendanceToday === 'present').length;
  const calibrationDueCount = equipmentList.filter((e) => e.status === 'calibration-due').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
              Hospital Operations & Infrastructure
            </span>
            <span className="text-xs text-brand-text-secondary">NABH HR & BME Standards</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text mt-1">
            Staff Directory & Biomedical Assets
          </h1>
          <p className="text-sm text-brand-text-secondary">
            Employee duty rosters, biometric attendance, critical biomedical equipment calibration & preventive maintenance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => alert('Biometric Sync: 142 staff attendance punches downloaded from ZKTeco reader.')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-brand-text border border-brand-border hover:bg-brand-bg transition-colors shadow-2xs"
          >
            <UserCheck className="h-4 w-4 text-brand-primary" />
            Sync Biometric Reader
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-brand-text-secondary">Total Hospital Staff</p>
          <p className="mt-2 text-2xl font-bold text-brand-text">{staffList.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Doctors, Nurses, Allied & Tech</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-text-secondary">On-Duty / Present</span>
            <CheckCircle2 className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 text-2xl font-bold text-brand-primary">{presentCount}</p>
          <p className="mt-1 text-xs text-brand-primary font-medium">100% active shift roster</p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-brand-text-secondary">Biomedical Assets</p>
          <p className="mt-2 text-2xl font-bold text-brand-text">{equipmentList.length}</p>
          <p className="mt-1 text-xs text-brand-text-secondary">Ventilators, Monitors & Scanners</p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-amber-800">Calibration Action Required</span>
            <AlertTriangle className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-700">{calibrationDueCount}</p>
          <p className="mt-1 text-xs text-amber-700 font-medium">CT Scanner due for QA check</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-brand-border">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('staff')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 text-sm font-medium transition-colors ${
              activeTab === 'staff'
                ? 'border-brand-primary text-brand-primary font-semibold'
                : 'border-transparent text-brand-text-secondary hover:border-brand-border hover:text-brand-text'
            }`}
          >
            <Users className="h-4 w-4" />
            Staff Master Directory & Attendance ({staffList.length})
          </button>
          <button
            onClick={() => setActiveTab('biomedical')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 text-sm font-medium transition-colors ${
              activeTab === 'biomedical'
                ? 'border-brand-primary text-brand-primary font-semibold'
                : 'border-transparent text-brand-text-secondary hover:border-brand-border hover:text-brand-text'
            }`}
          >
            <Cpu className="h-4 w-4" />
            Biomedical Equipment & Calibration ({equipmentList.length})
          </button>
          <button
            onClick={() => setActiveTab('incentives')}
            className={`flex items-center gap-2 border-b-2 py-3 px-1 text-sm font-medium transition-colors ${
              activeTab === 'incentives'
                ? 'border-brand-primary text-brand-primary font-semibold'
                : 'border-transparent text-brand-text-secondary hover:border-brand-border hover:text-brand-text'
            }`}
          >
            <Activity className="h-4 w-4" />
            Salaries & Therapy Incentives
          </button>
        </nav>
      </div>

      {/* TAB 1: STAFF DIRECTORY */}
      {activeTab === 'staff' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search staff by name, employee code, department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-brand-border pl-9 pr-3 py-2 text-xs focus:border-brand-primary focus:outline-hidden"
              />
            </div>
            <select
              aria-label="Filter by role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-lg border border-brand-border bg-white px-3 py-2 text-xs text-brand-text focus:border-brand-primary focus:outline-hidden"
            >
              <option value="all">All Roles</option>
              <option value="Doctor">Doctors</option>
              <option value="Nurse">Nursing Staff</option>
              <option value="Pharmacist">Pharmacy</option>
              <option value="Lab Technician">Laboratory Technologists</option>
              <option value="Biomedical Engineer">Biomedical Engineering</option>
            </select>
          </div>

          <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
            <div className="border-b border-brand-border bg-brand-light/30 px-5 py-3 flex items-center justify-between">
              <span className="font-bold text-xs text-brand-text">Active Hospital Personnel</span>
              <span className="text-xs text-brand-text-secondary">Shift Rosters & Biometric Punch</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="bg-slate-50 border-b border-brand-border text-brand-text-secondary">
                  <tr>
                    <th className="py-2.5 px-4">Employee</th>
                    <th className="py-2.5 px-4">Department & Role</th>
                    <th className="py-2.5 px-4">Designation</th>
                    <th className="py-2.5 px-4">Allocated Station</th>
                    <th className="py-2.5 px-4">Shift & Check-In</th>
                    <th className="py-2.5 px-4 text-right">Attendance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filteredStaff.map((stf) => (
                    <tr key={stf.id} className="hover:bg-brand-bg/40">
                      <td className="py-3 px-4">
                        <strong className="text-brand-text">{stf.name}</strong>
                        <span className="block font-mono text-[10px] text-slate-400">{stf.employeeCode}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-medium text-brand-text">{stf.department}</span>
                        <span className="block text-[10px] text-slate-500">{stf.role}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{stf.designation}</td>
                      <td className="py-3 px-4 font-medium text-brand-primary">{stf.allocatedWardOrOPD}</td>
                      <td className="py-3 px-4">
                        <span className="font-semibold text-brand-text">{stf.shift}</span>
                        <span className="block text-[10px] text-slate-400">Punch: {stf.checkInTime}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          Present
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

      {/* TAB 2: BIOMEDICAL ASSETS */}
      {activeTab === 'biomedical' && (
        <div className="rounded-xl border border-brand-border bg-white shadow-xs overflow-hidden">
          <div className="border-b border-brand-border bg-brand-light/30 px-5 py-3 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-xs text-brand-text">Biomedical Equipment Master Register</h3>
              <p className="text-[11px] text-brand-text-secondary">Preventive maintenance, AERB compliance & calibration log</p>
            </div>
            <button
              onClick={() => alert('New equipment asset tagging modal opened')}
              className="rounded-lg bg-brand-primary text-white px-3 py-1.5 text-xs font-semibold hover:bg-brand-primary-dark shadow-2xs"
            >
              + Register Asset
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead className="bg-slate-50 border-b border-brand-border text-brand-text-secondary">
                <tr>
                  <th className="py-2.5 px-4">Asset Tag & Device</th>
                  <th className="py-2.5 px-4">Manufacturer & Model</th>
                  <th className="py-2.5 px-4">Location</th>
                  <th className="py-2.5 px-4">Last Calibration</th>
                  <th className="py-2.5 px-4">Next Due</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {equipmentList.map((eq) => (
                  <tr key={eq.id} className={eq.status === 'calibration-due' ? 'bg-amber-50/50' : 'hover:bg-brand-bg/40'}>
                    <td className="py-3 px-4">
                      <strong className="text-brand-text">{eq.name}</strong>
                      <span className="block font-mono text-[10px] text-brand-primary font-bold">{eq.assetTag}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-slate-700">{eq.manufacturer}</span>
                      <span className="block text-[10px] text-slate-400 font-mono">{eq.model} (SN: {eq.serialNumber})</span>
                    </td>
                    <td className="py-3 px-4 font-medium text-brand-text">{eq.wardOrLocation}</td>
                    <td className="py-3 px-4 font-mono text-slate-600">{eq.lastCalibrationDate}</td>
                    <td className="py-3 px-4 font-mono font-bold">
                      <span className={eq.status === 'calibration-due' ? 'text-amber-700' : 'text-brand-text'}>
                        {eq.nextCalibrationDue}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {eq.status === 'operational' ? (
                        <span className="rounded bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                          Operational
                        </span>
                      ) : (
                        <span className="rounded bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-bold animate-pulse">
                          Calibration Due
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {eq.status === 'calibration-due' ? (
                        <button
                          onClick={() => handleCalibrate(eq.id)}
                          className="rounded bg-brand-primary text-white px-2.5 py-1 text-xs font-semibold hover:bg-brand-primary-dark"
                        >
                          Calibrate & Certify
                        </button>
                      ) : (
                        <span className="text-emerald-700 font-semibold">Certified ✓</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SALARIES & THERAPY INCENTIVES (Frames 812s-839s) */}
      {activeTab === 'incentives' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-brand-border bg-white p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                  Payroll & Performance Incentives
                </span>
                <span className="text-xs text-brand-text-secondary font-mono">Current Cycle: November 2026</span>
              </div>
              <h2 className="text-lg font-bold text-brand-text mt-1">
                Staff Attendance, Salaries & Panchakarma Incentives
              </h2>
              <p className="text-xs text-brand-text-secondary">
                Automatic calculation of base monthly remuneration, biometric attendance ratio, and per-procedure clinical incentive bonuses.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Monthly payroll disbursement initiated via RazorpayX / Direct Bank API!')}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 shadow-xs"
              >
                Disburse Monthly Salaries
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                name: 'Dr. Suresh Mehta',
                role: 'Senior Consultant (MS Ayu)',
                code: 'VAR-DOC-001',
                baseSalary: 110000,
                attendance: '26/26 Days (100%)',
                procedures: '42 Ksharasutra Surgeries',
                incentive: 16800,
                netPay: 126800,
              },
              {
                name: 'Dr. Ananya Gupta',
                role: 'Panchakarma & Spine Specialist',
                code: 'VAR-DOC-002',
                baseSalary: 95000,
                attendance: '25/26 Days (96%)',
                procedures: '58 Janu Basti & Kati Basti',
                incentive: 14500,
                netPay: 109500,
              },
              {
                name: 'Sister Priya Nair',
                role: 'Head Panchakarma Therapist',
                code: 'VAR-THR-001',
                baseSalary: 38000,
                attendance: '26/26 Days (100%)',
                procedures: '76 Abhyanga & Shirodhara',
                incentive: 11400,
                netPay: 49400,
              },
              {
                name: 'Ramesh Babu',
                role: 'Therapist - Male Panchakarma Ward',
                code: 'VAR-THR-002',
                baseSalary: 32000,
                attendance: '24/26 Days (92%)',
                procedures: '54 Vamana & Virechana sessions',
                incentive: 8100,
                netPay: 40100,
              },
            ].map((staff) => (
              <div
                key={staff.code}
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-xs space-y-4 hover:border-emerald-500 transition-colors"
              >
                <div className="flex items-start justify-between border-b border-brand-border pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-brand-text">{staff.name}</h3>
                    <p className="text-xs text-brand-text-secondary">{staff.role}</p>
                    <span className="font-mono text-[10px] text-emerald-700 font-bold">{staff.code}</span>
                  </div>
                  <span className="rounded bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 border border-emerald-200">
                    Verified
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-brand-text-secondary">Base Fixed Salary:</span>
                    <span className="font-semibold text-brand-text">₹{staff.baseSalary.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text-secondary">Biometric Attendance:</span>
                    <span className="font-semibold text-emerald-700">{staff.attendance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text-secondary">Procedures Logged:</span>
                    <span className="font-semibold text-brand-text">{staff.procedures}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-bold bg-emerald-50 p-2 rounded-lg">
                    <span>Therapy Incentive Bonus:</span>
                    <span>+ ₹{staff.incentive.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="border-t border-brand-border pt-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-brand-text-secondary uppercase tracking-wider font-semibold">Net Disbursed Take-Home</p>
                    <p className="text-lg font-extrabold text-emerald-800">₹{staff.netPay.toLocaleString('en-IN')}</p>
                  </div>
                  <button
                    onClick={() => alert(`Payslip generated for ${staff.name} (Ref: PAY-${staff.code}-NOV26)`)}
                    className="text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200"
                  >
                    Generate Voucher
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
