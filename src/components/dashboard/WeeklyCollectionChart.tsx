'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { TrendingUp } from 'lucide-react';
import type { CollectionData } from '@/lib/types';

interface WeeklyCollectionChartProps {
  data: CollectionData[];
}

export function WeeklyCollectionChart({ data }: WeeklyCollectionChartProps) {
  const [filterPeriod, setFilterPeriod] = useState<'thisWeek' | 'lastWeek' | 'thisMonth'>('thisWeek');

  // Multiplier for demo filter toggling
  const multiplier = filterPeriod === 'lastWeek' ? 0.92 : filterPeriod === 'thisMonth' ? 3.8 : 1.0;

  const chartData = data.map((item) => ({
    ...item,
    amount: Math.round(item.amount * multiplier),
  }));

  const maxAmount = Math.max(...chartData.map((d) => d.amount), 1);
  const totalAmount = chartData.reduce((acc, curr) => acc + curr.amount, 0);

  const formatCurrency = (amt: number) => {
    return '₹' + amt.toLocaleString('en-IN');
  };

  return (
    <Card
      title="Weekly Collection Overview"
      subtitle="Total billing revenue across OPD, IPD, and Pharmacy"
      action={
        <div className="flex items-center gap-2">
          <label htmlFor="period-select" className="sr-only">
            Select period
          </label>
          <div className="relative">
            <select
              id="period-select"
              value={filterPeriod}
              onChange={(e) => setFilterPeriod(e.target.value as any)}
              className="rounded-lg border border-brand-border bg-white px-2.5 py-1 text-xs font-medium text-brand-text focus-ring shadow-xs cursor-pointer"
            >
              <option value="thisWeek">This Week</option>
              <option value="lastWeek">Last Week</option>
              <option value="thisMonth">This Month</option>
            </select>
          </div>
        </div>
      }
      className="h-full"
    >
      {/* Overview Metric Row */}
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-brand-border pb-4">
        <div>
          <span className="text-xs font-medium text-brand-text-secondary">
            Aggregate Net Collection
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-brand-text">
              {formatCurrency(totalAmount)}
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
              <TrendingUp className="h-3 w-3" />
              +14.2% vs target
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-brand-text-secondary">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-xs bg-brand-primary" />
            <span>Daily Cash & Insurance</span>
          </div>
        </div>
      </div>

      {/* Bar Chart Visualization */}
      <div className="mt-4 flex h-52 items-end justify-between gap-2 sm:gap-4 px-2">
        {chartData.map((item) => {
          const heightPercent = Math.max(12, Math.round((item.amount / maxAmount) * 100));

          return (
            <div
              key={item.day}
              className="group relative flex flex-1 flex-col items-center justify-end h-full"
            >
              {/* Tooltip on Hover */}
              <div className="pointer-events-none absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-dark text-white text-[11px] font-medium py-1 px-2 rounded shadow-md whitespace-nowrap z-10">
                {formatCurrency(item.amount)}
              </div>

              {/* Bar */}
              <div className="w-full max-w-[42px] rounded-t-md bg-brand-light/70 overflow-hidden flex flex-col justify-end transition-all group-hover:bg-brand-light">
                <div
                  style={{ height: `${heightPercent}%` }}
                  className="w-full rounded-t-md bg-brand-primary group-hover:bg-brand-dark transition-all duration-300 relative"
                >
                  {/* Subtle top cap */}
                  <div className="h-1 w-full bg-emerald-300 opacity-80" />
                </div>
              </div>

              {/* Day Label */}
              <span className="mt-2 text-xs font-medium text-brand-text-secondary group-hover:text-brand-text">
                {item.day}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-4 flex items-center justify-between border-t border-brand-border/60 pt-3 text-[11px] text-brand-text-secondary">
        <span>Average Daily Collection: ₹1,28,000</span>
        <span className="font-medium text-brand-primary">Audited Daily at 23:59 IST</span>
      </div>
    </Card>
  );
}
