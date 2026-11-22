import Link from 'next/link';
import { HeartPulse, Activity, Stethoscope, BedDouble, ArrowRight } from 'lucide-react';

const DEPARTMENTS = [
  {
    name: 'Cardiology & Interventional CCU',
    description: 'Flat-panel digital Cath Lab, coronary angiography, primary angioplasty (PCI), pacemaker implantation, and acute cardiac care.',
    hod: 'Dr. Suresh Mehta, MD, DM (Cardiology)',
    procedures: ['Primary Coronary Angioplasty', '2D Echocardiography', 'Holter Monitoring', 'Cardiac Resynchronization'],
  },
  {
    name: 'Orthopedics & Joint Replacement',
    description: 'Specialized center for primary and revision total knee and hip replacements, arthroscopic ligament reconstruction, and complex trauma.',
    hod: 'Dr. Ananya Gupta, MS (Ortho), Fellowship Joint Replacement',
    procedures: ['Total Knee Arthroplasty (TKR)', 'Total Hip Replacement (THR)', 'ACL/PCL Knee Reconstruction', 'Spine Decompression'],
  },
  {
    name: 'General Medicine & Diabetology',
    description: 'Adult multisystem disease management, uncontrolled diabetes clinics, hypertension control, geriatric medicine, and chronic fever diagnostics.',
    hod: 'Dr. Priya Joshi, MD (General Medicine)',
    procedures: ['Glycemic Control Protocol', 'Hypertensive Emergency Management', 'Adult Vaccination', 'Infectious Disease Surveillance'],
  },
  {
    name: 'Pediatrics & Neonatal ICU (NICU)',
    description: 'Dedicated tertiary pediatric inpatient wing and Level-III NICU equipped with infant warmers, phototherapy, and pediatric ventilation.',
    hod: 'Dr. Vikram Reddy, MD (Pediatrics), DNB',
    procedures: ['Neonatal Resuscitation', 'Pediatric Vaccination Programs', 'Growth & Development Assessments', 'Pediatric Pulmonology'],
  },
];

export default function DepartmentsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Clinical Specialities</span>
        <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">Our Medical Departments</h1>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          Comprehensive clinical excellence across core super-specialities supported by 24x7 diagnostics and critical care.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DEPARTMENTS.map((dept, idx) => (
          <div key={idx} className="rounded-xl border border-brand-border bg-white p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-lg text-brand-text">{dept.name}</h3>
            <p className="text-xs text-brand-text-secondary leading-relaxed">{dept.description}</p>
            <div className="rounded-lg bg-brand-bg p-3 text-xs">
              <strong className="text-brand-text">Head of Department:</strong>{' '}
              <span className="text-brand-primary font-medium">{dept.hod}</span>
            </div>
            <div>
              <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Key Clinical Procedures:</h4>
              <ul className="grid grid-cols-2 gap-1.5 text-xs text-brand-text">
                {dept.procedures.map((p, pIdx) => (
                  <li key={pIdx} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:text-brand-primary-dark pt-2"
            >
              Consult This Department →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
