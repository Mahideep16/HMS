import Link from 'next/link';
import { ShieldCheck, Lock, FileText, CheckCircle2 } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-2 border-b border-brand-border pb-6">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Compliance & Legal</span>
        <h1 className="text-3xl font-extrabold text-brand-text">Patient Privacy Policy & Data Protection</h1>
        <p className="text-xs text-brand-text-secondary">
          Compliant with Digital Personal Data Protection Act (DPDP Act 2023), EHR Standards of India, and NABH 5th Edition.
        </p>
      </div>

      <div className="space-y-6 text-xs text-brand-text leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-brand-text">1. Collection of Health & Identifiable Information</h2>
          <p className="text-brand-text-secondary">
            CareSphere Hospital collects demographic data (Name, Date of Birth, Gender, Address, Phone, Email) and protected health information (PHI) including symptoms, diagnostic investigations, laboratory results, radiological scans, prescriptions, and surgical history exclusively for clinical diagnosis and continuous treatment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-brand-text">2. Access Control & Patient Confidentiality</h2>
          <p className="text-brand-text-secondary">
            All medical records are secured under Role-Based Access Control (RBAC). Only the patient's attending physicians, authorized nursing care teams, and laboratory pathologists possess authorization to view relevant portions of clinical data. Patients access their individual health records via secure authenticated sessions in the CareSphere Patient Portal.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-brand-text">3. Third Party Disclosures (TPA & Insurance)</h2>
          <p className="text-brand-text-secondary">
            Health information is shared with insurance providers and Third Party Administrators (TPAs) solely upon receipt of patient authorization for cashless pre-approval or reimbursement settlements. We do not sell or monetize patient data under any circumstances.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-brand-text">4. Patient Rights</h2>
          <p className="text-brand-text-secondary">
            You maintain the right to inspect your medical records, request corrections to verified contact details, obtain certified discharge summaries, and download digital diagnostic reports at zero cost through the Patient Portal.
          </p>
        </section>
      </div>
    </div>
  );
}
