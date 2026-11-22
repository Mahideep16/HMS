'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Clock } from 'lucide-react';
import type { WaitingPatient } from '@/lib/types';

interface WaitingPatientsProps {
  patients: WaitingPatient[];
}

export function WaitingPatients({ patients }: WaitingPatientsProps) {
  const getPriorityBadge = (priority: WaitingPatient['priority']) => {
    switch (priority) {
      case 'emergency':
        return <Badge variant="danger">Emergency</Badge>;
      case 'urgent':
        return <Badge variant="warning">Urgent</Badge>;
      case 'normal':
      default:
        return <Badge variant="default">Routine</Badge>;
    }
  };

  return (
    <Card
      title="Waiting Patients"
      subtitle="Live OPD triage queue & waiting room status"
      action={
        <div className="flex items-center gap-1 text-xs text-brand-text-secondary">
          <Clock className="h-3.5 w-3.5 text-brand-primary" />
          <span>Avg Wait: ~18m</span>
        </div>
      }
      className="h-full"
    >
      <div className="divide-y divide-brand-border/60">
        {patients.map((patient) => {
          const isEmergency = patient.priority === 'emergency';

          return (
            <div
              key={patient.id}
              className={`py-3 flex items-center justify-between gap-3 ${
                isEmergency ? 'bg-red-50/50 -mx-3 px-3 rounded-lg' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Token Box */}
                <div
                  className={`flex h-10 w-11 flex-col items-center justify-center rounded-lg font-mono font-bold text-xs ${
                    isEmergency
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-brand-light text-brand-primary border border-brand-border'
                  }`}
                >
                  <span className="text-[9px] uppercase tracking-tighter opacity-80 leading-none">
                    Token
                  </span>
                  <span className="leading-tight">{patient.tokenNumber}</span>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-xs sm:text-sm font-semibold text-brand-text">
                      {patient.name}
                    </p>
                    {getPriorityBadge(patient.priority)}
                  </div>
                  <p className="text-[11px] text-brand-text-secondary">
                    {patient.department}
                  </p>
                </div>
              </div>

              {/* Wait Time Indicator */}
              <div className="text-right flex-shrink-0">
                <span className="inline-flex items-center gap-1 rounded bg-brand-bg px-2 py-0.5 text-xs font-medium text-brand-text border border-brand-border/60">
                  <Clock className="h-3 w-3 text-brand-text-secondary" />
                  {patient.waitTime}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 border-t border-brand-border/60 pt-3 flex items-center justify-between text-xs text-brand-text-secondary">
        <span>Triage Queue Display Sync: Online</span>
        <Link
          href="/dashboard/doctor"
          className="font-medium text-brand-primary hover:underline"
        >
          Call Next Patient →
        </Link>
      </div>
    </Card>
  );
}
