'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Clock } from 'lucide-react';
import type { LabReport } from '@/lib/types';

interface PendingLabReportsProps {
  reports: LabReport[];
}

export function PendingLabReports({ reports }: PendingLabReportsProps) {
  const getPriorityBadge = (priority: LabReport['priority']) => {
    switch (priority) {
      case 'critical':
        return <Badge variant="danger">STAT / Critical</Badge>;
      case 'urgent':
        return <Badge variant="warning">Urgent</Badge>;
      case 'normal':
      default:
        return <Badge variant="default">Routine</Badge>;
    }
  };

  const getStatusBadge = (status: LabReport['status']) => {
    switch (status) {
      case 'in-progress':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
            Analyzing
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Ready
          </span>
        );
      case 'pending':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
            Sample In Lab
          </span>
        );
    }
  };

  return (
    <Card
      title="Pending Diagnostic Reports"
      subtitle="Pathology and Radiology orders awaiting clinical sign-off"
      action={
        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
          {reports.length} Awaiting Review
        </span>
      }
      className="h-full"
    >
      <div className="divide-y divide-brand-border/60">
        {reports.map((report) => (
          <div key={report.id} className="py-3 space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-xs sm:text-sm text-brand-text">
                  {report.testName}
                </span>
                {getPriorityBadge(report.priority)}
              </div>
              <div>{getStatusBadge(report.status)}</div>
            </div>

            <div className="flex flex-wrap items-center justify-between text-[11px] text-brand-text-secondary">
              <div className="flex items-center gap-2">
                <span className="font-medium text-brand-dark">
                  {report.patientName}
                </span>
                <span>•</span>
                <span>Ref: {report.requestedBy}</span>
              </div>
              <div className="flex items-center gap-1 font-mono">
                <Clock className="h-3 w-3 text-brand-text-secondary" />
                <span>Ordered: {report.requestedAt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-brand-border/60 pt-3 flex items-center justify-between text-xs text-brand-text-secondary">
        <span>Integrated with LIS Analyzer Equipment</span>
        <button
          type="button"
          onClick={() => alert('Full Laboratory Information System (LIS) will be enabled in Phase 2 module.')}
          className="font-medium text-brand-primary hover:underline"
        >
          Open Laboratory Worklist →
        </button>
      </div>
    </Card>
  );
}
