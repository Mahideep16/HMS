'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { BedDouble } from 'lucide-react';
import type { BedStatus } from '@/lib/types';

interface BedAvailabilityProps {
  wards: BedStatus[];
}

export function BedAvailability({ wards }: BedAvailabilityProps) {
  const totalBeds = wards.reduce((sum, w) => sum + w.total, 0);
  const totalOccupied = wards.reduce((sum, w) => sum + w.occupied, 0);
  const totalAvailable = wards.reduce((sum, w) => sum + w.available, 0);
  const totalMaintenance = wards.reduce((sum, w) => sum + w.maintenance, 0);
  const overallOccupancy = Math.round((totalOccupied / totalBeds) * 100);

  return (
    <Card
      title="Bed Availability & Census"
      subtitle="Live inpatient ward occupancy (100–200 Bed Capacity)"
      action={
        <div className="flex items-center gap-1.5 rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-dark">
          <span className="h-2 w-2 rounded-full bg-brand-primary" />
          <span>{totalAvailable} Available</span>
        </div>
      }
      className="h-full"
    >
      {/* High-level summary badges */}
      <div className="grid grid-cols-3 gap-2 border-b border-brand-border pb-3.5 mb-4 text-center">
        <div className="rounded-lg bg-brand-light/60 p-2 border border-brand-border/60">
          <p className="text-xs text-brand-text-secondary">Total Capacity</p>
          <p className="text-base font-bold text-brand-text">{totalBeds} Beds</p>
        </div>
        <div className="rounded-lg bg-emerald-50 p-2 border border-emerald-100">
          <p className="text-xs text-emerald-800">Occupied</p>
          <p className="text-base font-bold text-emerald-900">{totalOccupied} ({overallOccupancy}%)</p>
        </div>
        <div className="rounded-lg bg-blue-50 p-2 border border-blue-100">
          <p className="text-xs text-blue-800">Available</p>
          <p className="text-base font-bold text-blue-900">{totalAvailable} Vacant</p>
        </div>
      </div>

      {/* Ward Cards List */}
      <div className="space-y-3">
        {wards.map((ward) => {
          const occupancyRate = Math.round((ward.occupied / ward.total) * 100);
          const isHighOccupancy = occupancyRate >= 80;

          return (
            <div
              key={ward.ward}
              className="rounded-lg border border-brand-border p-3 hover:border-brand-primary/40 transition-colors"
            >
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-brand-text">
                  <BedDouble className="h-4 w-4 text-brand-primary" />
                  <span>{ward.ward}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brand-text-secondary">
                    {ward.occupied} / {ward.total} Occupied
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.2 text-[10px] font-bold ${
                      isHighOccupancy
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {occupancyRate}%
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-2 h-2 w-full rounded-full bg-brand-light overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isHighOccupancy ? 'bg-amber-500' : 'bg-brand-primary'
                  }`}
                  style={{ width: `${occupancyRate}%` }}
                />
              </div>

              {/* Breakdown numbers */}
              <div className="mt-2 flex items-center justify-between text-[11px] text-brand-text-secondary">
                <span className="text-emerald-700 font-medium">
                  {ward.available} Beds Vacant
                </span>
                {ward.maintenance > 0 && (
                  <span className="text-brand-text-secondary">
                    {ward.maintenance} in sanitization / cleaning
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 border-t border-brand-border/60 pt-3 text-right">
        <button
          type="button"
          onClick={() => alert('IPD Admission & Bed Allocation is scheduled for Phase 2 implementation.')}
          className="text-xs font-medium text-brand-primary hover:underline"
        >
          Open IPD Ward Matrix →
        </button>
      </div>
    </Card>
  );
}
