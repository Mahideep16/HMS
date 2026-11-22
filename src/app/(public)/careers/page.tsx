import Link from 'next/link';
import { Briefcase, CheckCircle2 } from 'lucide-react';

export default function CareersPage() {
  const openings = [
    { title: 'Consultant Interventional Cardiologist', dept: 'Cardiology', exp: '3+ Yrs Post DM/DNB', type: 'Full Time' },
    { title: 'ICU / Critical Care Staff Nurses (RN)', dept: 'Nursing Services', exp: '1–4 Yrs Experience in ICU', type: 'Shift Duty' },
    { title: 'Senior Medical Lab Technologist', dept: 'Pathology & LIS', exp: 'B.Sc/M.Sc MLT', type: 'Full Time' },
    { title: 'Emergency Casualty Medical Officer (CMO)', dept: 'Emergency & Trauma', exp: 'MBBS with ACLS/ATLS', type: '24x7 Roster' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Join Our Medical Team</span>
        <h1 className="text-4xl font-extrabold text-brand-text">Careers at CareSphere</h1>
        <p className="text-sm text-brand-text-secondary">
          Build an impactful healthcare career in a collaborative, patient-first, and technologically advanced hospital environment.
        </p>
      </div>

      <div className="space-y-4">
        {openings.map((job, idx) => (
          <div key={idx} className="rounded-xl border border-brand-border bg-white p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-base text-brand-text">{job.title}</h3>
              <p className="text-xs text-brand-primary font-medium mt-0.5">{job.dept} • {job.exp}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{job.type}</span>
              <a
                href="mailto:careers@caresphere.hospital"
                className="rounded-lg bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-primary-dark shadow-2xs"
              >
                Apply via CV
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
