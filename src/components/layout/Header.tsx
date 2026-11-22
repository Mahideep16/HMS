'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronsLeft,
  Bell,
  Search,
  Building,
  Plus,
  ChevronDown,
  X,
  Menu,
} from 'lucide-react';
import { getDemoUser } from '@/lib/auth';
import type { User } from '@/lib/types';

interface HeaderProps {
  onMobileMenuToggle: () => void;
  currentUser?: User | null;
  onSearch?: (term: string) => void;
  onOpenNewPatient?: () => void;
}

export function Header({
  onMobileMenuToggle,
  currentUser,
  onSearch,
  onOpenNewPatient,
}: HeaderProps) {
  const router = useRouter();
  const user = currentUser || getDemoUser();
  const [searchTerm, setSearchTerm] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchTerm(val);
    onSearch?.(val);
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-[#E1E9E4] bg-white px-4 sm:px-6 shadow-2xs">
      {/* Left section: Collapse Toggle & Clean Breadcrumb (Image 1) */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={onMobileMenuToggle}
          className="rounded-lg border border-[#E1E9E4] bg-slate-50 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          aria-label="Toggle navigation drawer"
        >
          <Menu className="h-4 w-4 lg:hidden" />
          <ChevronsLeft className="hidden lg:block h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center text-xs font-semibold text-slate-600">
          <span className="text-slate-500 hover:text-slate-800 cursor-pointer">Hospital</span>
          <span className="mx-2 text-slate-400">/</span>
          <span className="font-bold text-slate-900">Hospital Dashboard</span>
        </nav>
        <span className="sm:hidden font-bold text-xs text-slate-900 truncate max-w-[95px]">
          Dashboard
        </span>
      </div>

      {/* Center: Global Search Bar with Ctrl K Badge (Image 1) */}
      <div className="hidden md:flex flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search UHID, patient, phone or medicine..."
            className="w-full rounded-xl border border-[#E1E9E4] bg-[#F7FAF8] py-1.5 pl-9 pr-14 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 transition-all font-medium"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded bg-white px-1.5 py-0.5 text-[10px] font-mono text-slate-400 border border-slate-200 shadow-2xs">
            Ctrl K
          </kbd>
        </div>
      </div>

      {/* Right: Hospital Branch Selector, Notification, + New Patient (Crimson), User Pill */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Branch Selector Pill */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-[#E1E9E4] bg-[#F7FAF8] px-3 py-1.5 text-xs text-slate-700 font-medium">
          <Building className="h-3.5 w-3.5 text-emerald-700" />
          <span className="truncate max-w-[130px]">vara hospital - Gannavaram...</span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
        </div>

        {/* Notification Bell */}
        <button
          type="button"
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative rounded-xl border border-[#E1E9E4] bg-white p-2 text-slate-600 hover:bg-slate-50 transition-colors"
          aria-label="Hospital notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 rounded-full bg-emerald-600 ring-2 ring-white" />
        </button>

        {/* Primary Action Button: Crimson "+ New Patient" (exact match from Image 1) */}
        <button
          type="button"
          onClick={() => {
            if (onOpenNewPatient) {
              onOpenNewPatient();
            } else {
              router.push('/dashboard/patients/register');
            }
          }}
          className="inline-flex items-center gap-1 sm:gap-1.5 rounded-xl bg-[#881337] hover:bg-[#70102d] text-white px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">New Patient</span>
          <span className="sm:hidden">New</span>
        </button>

        {/* User Avatar Pill (VA Vara Admin) */}
        <div className="flex items-center gap-2 pl-1 cursor-pointer">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0d442e] text-white font-bold text-xs shadow-2xs">
            VA
          </div>
          <div className="hidden xl:block text-left text-xs">
            <p className="font-bold text-slate-900 leading-tight">vara</p>
            <p className="text-[10px] text-slate-500 leading-tight">Admin</p>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden sm:inline" />
        </div>
      </div>
    </header>
  );
}
