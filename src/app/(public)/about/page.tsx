import Link from 'next/link';
import { Award, ShieldCheck, HeartPulse, Target, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">About CareSphere</span>
        <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">
          A Legacy of Trust, Clinical Precision & Humanity
        </h1>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          Founded to bridge the critical gap in Tier-2 tertiary healthcare, CareSphere Hospital combines the skill of renowned medical faculty with state-of-the-art diagnostic technology.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl border border-brand-border bg-white p-6 space-y-3 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
            <Target className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-base text-brand-text">Our Mission</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            To provide compassionate, accessible, and evidence-based clinical care to every patient regardless of socioeconomic background.
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-6 space-y-3 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
            <HeartPulse className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-base text-brand-text">Clinical Philosophy</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            Strict adherence to NABH safety protocols, antibiotic stewardship, minimal cross-infection rates, and zero tolerance for unethical procedures.
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-6 space-y-3 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
            <Award className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-base text-brand-text">Accreditation</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            Accredited by National Accreditation Board for Hospitals & Healthcare Providers (NABH 5th edition) & AERB diagnostic safety standards.
          </p>
        </div>
      </div>

      {/* Leadership & Facility Stats */}
      <div className="rounded-2xl border border-brand-border bg-white p-8 shadow-xs space-y-6">
        <h2 className="text-xl font-bold text-brand-text">Institutional Overview (Tier-2 Multispeciality Hub)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="rounded-lg bg-brand-bg p-4">
            <p className="text-3xl font-black text-brand-text">150</p>
            <p className="text-xs text-brand-text-secondary mt-1">Operational Beds</p>
          </div>
          <div className="rounded-lg bg-brand-bg p-4">
            <p className="text-3xl font-black text-brand-primary">16</p>
            <p className="text-xs text-brand-text-secondary mt-1">Intensive Care Units</p>
          </div>
          <div className="rounded-lg bg-brand-bg p-4">
            <p className="text-3xl font-black text-brand-text">4</p>
            <p className="text-xs text-brand-text-secondary mt-1">Laminar Flow Modular OTs</p>
          </div>
          <div className="rounded-lg bg-brand-bg p-4">
            <p className="text-3xl font-black text-brand-primary">35,000+</p>
            <p className="text-xs text-brand-text-secondary mt-1">Patients Treated Annually</p>
          </div>
        </div>
      </div>
    </div>
  );
}
