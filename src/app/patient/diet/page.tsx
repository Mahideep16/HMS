'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  UtensilsCrossed,
  Clock,
  CheckCircle2,
  XCircle,
  Stethoscope,
  Heart,
  Droplet,
  Flame,
  Dna,
  ShieldCheck,
  Printer,
  MessageSquare,
  Copy,
  ChevronRight,
  Sparkles,
  Info,
  Check,
  Calendar,
} from 'lucide-react';
import { getPatientSession } from '@/lib/patient-auth';
import { getPatientDietPlan, type PatientDietPlan } from '@/lib/diet-service';
import { BRAND } from '@/lib/constants';

export default function PatientDietPlanPage() {
  const [dietPlan, setDietPlan] = useState<PatientDietPlan | null>(null);
  const [activeUhid, setActiveUhid] = useState('CS-2026-001041');
  const [patientName, setPatientName] = useState('Patient');
  const [copied, setCopied] = useState(false);
  const [activeMealFilter, setActiveMealFilter] = useState<'all' | 'morning' | 'lunch' | 'dinner'>('all');

  useEffect(() => {
    const session = getPatientSession();
    const uhid = session ? session.uhid : 'CS-2026-001041';
    setActiveUhid(uhid);
    if (session) setPatientName(session.fullName);

    const plan = getPatientDietPlan(uhid);
    if (plan) setDietPlan(plan);
  }, []);

  const handleCopyDiet = () => {
    if (!dietPlan) return;
    const text = `🥗 *${BRAND.name} - Clinical Diet Plan*\nPatient: ${dietPlan.patientName} (${dietPlan.uhid})\nDiet: ${dietPlan.dietTitle}\nPrescribed by: ${dietPlan.doctorName} (${dietPlan.department})\n\n⏰ *Meal Timetable:*\n• ${dietPlan.meals.breakfast.time} Breakfast: ${dietPlan.meals.breakfast.menu.join(', ')}\n• ${dietPlan.meals.lunch.time} Lunch: ${dietPlan.meals.lunch.menu.join(', ')}\n• ${dietPlan.meals.dinner.time} Dinner: ${dietPlan.meals.dinner.menu.join(', ')}\n\n💧 Hydration: ${dietPlan.hydrationTarget}\n⚠️ Restriction: ${dietPlan.specialRestriction}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!dietPlan) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-xs text-slate-500">
        Loading personalized clinical diet plan...
      </div>
    );
  }

  const mealEntries = [
    { key: 'earlyMorning', data: dietPlan.meals.earlyMorning, category: 'morning' },
    { key: 'breakfast', data: dietPlan.meals.breakfast, category: 'morning' },
    { key: 'midMorning', data: dietPlan.meals.midMorning, category: 'morning' },
    { key: 'lunch', data: dietPlan.meals.lunch, category: 'lunch' },
    { key: 'eveningSnack', data: dietPlan.meals.eveningSnack, category: 'lunch' },
    { key: 'dinner', data: dietPlan.meals.dinner, category: 'dinner' },
  ];

  const filteredMeals = mealEntries.filter(
    (m) => activeMealFilter === 'all' || m.category === activeMealFilter
  );

  return (
    <div className="space-y-6">
      {/* Page Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              Therapeutic Nutrition EMR
            </span>
            <span className="text-xs text-slate-500">UHID: {activeUhid}</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 mt-1 flex items-center gap-2">
            <UtensilsCrossed className="h-6 w-6 text-emerald-700" />
            My Clinical Diet &amp; Nutrition Care Plan
          </h1>
          <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
            Custom-tailored dietary regimen formulated by your treating physician at {BRAND.name}.
            Adherence to your prescribed meal timetable accelerates clinical recovery.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyDiet}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors shadow-2xs cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4 text-slate-500" />}
            <span>{copied ? 'Copied to Clipboard' : 'Copy Diet'}</span>
          </button>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `🥗 ${BRAND.name} Clinical Diet Plan for ${dietPlan.patientName} (${dietPlan.uhid}): ${dietPlan.dietTitle}. Instructions: ${dietPlan.specialRestriction}.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2 text-xs font-bold text-emerald-800 transition-colors cursor-pointer"
          >
            <MessageSquare className="h-4 w-4 text-emerald-600" />
            <span>Send to WhatsApp</span>
          </a>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 px-4 py-2 text-xs font-bold text-white transition-all shadow-2xs cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Print Chart</span>
          </button>
        </div>
      </div>

      {/* Main Diet Banner with Targets */}
      <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-900 via-[#105B3E] to-[#0A3D29] p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300 font-mono">
                CLINICALLY PRESCRIBED REGIMEN
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {dietPlan.dietTitle}
              </h2>
              <p className="text-xs text-emerald-100 flex items-center gap-2">
                <Stethoscope className="h-3.5 w-3.5 text-emerald-300" />
                <span>Formulated by <strong>{dietPlan.doctorName}</strong> ({dietPlan.department})</span>
                <span className="text-emerald-400">&bull;</span>
                <span>Date: {dietPlan.prescribedDate}</span>
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-3 text-right">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                Primary Clinical Rule:
              </span>
              <p className="text-xs font-bold text-white mt-0.5">{dietPlan.specialRestriction}</p>
            </div>
          </div>

          {/* 4 Macro Targets Chips */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-slate-900 shrink-0 font-bold">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-200">Daily Calorie Target</span>
                <p className="text-sm font-black text-white">{dietPlan.dailyCalories}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 text-slate-900 shrink-0 font-bold">
                <Dna className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-200">Protein Target</span>
                <p className="text-sm font-black text-white">{dietPlan.dailyProtein}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400 text-slate-900 shrink-0 font-bold">
                <Droplet className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-200">Hydration Target</span>
                <p className="text-sm font-black text-white">{dietPlan.hydrationTarget}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-400 text-slate-900 shrink-0 font-bold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-200">Dietary Status</span>
                <p className="text-sm font-black text-white">Active Plan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meal Filter Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700">Filter Meals:</span>
          {(['all', 'morning', 'lunch', 'dinner'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveMealFilter(tab)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold capitalize transition-all cursor-pointer ${
                activeMealFilter === tab
                  ? 'bg-emerald-800 text-white shadow-2xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab === 'all' ? 'Full Day Schedule' : `${tab} Meals`}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 font-mono">
          Showing {filteredMeals.length} Meals
        </span>
      </div>

      {/* 6-Meal Clinical Timetable Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMeals.map((meal) => (
          <div
            key={meal.key}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-emerald-300 transition-all space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
                    <Clock className="h-4 w-4" />
                  </span>
                  <span className="font-mono font-bold text-xs text-slate-900">{meal.data.time}</span>
                </div>
                <span className="rounded bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide">
                  {meal.data.title}
                </span>
              </div>

              {/* Menu items */}
              <ul className="space-y-1.5 text-xs pt-1">
                {meal.data.menu.map((food, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-800 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                    <span>{food}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Clinical Note from Doctor */}
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-[11px] text-slate-600 leading-snug">
              <strong className="text-emerald-900 block font-semibold">Doctor&apos;s Clinical Purpose:</strong>
              {meal.data.clinicalNotes}
            </div>
          </div>
        ))}
      </div>

      {/* Foods to Eat vs Foods to Avoid (Split View) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Foods to Eat (Green Card) */}
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-950 font-bold text-base">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
            <h3>Foods to Actively Include (Beneficial)</h3>
          </div>
          <div className="space-y-3">
            {dietPlan.foodsToEat.map((food, i) => (
              <div key={i} className="rounded-2xl bg-white border border-emerald-200/80 p-3.5 space-y-0.5 shadow-2xs">
                <strong className="text-xs font-bold text-emerald-950 block">{food.title}</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed">{food.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Foods to Avoid (Red Card) */}
        <div className="rounded-3xl border border-rose-200 bg-rose-50/60 p-6 space-y-4">
          <div className="flex items-center gap-2 text-rose-950 font-bold text-base">
            <XCircle className="h-5 w-5 text-rose-700 shrink-0" />
            <h3>Foods to Strictly Avoid (Contraindicated)</h3>
          </div>
          <div className="space-y-3">
            {dietPlan.foodsToAvoid.map((food, i) => (
              <div key={i} className="rounded-2xl bg-white border border-rose-200/80 p-3.5 space-y-0.5 shadow-2xs">
                <strong className="text-xs font-bold text-rose-950 block">{food.title}</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed">{food.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Doctor's General Lifestyle Advice */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
          <Info className="h-4 w-4 text-emerald-700" />
          Clinical Guidelines from {dietPlan.doctorName}
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
          {dietPlan.clinicalInstructions.map((instruction, idx) => (
            <div key={idx} className="rounded-xl bg-slate-50 p-3 border border-slate-200/80 space-y-1">
              <span className="font-bold text-emerald-800 font-mono text-[11px]">Rule #{idx + 1}</span>
              <p className="text-[11px] leading-relaxed">{instruction}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
