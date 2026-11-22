'use client';

import React, { useState } from 'react';
import {
  Stethoscope,
  Plus,
  Trash2,
  CheckCircle2,
  Printer,
  Sparkles,
  FileText,
  Activity,
  X,
  Search,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Pill,
  Send,
  Heart,
  Save,
  Check,
  Clock,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';
import { getStoredFollowUps, saveFollowUps, type FollowUpRecord } from '@/lib/followup-service';

interface RxItem {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

interface SoapTemplate {
  id: string;
  title: string;
  department: string;
  indication: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  dietAdvice: string;
}

const PRECONFIGURED_SOAP_TEMPLATES: SoapTemplate[] = [
  {
    id: 'soap-1',
    title: 'Acute Coronary Syndrome & Post-PTCA Follow-up',
    department: 'Cardiology',
    indication: 'Coronary Artery Disease, Stent surveillance',
    subjective: 'Patient presents for 30-day post-PTCA routine review. Reports no active retrosternal chest pain or dyspnea on exertion (NYHA Class I). Denies palpitations, orthopnea, or pedal edema.',
    objective: 'Vitals: BP 124/82 mmHg, Pulse 72 bpm regular, SpO2 99% on room air. CVS: S1 S2 heard, no murmurs or rubs. Respiratory: Bilateral vesicular breath sounds clear, no basal crepitations.',
    assessment: 'Coronary Artery Disease (CAD) - Post-Percutaneous Transluminal Coronary Angioplasty (PTCA to LAD). Hemodynamically stable, optimal functional recovery.',
    plan: '1. Tab. Aspirin 75mg + Clopidogrel 75mg (1-0-0) after breakfast.\n2. Tab. Atorvastatin 40mg (0-0-1) at bedtime.\n3. Tab. Metoprolol Succinate 25mg (1-0-0).\n4. Repeat 2D-Echocardiography & Lipid Profile at 6 months.\n5. Low sodium, heart-healthy cardiac DASH diet.',
    dietAdvice: 'Strict low salt (<3g/day), oil-free preparations, avoid trans fats and red meats.',
  },
  {
    id: 'soap-2',
    title: 'Cervical Spondylosis & Radiculopathy',
    department: 'Orthopedics & Spine',
    indication: 'Degenerative cervical disc, neck and arm pain',
    subjective: 'Patient reports persistent neck stiffness for 4 weeks with occasional radiation to right shoulder and forearm. Mild numbness in right index finger on prolonged laptop usage.',
    objective: 'Cervical spine exam: Tenderness over C5-C6 paraspinal region. Spurling test mildly positive on right. Normal deep tendon reflexes (Biceps 2+, Triceps 2+). Motor strength 5/5 in upper limbs.',
    assessment: 'Cervical Spondylosis with C5-C6 Cervical Radiculopathy (M47.812). Secondary to ergonomic strain and postural ligament stress.',
    plan: '1. Tab. Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg (1-0-1) after food x 5 days.\n2. Cap. Pregabalin 75mg + Methylcobalamin 750mcg (0-0-1) at night x 14 days.\n3. Cap. Pantoprazole 40mg (1-0-0) before breakfast x 7 days.\n4. Ergonomic cervical pillow and isometric neck exercises.\n5. Physiotherapy referral for gentle cervical traction.',
    dietAdvice: 'Adequate hydration, calcium & Vitamin D rich foods (milk, sesame, leafy greens).',
  },
  {
    id: 'soap-3',
    title: 'Type 2 Diabetes Mellitus & Hypertension Protocol',
    department: 'General Medicine & Diabetology',
    indication: 'Glycemic control, metabolic syndrome',
    subjective: 'Patient presents for quarterly diabetic checkup. Reports mild polyuria, no nocturia or blurred vision. Denies history of hypoglycemic episodes or foot ulcers.',
    objective: 'BP 130/84 mmHg, Pulse 76 bpm. Random Blood Sugar: 164 mg/dL. BMI: 26.4 kg/m². Feet exam: Bilateral dorsalis pedis pulses palpable, monofilament sensation intact.',
    assessment: 'Type 2 Diabetes Mellitus (E11.9) with Essential Primary Hypertension (I10). Sub-optimal glycemic control.',
    plan: '1. Tab. Metformin 500mg SR + Glimepiride 1mg (1-0-0) before breakfast.\n2. Tab. Telmisartan 40mg (1-0-0) after breakfast.\n3. Lab tests ordered: HbA1c, Fasting Blood Sugar, Urine Microalbumin, Serum Creatinine.\n4. Diabetic foot care education provided.\n5. Review in 10 days with lab reports.',
    dietAdvice: 'Low glycemic index meals, avoid refined sugars and bakery goods, 45 minutes daily brisk walk.',
  },
  {
    id: 'soap-4',
    title: 'Post-Op Laparoscopic Cholecystectomy Review',
    department: 'General & Laparoscopic Surgery',
    indication: 'Post-surgical port site wound review',
    subjective: 'Patient status-post laparoscopic cholecystectomy Day 7. Tolerating regular soft diet well. Normal bowel movements. Denies fever, vomiting, or abdominal colic.',
    objective: 'Abdomen: Soft, non-tender, no distension. Port sites (Umbilical, Epigastric, RUQ) dry, healthy healing, no erythema, purulent discharge, or hematoma. Bowel sounds active.',
    assessment: 'Status Post-Laparoscopic Cholecystectomy (Z98.890). Wound healing uneventful.',
    plan: '1. Suture removal completed under aseptic precautions.\n2. Tab. Paracetamol 650mg SOS for mild discomfort.\n3. May resume normal non-greasy home diet.\n4. Avoid lifting heavy weights (>10 kg) for 3 weeks.\n5. Discharge from surgical OPD follow-up.',
    dietAdvice: 'Light meals, low fat foods, avoid deep-fried items for 4 weeks.',
  },
];

export default function DoctorConsultationDeskPage() {
  const [selectedPatient, setSelectedPatient] = useState('sk strategies (VARA-1002)');
  const [activeNoteTab, setActiveNoteTab] = useState<'soap' | 'general'>('soap');
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<SoapTemplate>(PRECONFIGURED_SOAP_TEMPLATES[0]);
  const [alertBanner, setAlertBanner] = useState<string | null>(null);

  // SOAP State
  const [subjective, setSubjective] = useState(PRECONFIGURED_SOAP_TEMPLATES[0].subjective);
  const [objective, setObjective] = useState(PRECONFIGURED_SOAP_TEMPLATES[0].objective);
  const [assessment, setAssessment] = useState(PRECONFIGURED_SOAP_TEMPLATES[0].assessment);
  const [planText, setPlanText] = useState(PRECONFIGURED_SOAP_TEMPLATES[0].plan);

  // Rx Items State
  const [prescriptions, setPrescriptions] = useState<RxItem[]>([
    {
      id: 'rx-1',
      name: 'Augmentin 625 Duo (Amoxicillin + Clavulanic Acid)',
      dosage: '625 mg',
      frequency: '1-0-1 (Morning & Night)',
      duration: '5 Days',
      instructions: 'Take after meals with water',
    },
    {
      id: 'rx-2',
      name: 'Pan-D Capsule (Pantoprazole 40mg + Domperidone 30mg)',
      dosage: '40 mg',
      frequency: '1-0-0 (Morning)',
      duration: '7 Days',
      instructions: 'Take empty stomach 30 mins before breakfast',
    },
  ]);

  // Follow-Up Planning for Patient Portal
  const [followUpInterval, setFollowUpInterval] = useState<number>(10);
  const [followUpNote, setFollowUpNote] = useState<string>(
    'Review BP stability, titrate medication & repeat fasting blood test'
  );
  const quickMedicines = [
    { name: 'Augmentin 625 Duo', dosage: '625 mg', freq: '1-0-1', dur: '5 Days', instr: 'After food' },
    { name: 'Pan-D Capsule', dosage: '40 mg', freq: '1-0-0', dur: '7 Days', instr: 'Empty stomach' },
    { name: 'Telmisartan 40mg', dosage: '40 mg', freq: '1-0-0', dur: '30 Days', instr: 'After breakfast' },
    { name: 'Paracetamol 650mg', dosage: '650 mg', freq: '1-0-1 SOS', dur: '3 Days', instr: 'After food for fever/pain' },
    { name: 'Atorvastatin 20mg', dosage: '20 mg', freq: '0-0-1', dur: '30 Days', instr: 'At bedtime' },
    { name: 'Metformin 500mg SR', dosage: '500 mg', freq: '1-0-1', dur: '30 Days', instr: 'With meals' },
  ];

  const handleAddQuickMed = (med: typeof quickMedicines[0]) => {
    const newItem: RxItem = {
      id: `rx-${Date.now()}`,
      name: med.name,
      dosage: med.dosage,
      frequency: med.freq,
      duration: med.dur,
      instructions: med.instr,
    };
    setPrescriptions([...prescriptions, newItem]);
    setAlertBanner(`Added ${med.name} to prescription!`);
    setTimeout(() => setAlertBanner(null), 2500);
  };

  const handleApplyComboKit = (kitName: string, meds: typeof quickMedicines) => {
    const newItems: RxItem[] = meds.map((m, idx) => ({
      id: `rx-${Date.now()}-${idx}`,
      name: m.name,
      dosage: m.dosage,
      frequency: m.freq,
      duration: m.dur,
      instructions: m.instr,
    }));
    setPrescriptions([...prescriptions, ...newItems]);
    setAlertBanner(`Applied ${kitName} protocol (3 medicines added to Rx)!`);
    setTimeout(() => setAlertBanner(null), 4000);
  };

  const handleLoadTemplate = (tmpl: SoapTemplate) => {
    setSelectedTemplate(tmpl);
    setSubjective(tmpl.subjective);
    setObjective(tmpl.objective);
    setAssessment(tmpl.assessment);
    setPlanText(tmpl.plan);
    setIsTemplateModalOpen(false);
    setAlertBanner(`Loaded "${tmpl.title}" template into clinical consultation note!`);
    setTimeout(() => setAlertBanner(null), 4000);
  };

  const handleRemoveRx = (id: string) => {
    setPrescriptions(prescriptions.filter((p) => p.id !== id));
  };

  const handlePrintRx = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-14 font-sans text-slate-800">
      {/* 1. TOP HEADER matching Reference Image 9 & 10 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider font-mono">
              Doctor Consultation & EMR Desk
            </span>
            <span className="text-xs text-slate-400 font-mono">SOAP Clinical Notes & E-Prescriptions</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
            Multi-Specialty Clinical Notes, SOAP Protocols & E-Prescription Desk
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Save and load pre-configured clinical note templates (Cardiology SOAP, Orthopedics, Post-Op Surgical, General Medicine), customize medications, and print hospital-branded prescriptions with your Vara Hospital logo.
          </p>
        </div>

        {/* Top Right Action: Crimson "Print Branded Rx" Button (Image 9) */}
        <button
          type="button"
          onClick={handlePrintRx}
          className="inline-flex items-center gap-2 rounded-xl bg-[#881337] hover:bg-[#70102d] text-white px-4 py-2.5 text-xs font-black transition-all shadow-sm cursor-pointer shrink-0"
        >
          <Printer className="h-4 w-4" />
          <span>Print Branded Rx</span>
        </button>
      </div>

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

      {/* 2. QUICK CLINICAL NOTE TEMPLATES ROW matching Image 9 */}
      <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-black text-amber-900 font-mono uppercase tracking-wider">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <span>QUICK CLINICAL NOTE TEMPLATES (1-CLICK LOAD INTO EMR):</span>
          </div>

          <button
            type="button"
            onClick={() => setIsTemplateModalOpen(true)}
            className="text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
          >
            Manage / Browse Full Library →
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {PRECONFIGURED_SOAP_TEMPLATES.map((tmpl) => (
            <button
              key={tmpl.id}
              onClick={() => handleLoadTemplate(tmpl)}
              className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 px-3 py-1.5 text-slate-700 font-bold shrink-0 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span>{tmpl.title}</span>
              <span className="text-[10px] text-slate-400 font-normal">({tmpl.department})</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. DOCTOR'S MOST REPEATED MEDICINES (1-CLICK INSTANT PRESCRIBE) matching Image 9 */}
      <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-extrabold text-amber-900 font-mono uppercase tracking-wider flex items-center gap-1.5">
            ⭐ DOCTOR&apos;S MOST REPEATED MEDICINES (1-CLICK INSTANT PRESCRIBE):
          </span>
          <span className="text-[11px] text-slate-400">Click any pill to add to prescription immediately</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-medium">
          {quickMedicines.map((med) => (
            <button
              key={med.name}
              onClick={() => handleAddQuickMed(med)}
              className="rounded-xl border border-slate-200 bg-emerald-50/50 hover:bg-emerald-100/70 border-emerald-200/80 px-3 py-1.5 text-emerald-950 font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
            >
              <Plus className="h-3 w-3 text-emerald-700" />
              <span>{med.name}</span>
              <span className="text-[10px] text-emerald-700 font-normal">({med.freq})</span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. FAST CLINICAL COMBO KITS (1-CLICK 3-MEDICINE PROTOCOL) matching Image 9 */}
      <div className="space-y-2">
        <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider font-mono">
          ⚡ FAST CLINICAL COMBO KITS (ADD ENTIRE PROTOCOL IN 1 CLICK):
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {/* Kit 1: Cardiac Post-PTCA */}
          <div
            onClick={() =>
              handleApplyComboKit('Cardiac Post-PTCA Protocol', [
                quickMedicines[2], // Telmisartan
                quickMedicines[4], // Atorvastatin
                { name: 'Ecosprin-AV 75/20', dosage: '75mg/20mg', freq: '0-0-1', dur: '30 Days', instr: 'At bedtime' },
              ])
            }
            className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-emerald-500 transition-all cursor-pointer space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-slate-900">Cardiac Post-PTCA Protocol</span>
              <span className="rounded bg-rose-50 text-rose-800 text-[10px] font-bold px-1.5">Cardiology</span>
            </div>
            <p className="text-[11px] text-slate-500">Antiplatelet + Statin + Beta-blocker</p>
            <p className="text-[10px] text-emerald-700 font-bold pt-1">+3 clinical medicines</p>
          </div>

          {/* Kit 2: Post-Op Surgical Care */}
          <div
            onClick={() =>
              handleApplyComboKit('Post-Op Surgical Healing Kit', [
                quickMedicines[0], // Augmentin
                quickMedicines[1], // Pan-D
                quickMedicines[3], // Paracetamol
              ])
            }
            className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-emerald-500 transition-all cursor-pointer space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-slate-900">Post-Op Surgical Healing Kit</span>
              <span className="rounded bg-blue-50 text-blue-800 text-[10px] font-bold px-1.5">Surgery</span>
            </div>
            <p className="text-[11px] text-slate-500">Antibiotic + Analgesic + PPI Cover</p>
            <p className="text-[10px] text-emerald-700 font-bold pt-1">+3 clinical medicines</p>
          </div>

          {/* Kit 3: Type 2 Diabetes Dual Kit */}
          <div
            onClick={() =>
              handleApplyComboKit('Diabetic & Hypertension Kit', [
                quickMedicines[5], // Metformin
                quickMedicines[2], // Telmisartan
                quickMedicines[4], // Atorvastatin
              ])
            }
            className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-emerald-500 transition-all cursor-pointer space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-slate-900">Diabetic & Hypertension Kit</span>
              <span className="rounded bg-amber-50 text-amber-800 text-[10px] font-bold px-1.5">Diabetology</span>
            </div>
            <p className="text-[11px] text-slate-500">Metformin SR + ARB + Statin</p>
            <p className="text-[10px] text-emerald-700 font-bold pt-1">+3 clinical medicines</p>
          </div>
        </div>
      </div>

      {/* 5. TWO-COLUMN CONSULTATION WORKSPACE matching Image 9 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Patient Selector & SOAP Clinical Notes */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs space-y-4">
            {/* Patient Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="w-full">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  SELECT PATIENT FOR CONSULTATION
                </label>
                <select
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-bold"
                >
                  <option>sk strategies (VARA-1002) — 45y/Female • General Medicine</option>
                  <option>Deepak Rao (VARA-1001) — 38y/Male • Cardiology / Post-PTCA</option>
                  <option>P. Lakshmi Devi (VARA-1003) — 52y/Female • Orthopedics / Joint Care</option>
                  <option>M. Venkata Reddy (VARA-1004) — 58y/Male • General Surgery</option>
                </select>
              </div>
            </div>

            {/* Note Mode Switcher */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-emerald-700" />
                <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                  CONSULTATION RECORD & DIAGNOSTICS
                </span>
              </div>

              <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveNoteTab('soap')}
                  className={`rounded-lg px-3 py-1 transition-all ${
                    activeNoteTab === 'soap' ? 'bg-[#0c3b28] text-white shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  SOAP Note Mode
                </button>
                <button
                  type="button"
                  onClick={() => setActiveNoteTab('general')}
                  className={`rounded-lg px-3 py-1 transition-all ${
                    activeNoteTab === 'general' ? 'bg-[#0c3b28] text-white shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  General Notes
                </button>
              </div>
            </div>

            {/* 4 SOAP Quadrants / Inputs */}
            {activeNoteTab === 'soap' ? (
              <div className="space-y-3 text-xs">
                {/* S - Subjective */}
                <div className="rounded-xl border border-slate-200 p-3 bg-slate-50/50 space-y-1">
                  <span className="font-extrabold text-emerald-900 font-mono text-[11px]">
                    S - SUBJECTIVE (SYMPTOMS & CLINICAL HISTORY)
                  </span>
                  <textarea
                    rows={2}
                    value={subjective}
                    onChange={(e) => setSubjective(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs text-slate-800 outline-none focus:border-emerald-600 font-medium"
                  />
                </div>

                {/* O - Objective */}
                <div className="rounded-xl border border-slate-200 p-3 bg-slate-50/50 space-y-1">
                  <span className="font-extrabold text-blue-900 font-mono text-[11px]">
                    O - OBJECTIVE (CLINICAL VITALS & PHYSICAL EXAM)
                  </span>
                  <textarea
                    rows={2}
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs text-slate-800 outline-none focus:border-emerald-600 font-medium"
                  />
                </div>

                {/* A - Assessment */}
                <div className="rounded-xl border border-slate-200 p-3 bg-slate-50/50 space-y-1">
                  <span className="font-extrabold text-amber-900 font-mono text-[11px]">
                    A - ASSESSMENT (PRIMARY DIAGNOSIS & ICD-10)
                  </span>
                  <textarea
                    rows={2}
                    value={assessment}
                    onChange={(e) => setAssessment(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs text-slate-800 outline-none focus:border-emerald-600 font-medium"
                  />
                </div>

                {/* P - Plan */}
                <div className="rounded-xl border border-slate-200 p-3 bg-slate-50/50 space-y-1">
                  <span className="font-extrabold text-purple-900 font-mono text-[11px]">
                    P - PLAN (MEDICATIONS, INVESTIGATIONS & COUNSELING)
                  </span>
                  <textarea
                    rows={3}
                    value={planText}
                    onChange={(e) => setPlanText(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs text-slate-800 outline-none focus:border-emerald-600 font-medium font-mono"
                  />
                </div>
              </div>
            ) : (
              <textarea
                rows={10}
                placeholder="Enter free-form doctor clinical observations, surgical notes, or discharge orders..."
                className="w-full rounded-xl border border-slate-300 p-3 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
              />
            )}
          </div>
        </div>

        {/* Right Column (5 cols): LIVE PRESCRIPTION DESK matching Image 9 */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Pill className="h-4 w-4 text-emerald-700" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  Prescription Desk (Rx)
                </h3>
              </div>
              <span className="rounded-full bg-slate-100 text-slate-700 text-xs font-bold px-2 py-0.5">
                {prescriptions.length} Meds
              </span>
            </div>

            {/* Prescriptions Table */}
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {prescriptions.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-400">
                  No medicines prescribed yet. Click quick medication pills above to add instantly.
                </div>
              ) : (
                prescriptions.map((rx, idx) => (
                  <div
                    key={rx.id}
                    className="rounded-xl border border-slate-200 p-3 bg-slate-50 space-y-1.5 text-xs hover:border-emerald-300 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-extrabold text-slate-900">
                          {idx + 1}. {rx.name}
                        </span>
                        <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                          Dosage: <strong>{rx.dosage}</strong> • Freq: <strong>{rx.frequency}</strong>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveRx(rx.id)}
                        className="text-slate-400 hover:text-rose-600 p-0.5"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-slate-200/60">
                      <span>Duration: <strong>{rx.duration}</strong></span>
                      <span className="italic text-emerald-800 font-medium">{rx.instructions}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* 5. DOCTOR'S NEXT FOLLOW-UP ADVICE (SYNCED TO PATIENT PORTAL) */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-900 flex items-center gap-1.5 font-mono">
                  <Clock className="h-4 w-4 text-amber-600" />
                  ADVISE NEXT FOLLOW-UP (SYNCED TO PATIENT PORTAL):
                </span>
                <span className="text-[10px] text-amber-800 font-bold bg-amber-200/70 rounded px-1.5 py-0.5">
                  5/10 Day Patient Reminder
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[5, 10, 14, 30].map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => setFollowUpInterval(days)}
                    className={`rounded-lg px-3 py-1 font-bold text-xs transition-all cursor-pointer ${
                      followUpInterval === days
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-100'
                    }`}
                  >
                    After {days} Days
                  </button>
                ))}
              </div>

              <div>
                <input
                  type="text"
                  value={followUpNote}
                  onChange={(e) => setFollowUpNote(e.target.value)}
                  placeholder="Doctor's instructions & reason for next visit (e.g., fasting tests, BP review)..."
                  className="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs text-slate-800 outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Save & Print Actions */}
            <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  try {
                    const all = getStoredFollowUps();
                    const today = new Date();
                    const targetDate = new Date(today.getTime() + followUpInterval * 24 * 60 * 60 * 1000);
                    const dueDateStr = targetDate.toISOString().split('T')[0];
                    const isSk = selectedPatient.includes('VARA-1002');
                    const newFup: FollowUpRecord = {
                      id: `fup-${Date.now()}`,
                      uhid: isSk ? 'VARA-1002' : 'CS-2026-001041',
                      patientName: selectedPatient.split(' (')[0],
                      patientPhone: isSk ? '8560303216' : '+91 98765 43210',
                      doctorName: 'Dr. K. Ramesh, MD, DM',
                      doctorRole: 'Senior Consultant Interventional Cardiologist',
                      department: 'Cardiology',
                      roomNumber: 'OPD Room 204, 2nd Floor',
                      prescribedDate: today.toISOString().split('T')[0],
                      intervalDays: followUpInterval,
                      dueDate: dueDateStr,
                      timeSlot: '10:30 AM',
                      followUpType: 'Medication Adjustment',
                      reason: `${followUpInterval}-Day Review: ${followUpNote}`,
                      doctorInstructions: followUpNote,
                      preparationChecklist: [
                        'Overnight fasting if blood sugar / lipid profile repeated',
                        'Bring daily home blood pressure or blood glucose diary',
                        'Bring ongoing prescription & medication strips',
                      ],
                      status: 'Scheduled',
                      whatsappReminderSent: true,
                      smsReminderSent: true,
                      patientConfirmed: false,
                    };
                    saveFollowUps([newFup, ...all]);
                  } catch (e) {
                    console.error(e);
                  }
                  setAlertBanner(`Prescription & ${followUpInterval}-Day Follow-Up saved! Synced to Patient Portal.`);
                  setTimeout(() => setAlertBanner(null), 3500);
                }}
                className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 px-4 py-2 text-xs font-bold transition-all cursor-pointer"
              >
                Save Consultation &amp; Issue Follow-Up
              </button>

              <button
                type="button"
                onClick={handlePrintRx}
                className="rounded-xl bg-[#881337] hover:bg-[#70102d] text-white px-4 py-2 text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center gap-1.5"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Branded Rx</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-QUADRANT SOAP TEMPLATE BROWSER MODAL matching Reference Image 10 */}
      {isTemplateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-4xl rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-800 border border-rose-200">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Multi-Specialty Clinical Note Templates (EMR / SOAP)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Instantly load evidence-based clinical protocols for Cardiology, Orthopedics, General Surgery, & Diabetology.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsTemplateModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 2-Column Split: Template List (Left) and 4-Quadrant Preview (Right) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-1 min-h-0 overflow-hidden">
              {/* Left Column (4 cols): Template List */}
              <div className="md:col-span-4 space-y-2.5 overflow-y-auto pr-1">
                {PRECONFIGURED_SOAP_TEMPLATES.map((tmpl) => {
                  const isSelected = selectedTemplate.id === tmpl.id;
                  return (
                    <div
                      key={tmpl.id}
                      onClick={() => setSelectedTemplate(tmpl)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer space-y-1 ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/50 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-extrabold text-slate-900 truncate">{tmpl.title}</span>
                      </div>
                      <span className="rounded bg-slate-100 text-slate-600 text-[10px] font-bold px-1.5 py-0.2">
                        {tmpl.department}
                      </span>
                      <p className="text-[10px] text-slate-500 line-clamp-2 pt-0.5">{tmpl.indication}</p>
                    </div>
                  );
                })}
              </div>

              {/* Right Column (8 cols): 4 Quadrants Preview matching Image 10 */}
              <div className="md:col-span-8 border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-4 overflow-y-auto">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div>
                    <h4 className="text-sm font-black text-slate-900 uppercase">
                      {selectedTemplate.title}
                    </h4>
                    <span className="text-xs text-slate-500">{selectedTemplate.department}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLoadTemplate(selectedTemplate)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#881337] hover:bg-[#70102d] text-white px-4 py-2 text-xs font-bold transition-all shadow-sm cursor-pointer"
                  >
                    <Check className="h-4 w-4" />
                    <span>Load This Template</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* S */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
                    <span className="font-extrabold text-emerald-800 font-mono text-[11px]">
                      S - SUBJECTIVE (SYMPTOMS & HISTORY)
                    </span>
                    <p className="text-slate-700 leading-relaxed text-[11px]">
                      {selectedTemplate.subjective}
                    </p>
                  </div>

                  {/* O */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
                    <span className="font-extrabold text-blue-800 font-mono text-[11px]">
                      O - OBJECTIVE (CLINICAL VITALS)
                    </span>
                    <p className="text-slate-700 leading-relaxed text-[11px]">
                      {selectedTemplate.objective}
                    </p>
                  </div>

                  {/* A */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
                    <span className="font-extrabold text-amber-800 font-mono text-[11px]">
                      A - ASSESSMENT (DIAGNOSIS)
                    </span>
                    <p className="text-slate-700 leading-relaxed text-[11px]">
                      {selectedTemplate.assessment}
                    </p>
                  </div>

                  {/* P */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
                    <span className="font-extrabold text-purple-800 font-mono text-[11px]">
                      P - PLAN (MEDICATIONS & INVESTIGATIONS)
                    </span>
                    <p className="text-slate-700 leading-relaxed text-[11px] whitespace-pre-line font-mono">
                      {selectedTemplate.plan}
                    </p>
                  </div>
                </div>

                {/* Diet Advice Box */}
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs space-y-1">
                  <span className="font-bold text-amber-900 font-mono text-[11px]">
                    🥗 CLINICAL DIET & NUTRITION RECOMMENDATIONS:
                  </span>
                  <p className="text-amber-800 text-[11px]">{selectedTemplate.dietAdvice}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
