'use client';

import React, { useState } from 'react';
import {
  Clock,
  Search,
  Phone,
  MessageSquare,
  Edit2,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Users,
  Check,
  X,
  PhoneCall,
  Activity,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';
import { getDemoUser } from '@/lib/auth';

interface FollowUpItem {
  id: string;
  name: string;
  uhid: string;
  ageGender: string;
  deptType: string;
  dueDate: string;
  reason: string;
  phone: string;
  status: 'Scheduled' | 'Completed' | 'Pending' | 'Overdue';
  notes: string;
}

const INITIAL_FOLLOWUPS: FollowUpItem[] = [
  {
    id: 'f-1',
    name: 'Kiran Kumar',
    uhid: 'VARA-1005',
    ageGender: 'Age 42 (Male)',
    deptType: 'Cardiology Review',
    dueDate: '2026-11-19',
    reason: 'Post-PTCA Angioplasty 30-Day ECG & Dual Antiplatelet Titration',
    phone: '8374184541',
    status: 'Scheduled',
    notes: 'Stable vitals, needs lipid profile repeat',
  },
  {
    id: 'f-2',
    name: 'Kiranmai Devi',
    uhid: 'VARA-1006',
    ageGender: 'Age 52 (Female)',
    deptType: 'Orthopedic Follow-Up',
    dueDate: '2026-11-19',
    reason: 'Severe Knee Joint Osteoarthritis & Intra-Articular Gel Review',
    phone: '9440965935',
    status: 'Scheduled',
    notes: 'Swelling reduced 40%, walking with support',
  },
  {
    id: 'f-3',
    name: 'P. Venkat Rao',
    uhid: 'VARA-1007',
    ageGender: 'Age 58 (Male)',
    deptType: 'Post-Op Surgical Review',
    dueDate: '2026-11-18',
    reason: 'Laparoscopic Cholecystectomy 1-Week Port-Site Wound Inspection',
    phone: '9848011224',
    status: 'Overdue',
    notes: 'Sutures dry and intact, call patient for visit timing',
  },
  {
    id: 'f-4',
    name: 'sk strategies',
    uhid: 'VARA-1002',
    ageGender: 'Age 45 (Female)',
    deptType: 'General Medicine Visit',
    dueDate: '2026-11-20',
    reason: 'Chronic Dermatology & Blood Glucose Tri-Monthly Evaluation',
    phone: '8560303216',
    status: 'Scheduled',
    notes: 'HbA1c & Fasting blood sugar scheduled at hospital lab',
  },
];

export default function FollowUpCentralPage() {
  const [followups, setFollowups] = useState<FollowUpItem[]>(INITIAL_FOLLOWUPS);
  const [dateFilter, setDateFilter] = useState<'today' | 'tomorrow' | 'overdue' | 'all'>('today');
  const [deptFilter, setDeptFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [alertBanner, setAlertBanner] = useState<string | null>(null);

  const user = getDemoUser();
  const isDoctor = user?.role === 'Doctor';

  const filteredItems = followups.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.includes(searchQuery) ||
      item.uhid.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.reason.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesDate = true;
    if (dateFilter === 'today') matchesDate = item.dueDate === '2026-11-19';
    if (dateFilter === 'tomorrow') matchesDate = item.dueDate === '2026-11-20';
    if (dateFilter === 'overdue') matchesDate = item.status === 'Overdue';

    const matchesDept = deptFilter === 'All' || item.deptType.includes(deptFilter);

    // Strict Doctor Isolation: Only show reviews in doctor's department/cabin
    let matchesDoctor = true;
    if (isDoctor && user?.department) {
      const deptLower = user.department.toLowerCase();
      const itemDept = item.deptType.toLowerCase();
      const firstWord = deptLower.split(' ')[0];
      matchesDoctor = itemDept.includes(firstWord) || deptLower.includes(itemDept.split(' ')[0]);
    }

    return matchesSearch && matchesDate && matchesDept && matchesDoctor;
  });

  const handleTriggerCall = (item: FollowUpItem) => {
    setAlertBanner(`Connecting call to ${item.name} at +91 ${item.phone} via Hospital Telephony Desk...`);
    setTimeout(() => setAlertBanner(null), 4500);
  };

  const handleWhatsApp = (item: FollowUpItem) => {
    const text = encodeURIComponent(
      `Namaste ${item.name} ji 🙏,\n\nThis is a care follow-up message from *VARA MULTI SPECIALITY HOSPITAL, Gannavaram* regarding your upcoming review: *${item.reason}*.\n\n📅 Due Date: ${item.dueDate}\n📍 Hospital: NH-16, Gannavaram, Krishna Dist.\n📞 Direct Line: 07947426358\n\nPlease let us know if you need to schedule or modify your consultant slot.`
    );
    window.open(`https://wa.me/91${item.phone}?text=${text}`, '_blank');
  };

  const handleMarkCompleted = (id: string) => {
    setFollowups((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: 'Completed' } : f))
    );
    setAlertBanner(`Follow-up documented as Completed!`);
    setTimeout(() => setAlertBanner(null), 3000);
  };

  const totalDue = followups.length;
  const completedCalls = followups.filter((f) => f.status === 'Completed').length;
  const pendingCalls = followups.filter((f) => f.status !== 'Completed').length;
  const overdueCalls = followups.filter((f) => f.status === 'Overdue').length;

  return (
    <div className="space-y-6 pb-14 font-sans text-slate-800">
      {/* 1. TOP HEADER matching Reference Image 8 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-rose-50 text-rose-800 border border-rose-200 text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider font-mono">
              Patient Retention & Clinical Continuity
            </span>
            <span className="text-xs text-slate-400 font-mono">Central Follow-Up Calling Station</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
            Scheduled Follow-Ups, Patient Calling & WhatsApp Alerts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Unified date-filtered station for all upcoming OPD reviews, post-discharge check-ins, surgical follow-ups, and medical screenings. Call directly or dispatch pre-composed WhatsApp reminders in 1 click.
          </p>
        </div>

        {/* Top Right Retention Metric Badge (Image 8) */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3 text-right shrink-0">
          <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">
            FOLLOW-UP RETENTION
          </span>
          <p className="text-2xl font-black text-emerald-950 mt-0.5">92%</p>
        </div>
      </div>

      {/* Doctor Cabin Isolation Banner */}
      {isDoctor && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-extrabold text-blue-950">
                Doctor Cabin Isolation Active: {user?.name} ({user?.department})
              </p>
              <p className="text-blue-700 text-[11px] mt-0.5">
                Showing only clinical follow-ups and review calls for your department. Other doctors' queues and hospital financial audits are isolated.
              </p>
            </div>
          </div>
          <span className="rounded-lg bg-blue-100 border border-blue-300 text-blue-900 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider font-mono shrink-0 self-start sm:self-auto">
            Doctor Cabin Queue
          </span>
        </div>
      )}

      {alertBanner && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 font-semibold flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{alertBanner}</span>
          </div>
          <button onClick={() => setAlertBanner(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 2. FOUR METRIC CARDS ROW matching Reference Image 8 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400">Total Follow-Ups Due</span>
          <p className="text-3xl font-black text-slate-900">{totalDue}</p>
          <p className="text-[10px] text-slate-400">On selected date filter</p>
        </div>

        <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400">Calls Completed</span>
          <p className="text-3xl font-black text-emerald-800">{completedCalls}</p>
          <p className="text-[10px] text-slate-400">Confirmed & Documented</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-amber-900">Pending Calls</span>
          <p className="text-3xl font-black text-amber-800">{pendingCalls}</p>
          <p className="text-[10px] text-amber-700">Awaiting staff contact</p>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold text-rose-900">Overdue Follow-Ups</span>
          <p className="text-3xl font-black text-rose-800">{overdueCalls}</p>
          <p className="text-[10px] text-rose-700">Missed appointment risk</p>
        </div>
      </div>

      {/* 3. DATE FILTER PILLS & SEARCH BAR matching Reference Image 8 */}
      <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Date Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 text-xs font-bold">
            <button
              onClick={() => setDateFilter('today')}
              className={`rounded-xl px-3.5 py-2 transition-all cursor-pointer ${
                dateFilter === 'today' ? 'bg-[#0c3b28] text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Today (2026-11-19)
            </button>
            <button
              onClick={() => setDateFilter('tomorrow')}
              className={`rounded-xl px-3.5 py-2 transition-all cursor-pointer ${
                dateFilter === 'tomorrow' ? 'bg-[#0c3b28] text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Tomorrow (2026-11-20)
            </button>
            <button
              onClick={() => setDateFilter('overdue')}
              className={`rounded-xl px-3.5 py-2 transition-all cursor-pointer ${
                dateFilter === 'overdue' ? 'bg-[#881337] text-white shadow-2xs' : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
            >
              🚨 Overdue / Missed
            </button>
            <button
              onClick={() => setDateFilter('all')}
              className={`rounded-xl px-3.5 py-2 transition-all cursor-pointer ${
                dateFilter === 'all' ? 'bg-slate-800 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              📅 All Dates
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search patient, phone, UHID..."
              className="w-full rounded-xl border border-slate-200 bg-[#F7FAF8] py-2 pl-9 pr-4 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 font-medium"
            />
          </div>
        </div>

        {/* Department Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 text-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono mr-1">
            FILTER DEPARTMENT:
          </span>
          {['All', 'Cardiology', 'Orthopedic', 'Post-Op Surgical', 'General Medicine'].map((dept) => (
            <button
              key={dept}
              onClick={() => setDeptFilter(dept)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                deptFilter === dept ? 'bg-[#0c3b28] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* 4. INTERACTIVE PATIENT CALLING QUEUE TABLE matching Reference Image 8 */}
      <div className="rounded-2xl border border-[#E1E9E4] bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F7FAF8] text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                <th className="py-3 px-4">PATIENT INFORMATION</th>
                <th className="py-3 px-4">DEPARTMENT & CARE TYPE</th>
                <th className="py-3 px-4">PROCEDURE / REVIEW REASON</th>
                <th className="py-3 px-4">MOBILE PHONE</th>
                <th className="py-3 px-4 text-center">STATUS & NOTES</th>
                <th className="py-3 px-4 text-right">DIRECT CALL & WHATSAPP ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  {/* Patient Info */}
                  <td className="py-3.5 px-4">
                    <p className="font-extrabold text-slate-900 uppercase tracking-tight">{item.name}</p>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      {item.uhid} • {item.ageGender}
                    </p>
                  </td>

                  {/* Dept & Care Type */}
                  <td className="py-3.5 px-4">
                    <span className="rounded-lg bg-purple-50 text-purple-900 border border-purple-200 text-[10px] font-bold px-2.5 py-1">
                      {item.deptType}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">Due: {item.dueDate}</p>
                  </td>

                  {/* Procedure / Review Reason */}
                  <td className="py-3.5 px-4 max-w-xs">
                    <p className="font-bold text-slate-800">{item.reason}</p>
                    <p className="text-[11px] text-slate-500 italic mt-0.5">{item.notes}</p>
                  </td>

                  {/* Mobile Phone */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-700">
                    {item.phone}
                  </td>

                  {/* Status & Notes */}
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                        item.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : item.status === 'Overdue'
                          ? 'bg-rose-50 text-rose-800 border border-rose-200'
                          : 'bg-blue-50 text-blue-800 border border-blue-200'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* Actions: Call & WhatsApp buttons (Image 8) */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleTriggerCall(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0c3b28] hover:bg-[#072415] text-white px-3 py-1.5 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                      >
                        <Phone className="h-3 w-3" />
                        <span>Call</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleWhatsApp(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white px-3 py-1.5 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                      >
                        <MessageSquare className="h-3 w-3" />
                        <span>WhatsApp</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleMarkCompleted(item.id)}
                        title="Mark Done"
                        className="p-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-500"
                      >
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
