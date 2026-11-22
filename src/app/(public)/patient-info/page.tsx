import Link from 'next/link';
import { BedDouble, Clock, ShieldCheck, HeartPulse, Phone } from 'lucide-react';

export default function PatientInfoPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Patient Guide</span>
        <h1 className="text-4xl font-extrabold text-brand-text">Patient & Visitor Information</h1>
        <p className="text-sm text-brand-text-secondary">
          Essential hospital policies, visiting hours, admission checklists, and cafeteria services.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-3">
          <Clock className="h-6 w-6 text-brand-primary" />
          <h3 className="font-bold text-base text-brand-text">Visiting Hours</h3>
          <ul className="text-xs text-brand-text-secondary space-y-1">
            <li><strong>General Wards:</strong> 04:30 PM – 07:00 PM (1 Pass per patient)</li>
            <li><strong>ICU / CCU:</strong> 05:00 PM – 06:00 PM (1 Attendant only, PPE required)</li>
            <li>Children below 12 years are restricted from ICU corridors for infection control.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-3">
          <BedDouble className="h-6 w-6 text-brand-primary" />
          <h3 className="font-bold text-base text-brand-text">Inpatient Admission Checklist</h3>
          <ul className="text-xs text-brand-text-secondary space-y-1">
            <li>Valid Government Photo ID (Aadhaar / Voter ID / Passport)</li>
            <li>Previous medical records, prescription slips, and diagnostic films</li>
            <li>Health insurance policy card & corporate authorization letter if cashless</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
