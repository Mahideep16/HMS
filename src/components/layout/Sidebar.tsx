'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  FileText,
  UtensilsCrossed,
  BedDouble,
  Clock,
  Pill,
  Receipt,
  Calendar,
  Activity,
  Printer,
  Palette,
  X,
  ChevronRight,
  LogOut,
  Sparkles,
  Scissors,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';
import { demoLogout, getDemoUser } from '@/lib/auth';
import type { User } from '@/lib/types';

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  currentUser?: User | null;
}

interface NavCategory {
  title: string;
  items: {
    name: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[];
}

const NAV_CATEGORIES: NavCategory[] = [
  {
    title: 'OVERVIEW',
    items: [
      { name: 'Hospital Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { name: 'Financial Analytics', href: '/dashboard/reports', icon: TrendingUp },
    ],
  },
  {
    title: 'CLINICAL CARE',
    items: [
      { name: 'Patient Records & EMR', href: '/dashboard/patients', icon: Users },
      { name: 'Rx & Note Templates', href: '/dashboard/doctor', icon: FileText },
      { name: 'Diet & Nutrition Charts', href: '/dashboard/onboarding', icon: UtensilsCrossed },
      { name: 'Day Care & Minor OT', href: '/dashboard/procedures', icon: Scissors, badge: '1' },
      { name: 'Inpatient & ICU Dept', href: '/dashboard/ipd-beds', icon: BedDouble },
      { name: 'Follow-Up Central', href: '/dashboard/follow-up', icon: Clock, badge: '2' },
    ],
  },
  {
    title: 'PHARMACY & BILLING',
    items: [
      { name: 'Hospital Pharmacy', href: '/dashboard/pharmacy', icon: Pill },
      { name: 'Billing & Insurance', href: '/dashboard/billing', icon: Receipt },
    ],
  },
  {
    title: 'PATIENT ENGAGEMENT',
    items: [
      { name: 'Appointments & SMS', href: '/dashboard/appointments', icon: Calendar },
      { name: 'Clinic Patient CRM', href: '/dashboard/patients', icon: Users },
      { name: 'Medical Camps & Checkups', href: '/dashboard/marketing', icon: Activity },
      { name: 'Pamphlet Studio', href: '/dashboard/marketing', icon: Printer },
      { name: 'Clinic Customizer', href: '/dashboard/onboarding', icon: Palette },
    ],
  },
];

export function Sidebar({ mobileOpen, onMobileClose, currentUser }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const user = currentUser || getDemoUser();

  const handleLogout = () => {
    demoLogout();
    router.push('/login');
  };

  // Strict Role-Based Category Filtering
  const activeCategories: NavCategory[] = React.useMemo(() => {
    const role = user?.role || 'Hospital Admin';

    if (role === 'Doctor') {
      return [
        {
          title: 'DOCTOR CLINICAL CABIN',
          items: [
            { name: 'Doctor Consultation Desk', href: '/dashboard/doctor', icon: FileText },
            { name: 'My Cabin Appointments', href: '/dashboard/appointments', icon: Calendar },
            { name: 'My Patients & EMR', href: '/dashboard/patients', icon: Users },
            { name: 'My Patient Follow-Ups', href: '/dashboard/follow-up', icon: Clock, badge: 'Due' },
          ],
        },
        {
          title: 'TREATMENT & ROUNDS',
          items: [
            { name: 'Clinical Diet Charts', href: '/dashboard/onboarding', icon: UtensilsCrossed },
            { name: 'Day Care & Minor OT', href: '/dashboard/procedures', icon: Scissors, badge: '1' },
            { name: 'Inpatient Clinical Rounds', href: '/dashboard/ipd-beds', icon: BedDouble },
          ],
        },
      ];
    }

    if (role === 'Pharmacist') {
      return [
        {
          title: 'DISPENSARY OPERATIONS',
          items: [
            { name: 'Medical Store & Inventory', href: '/dashboard/pharmacy', icon: Pill },
            { name: 'Prescription Billing Counter', href: '/dashboard/billing', icon: Receipt },
            { name: 'Follow-Up Stock Alerts', href: '/dashboard/follow-up', icon: Clock },
          ],
        },
      ];
    }

    if (role === 'Nurse') {
      return [
        {
          title: 'NURSING STATION & MAR',
          items: [
            { name: 'Nursing Desk & MAR Vitals', href: '/dashboard/nursing', icon: Activity, badge: 'Live' },
            { name: 'Inpatient Beds & Ward Census', href: '/dashboard/ipd-beds', icon: BedDouble },
            { name: 'Patient Intake & Rounds', href: '/dashboard/patients', icon: Users },
            { name: 'Day Care & Minor OT', href: '/dashboard/procedures', icon: Scissors },
          ],
        },
      ];
    }

    if (role === 'Receptionist') {
      return [
        {
          title: 'FRONT DESK & RECEPTION',
          items: [
            { name: 'Patient Registration & UHID', href: '/dashboard/patients/register', icon: Users, badge: 'New' },
            { name: 'OPD Token Queue Central', href: '/dashboard', icon: LayoutDashboard },
            { name: 'Doctor Appointments', href: '/dashboard/appointments', icon: Calendar },
            { name: 'Emergency Casualty Intake', href: '/dashboard/emergency', icon: Activity },
            { name: 'Patient Directory & Search', href: '/dashboard/patients', icon: Users },
          ],
        },
      ];
    }

    if (role === 'Accountant' || role === 'Billing Desk') {
      return [
        {
          title: 'FINANCE, BILLING & TPA',
          items: [
            { name: 'Billing & Cashier Counter', href: '/dashboard/billing', icon: Receipt, badge: 'Cash' },
            { name: 'Revenue & Daily Collections', href: '/dashboard/reports', icon: TrendingUp },
            { name: 'Pharmacy POS & Sales', href: '/dashboard/pharmacy', icon: Pill },
            { name: 'Financial Audit Trail', href: '/dashboard/audit', icon: FileText },
          ],
        },
      ];
    }

    if (role === 'Ward Boy') {
      return [
        {
          title: 'WARD LOGISTICS & TRANSPORT',
          items: [
            { name: 'Ward Bed Readiness & Sanitization', href: '/dashboard/ipd-beds', icon: BedDouble },
            { name: 'Emergency & OT Transport', href: '/dashboard/emergency', icon: Activity },
            { name: 'Patient Transfers & Wheelchairs', href: '/dashboard/patients', icon: Users },
            { name: 'Medical Store Runs', href: '/dashboard/pharmacy', icon: Pill },
          ],
        },
      ];
    }

    // Hospital Admin has Master Unrestricted Access
    return NAV_CATEGORIES;
  }, [user?.role]);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#072314] text-[#c4d7cd] select-none border-r border-[#0d3b23]">
      <div className="overflow-y-auto px-4 py-4 space-y-5">
        {/* Top Logo & Brand Tagline (Like AYURA AURAA in reference) */}
        <div className="flex items-center justify-between pb-1">
          <Link
            href="/dashboard"
            onClick={onMobileClose}
            className="flex items-center gap-2.5 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white p-1 shadow-sm shrink-0">
              <img
                src={BRAND.logoPath}
                alt="Vara Hospital Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-sm tracking-widest text-white uppercase font-sans">
                  VARA HOSPITAL
                </span>
              </div>
              <p className="text-[10px] text-[#c5a869] font-medium tracking-tight leading-none italic">
                every life is a varam
              </p>
            </div>
          </Link>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={onMobileClose}
            className="rounded-lg p-1.5 text-[#a1b8ac] hover:bg-[#0e331f] hover:text-white lg:hidden"
            aria-label="Close navigation sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Hospital Card Badge below Logo (exact white badge from Image 1) */}
        <div className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 text-slate-800 shadow-sm border border-emerald-950/20">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-200 p-0.5 shrink-0 overflow-hidden">
            <img
              src={BRAND.logoPath}
              alt="Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-black tracking-tight text-slate-900 truncate uppercase">
              VARA MULTI SPECIALITY
            </p>
            <p className="text-[10px] text-slate-500 font-medium truncate">
              Hospital Management System
            </p>
          </div>
        </div>

        {/* Navigation Groups with Gold Category Headings */}
        <nav className="space-y-5" aria-label="Hospital Navigation">
          {activeCategories.map((category) => (
            <div key={category.title} className="space-y-1">
              <p className="px-2.5 text-[10px] font-bold tracking-wider text-[#c5a869] uppercase font-mono">
                {category.title}
              </p>
              <div className="space-y-0.5">
                {category.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === '/dashboard'
                      ? pathname === '/dashboard'
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onMobileClose}
                      className={`group flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-[#133d26] text-white shadow-2xs border border-[#1e5436]'
                          : 'text-[#bed2c7] hover:bg-[#0e331f] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isActive ? 'text-[#c5a869]' : 'text-[#87a595] group-hover:text-white'
                          }`}
                        />
                        <span className="truncate">{item.name}</span>
                      </div>

                      {item.badge && (
                        <span className="rounded-full bg-[#1b4e32] px-2 py-0.2 text-[10px] font-bold text-white border border-[#276643]">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Status Card (Live System Online indicator from Image 1) */}
      <div className="p-3 border-t border-[#0e331f] bg-[#051c10]/70 space-y-2">
        <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-[#0a2c1a] border border-[#124227]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-white leading-tight">System Online</p>
              <p className="text-[9px] text-[#8ea89a] truncate">All services running smoothly</p>
            </div>
          </div>
          <Activity className="h-4 w-4 text-emerald-400 shrink-0" />
        </div>

        {/* User Mini Signout Bar */}
        <div className="flex items-center justify-between px-2 pt-1 text-xs">
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-white block truncate">
              {user?.name || 'Hospital Admin'}
            </span>
            <span className="text-[10px] text-[#c5a869] block truncate font-medium">
              {user?.department || user?.role || 'Hospital Management'}
            </span>
          </div>
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="p-1 rounded text-[#8ea89a] hover:text-red-400 hover:bg-[#0e331f] transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop static sidebar */}
      <aside
        aria-label="Hospital Navigation Sidebar"
        className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col"
      >
        {sidebarContent}
      </aside>

      {/* Mobile drawer with backdrop overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 flex w-72 max-w-full">
            <div className="relative flex w-full flex-1 flex-col shadow-2xl">
              {sidebarContent}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
