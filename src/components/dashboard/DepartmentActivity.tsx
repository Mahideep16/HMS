'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Activity, ArrowUpRight } from 'lucide-react';
import type { DepartmentActivity as DeptType } from '@/lib/types';

interface DepartmentActivityProps {
  departments: DeptType[];
}

export function DepartmentActivity({ departments }: DepartmentActivityProps) {
  const maxPatients = Math.max(...departments.map((d) => d.patientsToday), 1);

  return (
    <Card
      title="Department-wise Patient Activity"
      subtitle="Today's OPD footfall and consultation volume"
      action={
        <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
          5 Specialities Active
        </span>
      }
      className="h-full"
    >
      <div className="space-y-4 mt-2">
        {departments.map((dept) => {
          const percentage = Math.round((dept.patientsToday / maxPatients) * 100);

          return (
            <div key={dept.department} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-brand-text">
                    {dept.department}
                  </span>
                  <span className="text-[11px] text-brand-text-secondary">
                    ({dept.appointmentsToday} booked)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-brand-text-secondary hidden sm:inline">
                    Occupancy: {dept.occupancy}%
                  </span>
                  <span className="font-bold text-brand-dark">
                    {dept.patientsToday} <span className="text-[11px] font-normal text-brand-text-secondary">pts</span>
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2.5 w-full rounded-full bg-brand-light overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand-primary transition-all duration-500 ease-out"
                  style={{ width: `${percentage}%` }}
                  role="progressbar"
                  aria-valuenow={dept.patientsToday}
                  aria-valuemin={0}
                  aria-valuemax={maxPatients}
                  aria-label={`${dept.department} patients today`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 rounded-lg border border-brand-border bg-brand-bg/50 p-3 flex items-center justify-between text-xs text-brand-text-secondary">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-brand-primary" />
          <span>General Medicine has the highest triage load today</span>
        </div>
        <button
          type="button"
          onClick={() => alert('Full OPD department roster will be available in Doctor & Staff module.')}
          className="text-brand-primary font-medium hover:underline inline-flex items-center gap-0.5"
        >
          View staff roster <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>
    </Card>
  );
}
