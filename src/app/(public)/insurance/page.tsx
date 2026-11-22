import Link from 'next/link';
import { ShieldCheck, CheckCircle2, FileText, Phone } from 'lucide-react';

const INSURANCE_PARTNERS = [
  'Star Health & Allied Insurance',
  'HDFC ERGO General Insurance',
  'ICICI Lombard General Insurance',
  'Care Health Insurance (Religare)',
  'Bajaj Allianz General Insurance',
  'Niva Bupa Health Insurance (Max Bupa)',
  'Aditya Birla Health Insurance',
  'Tata AIG General Insurance',
  'The New India Assurance Co.',
  'United India Insurance Company',
  'National Insurance Company',
  'Oriental Insurance Company',
];

const TPA_PARTNERS = [
  'Medi Assist India TPA Pvt Ltd',
  'Family Health Plan Insurance TPA (FHPL)',
  'Vidal Health Insurance TPA Pvt Ltd',
  'Heritage Health TPA',
  'Paramount Health Services & Insurance TPA',
  'MDIndia Health Insurance TPA',
  'Raksha Health Insurance TPA',
  'Health Insurance TPA of India',
];

export default function InsurancePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Cashless Hospitalization</span>
        <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">Empanelled Insurance & TPAs</h1>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          CareSphere maintains direct cashless billing agreements with major health insurance companies and Third Party Administrators (TPAs) across India.
        </p>
      </div>

      {/* Cashless Desk Process */}
      <div className="rounded-2xl border border-brand-border bg-white p-8 shadow-xs space-y-6">
        <h2 className="text-xl font-bold text-brand-text">How Cashless Hospitalization Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs text-brand-text">
          <div className="p-4 rounded-xl bg-brand-bg space-y-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-white font-bold text-xs">
              1
            </span>
            <strong className="block text-sm">Present Health Card</strong>
            <p className="text-brand-text-secondary">Submit your policy card, Aadhaar card, and doctor's admission advice at the TPA desk.</p>
          </div>
          <div className="p-4 rounded-xl bg-brand-bg space-y-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-white font-bold text-xs">
              2
            </span>
            <strong className="block text-sm">Pre-Authorization</strong>
            <p className="text-brand-text-secondary">Our TPA coordinators dispatch the pre-auth query directly to your insurer within 2 hours.</p>
          </div>
          <div className="p-4 rounded-xl bg-brand-bg space-y-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-white font-bold text-xs">
              3
            </span>
            <strong className="block text-sm">Initial Approval</strong>
            <p className="text-brand-text-secondary">Inpatient admission proceeds immediately without advance security deposit once approved.</p>
          </div>
          <div className="p-4 rounded-xl bg-brand-bg space-y-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-white font-bold text-xs">
              4
            </span>
            <strong className="block text-sm">Final Settlement</strong>
            <p className="text-brand-text-secondary">Upon discharge, final hospital bills are processed directly with the insurer; you pay only non-medical items.</p>
          </div>
        </div>
      </div>

      {/* Lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-lg text-brand-text flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-brand-primary" />
            Empanelled Insurance Companies
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-text">
            {INSURANCE_PARTNERS.map((p, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2 rounded bg-brand-bg/60">
                <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-lg text-brand-text flex items-center gap-2">
            <FileText className="h-5 w-5 text-brand-primary" />
            Recognized Third Party Administrators (TPAs)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-text">
            {TPA_PARTNERS.map((t, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2 rounded bg-brand-bg/60">
                <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
