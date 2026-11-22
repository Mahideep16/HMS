import type { Consultation } from './types';

const CONSULTATIONS_STORAGE_KEY = 'caresphere_consultations_data';

export const INITIAL_CONSULTATIONS: Consultation[] = [
  {
    id: 'cns-001',
    appointmentId: 'apt-001',
    patientId: 'pat-001',
    patientName: 'Anita Sharma',
    uhid: 'CS-2026-001041',
    doctorId: 'doc-001',
    doctorName: 'Dr. Suresh Mehta',
    department: 'Cardiology',
    date: '2026-11-13',
    chiefComplaints: 'Patient complains of exertion dyspnea for 2 weeks, occasional chest heaviness.',
    vitals: {
      bloodPressureSystolic: 130,
      bloodPressureDiastolic: 84,
      heartRate: 78,
      temperature: 98.4,
      respiratoryRate: 18,
      spO2: 98,
      weightKg: 64,
      heightCm: 162,
      bmi: 24.4,
      recordedAt: '09:05 AM',
    },
    icd10Diagnosis: 'I25.10 - Atherosclerotic heart disease of native coronary artery without angina pectoris',
    clinicalNotes: 'Cardiovascular examination reveals regular S1, S2 without murmurs. Lungs clear to auscultation bilaterally. Advised conservative medication regimen and ambulatory 2D-ECHO.',
    prescriptions: [
      {
        id: 'rx-1',
        medicineName: 'Tab. Telmisartan',
        dosage: '40 mg',
        frequency: '1-0-0 (Morning after food)',
        durationDays: 30,
        instructions: 'Monitor BP weekly',
      },
      {
        id: 'rx-2',
        medicineName: 'Tab. Rosuvastatin',
        dosage: '10 mg',
        frequency: '0-0-1 (Night after food)',
        durationDays: 30,
        instructions: 'Lipid control',
      },
    ],
    labOrders: [
      {
        id: 'lab-ord-1',
        testName: 'Complete Lipid Profile',
        department: 'Biochemistry',
        priority: 'normal',
        notes: 'Fasting 12 hours required',
      },
      {
        id: 'lab-ord-2',
        testName: '2D Echocardiography',
        department: 'Non-Invasive Cardiology',
        priority: 'normal',
        notes: 'Assess EF and wall motion',
      },
    ],
    followUpDate: '2026-12-13',
    status: 'finalized',
  },
];

export function getStoredConsultations(): Consultation[] {
  if (typeof window === 'undefined') return INITIAL_CONSULTATIONS;

  try {
    const raw = localStorage.getItem(CONSULTATIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(CONSULTATIONS_STORAGE_KEY, JSON.stringify(INITIAL_CONSULTATIONS));
      return INITIAL_CONSULTATIONS;
    }
    return JSON.parse(raw) as Consultation[];
  } catch (e) {
    console.error('Failed to parse stored consultations', e);
    return INITIAL_CONSULTATIONS;
  }
}

export function saveConsultationRecord(consultation: Consultation): void {
  if (typeof window === 'undefined') return;
  const list = getStoredConsultations();
  const existingIdx = list.findIndex((c) => c.appointmentId === consultation.appointmentId);
  let updated: Consultation[];

  if (existingIdx !== -1) {
    updated = [...list];
    updated[existingIdx] = consultation;
  } else {
    updated = [consultation, ...list];
  }

  try {
    localStorage.setItem(CONSULTATIONS_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to persist consultation', e);
  }
}

export function getConsultationByAppointmentId(aptId: string): Consultation | undefined {
  const list = getStoredConsultations();
  return list.find((c) => c.appointmentId === aptId);
}
