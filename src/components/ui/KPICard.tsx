'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface KPICardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  trendPercentage: number;
  trendLabel?: string;
  className?: string;
}

const trendConfig = {
  up: {
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-50',
    prefix: '+',
  },
  down: {
    icon: TrendingDown,
    color: 'text-red-600',
    bg: 'bg-red-50',
    prefix: '-',
  },
  neutral: {
    icon: Minus,
    color: 'text-brand-text-secondary',
    bg: 'bg-gray-50',
    prefix: '',
  },
} as const;

export function KPICard({
  icon: Icon,
  label,
  value,
  trend,
  trendPercentage,
  trendLabel,
  className = '',
}: KPICardProps) {
  const trendInfo = trendConfig[trend];
  const TrendIcon = trendInfo.icon;

  return (
    <div
      className={`rounded-xl border border-brand-border bg-white p-5 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="rounded-lg bg-brand-light p-2.5">
          <Icon className="h-5 w-5 text-brand-primary" aria-hidden="true" />
        </div>
        <div
          className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${trendInfo.bg} ${trendInfo.color}`}
        >
          <TrendIcon className="h-3 w-3" aria-hidden="true" />
          <span>
            {trendInfo.prefix}
            {trendPercentage}%
          </span>
        </div>
      </div>
      <div className="mt-3">
        <p className="text-2xl font-bold text-brand-text">{value}</p>
        <p className="mt-0.5 text-sm text-brand-text-secondary">{label}</p>
      </div>
      {trendLabel && (
        <p className="mt-2 text-xs text-brand-text-secondary">{trendLabel}</p>
      )}
    </div>
  );
}
