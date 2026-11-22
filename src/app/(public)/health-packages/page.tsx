import Link from 'next/link';
import { CheckCircle2, Calendar } from 'lucide-react';

const HEALTH_PACKAGES = [
  {
    title: 'Essential Basic Health Screen',
    price: 999,
    description: 'Ideal for annual preventive screening for young adults.',
    tests: [
      'Complete Blood Count (CBC) with ESR',
      'Fasting Blood Glucose',
      'Lipid Profile (Cholesterol, HDL, LDL, Triglycerides)',
      'Urine Routine & Microscopic',
      'Blood Grouping & Rh Type',
      'Physician Consultation & BMI Review',
    ],
  },
  {
    title: 'Comprehensive Cardiac Wellness',
    price: 2499,
    popular: true,
    description: 'Designed for adults aged 35+ to assess heart and vascular health.',
    tests: [
      'Complete Hemogram (18 parameters)',
      'Comprehensive Lipid Profile',
      'HbA1c & Fasting Glucose',
      'Kidney Function Test (Serum Creatinine, BUN, Urea)',
      '12-Lead Resting ECG',
      '2D Echocardiogram with Color Doppler',
      'Senior Cardiologist Consultation',
    ],
  },
  {
    title: 'Senior Citizen Total Care Package',
    price: 3499,
    description: 'Extensive geriatric profile assessing metabolic, renal, liver and bone health.',
    tests: [
      'Complete Blood Count & ESR',
      'Liver Function Test (Bilirubin, SGOT, SGPT, Proteins)',
      'Kidney Function Test & Electrolytes',
      'Thyroid Profile (TSH)',
      'Serum Calcium & Vitamin D3 Screen',
      'Chest X-Ray PA View',
      'ECG & Ultrasound Abdomen',
      'Physician & Dietitian Review',
    ],
  },
];

export default function HealthPackagesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Preventive Health</span>
        <h1 className="text-4xl font-extrabold text-brand-text tracking-tight">Health Checkup Packages</h1>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          Comprehensive diagnostic packages designed for early detection, wellness monitoring, and chronic disease prevention.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {HEALTH_PACKAGES.map((pkg, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border p-6 flex flex-col justify-between space-y-6 bg-white shadow-xs ${
              pkg.popular ? 'border-brand-primary ring-2 ring-brand-primary/20' : 'border-brand-border'
            }`}
          >
            <div className="space-y-4">
              {pkg.popular && (
                <span className="inline-block rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
                  Most Popular Package
                </span>
              )}
              <h3 className="font-bold text-xl text-brand-text">{pkg.title}</h3>
              <p className="text-xs text-brand-text-secondary">{pkg.description}</p>
              <div className="text-3xl font-black text-brand-primary">
                ₹{pkg.price.toLocaleString()}
              </div>

              <div className="space-y-2 pt-2 border-t border-brand-border">
                <p className="text-xs font-bold text-brand-text uppercase tracking-wider">Included Diagnostics:</p>
                <ul className="space-y-1.5 text-xs text-brand-text">
                  {pkg.tests.map((t, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link
              href="/book-appointment"
              className="w-full text-center rounded-xl bg-brand-primary py-3 text-xs font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
            >
              Book Package Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
