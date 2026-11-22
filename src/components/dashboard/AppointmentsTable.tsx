'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Calendar, Clock, Search } from 'lucide-react';
import type { Appointment } from '@/lib/types';

interface AppointmentsTableProps {
  appointments: Appointment[];
}

export function AppointmentsTable({ appointments }: AppointmentsTableProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = appointments.filter((apt) => {
    const matchesStatus = filterStatus === 'all' || apt.status === filterStatus;
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.department.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: Appointment['status']) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'in-progress':
        return <Badge variant="warning">In Consultation</Badge>;
      case 'scheduled':
        return <Badge variant="info">Scheduled</Badge>;
      case 'cancelled':
        return <Badge variant="danger">Cancelled</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  return (
    <Card
      title="Upcoming Appointments"
      subtitle="Scheduled outpatient visits and specialty consultations"
      action={
        <div className="flex items-center gap-2">
          {/* Quick status filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-lg border border-brand-border bg-white px-2.5 py-1 text-xs font-medium text-brand-text focus-ring shadow-xs cursor-pointer"
            aria-label="Filter appointments by status"
          >
            <option value="all">All Statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="in-progress">In Consultation</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      }
      className="h-full"
    >
      {/* Quick search input */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-brand-text-secondary" />
          <input
            type="text"
            placeholder="Filter patient or doctor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-md border border-brand-border bg-brand-bg/40 py-1 pl-8 pr-3 text-xs text-brand-text placeholder:text-brand-text-secondary focus:bg-white focus-ring"
          />
        </div>
        <span className="text-xs text-brand-text-secondary">
          Showing {filtered.length} of {appointments.length} appointments
        </span>
      </div>

      {/* Responsive table wrapper */}
      <div className="overflow-x-auto rounded-lg border border-brand-border">
        <table className="w-full min-w-[640px] text-left text-xs border-collapse">
          <thead className="bg-brand-light/70 text-brand-dark uppercase tracking-wider text-[11px] font-semibold border-b border-brand-border">
            <tr>
              <th scope="col" className="px-3.5 py-2.5">
                Patient Name
              </th>
              <th scope="col" className="px-3.5 py-2.5">
                Specialist / Doctor
              </th>
              <th scope="col" className="px-3.5 py-2.5">
                Department
              </th>
              <th scope="col" className="px-3.5 py-2.5">
                Time
              </th>
              <th scope="col" className="px-3.5 py-2.5">
                Type
              </th>
              <th scope="col" className="px-3.5 py-2.5 text-right">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border/60 bg-white">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-brand-text-secondary">
                  No appointments match the selected filter.
                </td>
              </tr>
            ) : (
              filtered.map((apt) => (
                <tr
                  key={apt.id}
                  className="hover:bg-brand-bg/60 transition-colors"
                >
                  <td className="px-3.5 py-2.5 font-medium text-brand-text whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-brand-light flex items-center justify-center text-brand-primary font-bold text-[10px]">
                        {apt.patientName[0]}
                      </div>
                      <span>{apt.patientName}</span>
                    </div>
                  </td>
                  <td className="px-3.5 py-2.5 text-brand-text whitespace-nowrap">
                    {apt.doctorName}
                  </td>
                  <td className="px-3.5 py-2.5 text-brand-text-secondary whitespace-nowrap">
                    {apt.department}
                  </td>
                  <td className="px-3.5 py-2.5 text-brand-text whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 font-mono text-xs">
                      <Clock className="h-3 w-3 text-brand-text-secondary" />
                      {apt.time}
                    </div>
                  </td>
                  <td className="px-3.5 py-2.5 text-brand-text-secondary whitespace-nowrap">
                    <span className="rounded bg-brand-light/70 px-1.5 py-0.5 text-[10px] font-medium text-brand-dark">
                      {apt.type}
                    </span>
                  </td>
                  <td className="px-3.5 py-2.5 text-right whitespace-nowrap">
                    {getStatusBadge(apt.status)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-brand-text-secondary">
        <span>Token sync live with Doctor OPD Desks</span>
        <Link
          href="/dashboard/appointments"
          className="font-medium text-brand-primary hover:underline"
        >
          Manage Full Calendar →
        </Link>
      </div>
    </Card>
  );
}
