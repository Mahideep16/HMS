import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-2 border-b border-brand-border pb-6">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Hospital Charter</span>
        <h1 className="text-3xl font-extrabold text-brand-text">Patient Rights & Hospital Terms</h1>
        <p className="text-xs text-brand-text-secondary">
          Standard terms governing outpatient consultations, inpatient admissions, and portal usage.
        </p>
      </div>

      <div className="space-y-6 text-xs text-brand-text leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-brand-text">1. Outpatient Consultations & Token System</h2>
          <p className="text-brand-text-secondary">
            Online appointments are prioritized based on verified arrival and assigned token numbers. Emergency casualties take clinical precedence over scheduled OPD slots. Appointment rescheduling or cancellations must occur at least 2 hours prior to the slot.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-brand-text">2. Billing & Inpatient Deposits</h2>
          <p className="text-brand-text-secondary">
            Emergency stabilization is administered without advance deposit. For elective admissions, initial advance deposits or approved TPA cashless pre-authorization letters are mandatory. Final itemized hospital invoices must be settled prior to discharge summary release.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-brand-text">3. Patient Dignity & Safety</h2>
          <p className="text-brand-text-secondary">
            Every patient is entitled to respectful care, privacy during clinical examinations, informed consent prior to diagnostic and surgical procedures, and second opinions upon request.
          </p>
        </section>
      </div>
    </div>
  );
}
