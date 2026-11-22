import Link from 'next/link';
import { BedDouble, FlaskConical, Microscope, HeartPulse, ShieldCheck, Clock } from 'lucide-react';

export default function FacilitiesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Hospital Infrastructure</span>
        <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">World-Class Facilities</h1>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          Engineered for infection prevention, patient dignity, and critical care rapid response.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-3">
          <BedDouble className="h-8 w-8 text-brand-primary" />
          <h3 className="font-bold text-base text-brand-text">16-Bed Multidisciplinary ICU</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            Equipped with Dräger intensive care ventilators, central multiparameter telemetry, isolation cubicles, and dedicated 1:1 nursing ratios.
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-3">
          <HeartPulse className="h-8 w-8 text-brand-primary" />
          <h3 className="font-bold text-base text-brand-text">Flat Panel Digital Cath Lab</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            Siemens Artis Zee digital cardiac catheterization suite for coronary angiographies, emergency angioplasties, and structural heart therapies.
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-3">
          <Microscope className="h-8 w-8 text-brand-primary" />
          <h3 className="font-bold text-base text-brand-text">Advanced Diagnostic Imaging (RIS)</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            GE 32-Slice CT Scanner, high-resolution digital X-Ray (DR), color Doppler ultrasound, and digital echocardiography with instant PACS archiving.
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-3">
          <FlaskConical className="h-8 w-8 text-brand-primary" />
          <h3 className="font-bold text-base text-brand-text">24x7 Automated Pathology (LIS)</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            Fully automated biochemistry and hematology analyzers with barcoded vacuum tube sampling and panic value alerting.
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-3">
          <Clock className="h-8 w-8 text-red-600" />
          <h3 className="font-bold text-base text-brand-text">24x7 Casualty & Trauma Resuscitation</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            Color-coded emergency triage bays (Red/Yellow/Green), point-of-care ultrasound, defibrillators, and direct surgical transfer corridors.
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-3">
          <ShieldCheck className="h-8 w-8 text-brand-primary" />
          <h3 className="font-bold text-base text-brand-text">Modular Laminar OTs</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            Four class-100 HEPA air-filtered modular operating suites for orthopedic joint replacements, laparoscopy, and cardiothoracic surgery.
          </p>
        </div>
      </div>
    </div>
  );
}
