import type { MARItem, NursingHandover } from './types';

const MAR_STORAGE_KEY = 'caresphere_mar_data';
const HANDOVER_STORAGE_KEY = 'caresphere_handover_data';

export const INITIAL_MAR_ITEMS: MARItem[] = [
  {
    id: 'mar-001',
    admissionId: 'adm-001',
    patientName: 'Rahul Verma',
    bedNumber: 'ICU-01',
    medicineName: 'Inj. Heparin',
    dosage: '5000 IU',
    route: 'IV Bolus',
    scheduledTime: '09:00 AM',
    status: 'administered',
    administeredAt: '09:05 AM',
    administeredBy: 'Staff Nurse Sunitha (RN)',
  },
  {
    id: 'mar-002',
    admissionId: 'adm-001',
    patientName: 'Rahul Verma',
    bedNumber: 'ICU-01',
    medicineName: 'Tab. Clopidogrel',
    dosage: '75 mg',
    route: 'Oral',
    scheduledTime: '10:00 AM',
    status: 'administered',
    administeredAt: '10:00 AM',
    administeredBy: 'Staff Nurse Sunitha (RN)',
  },
  {
    id: 'mar-003',
    admissionId: 'adm-001',
    patientName: 'Rahul Verma',
    bedNumber: 'ICU-01',
    medicineName: 'Inj. Pantoprazole',
    dosage: '40 mg',
    route: 'IV',
    scheduledTime: '02:00 PM',
    status: 'pending',
  },
  {
    id: 'mar-004',
    admissionId: 'adm-004',
    patientName: 'K. Sitaram',
    bedNumber: 'GW-01',
    medicineName: 'Nebulization Levolin + Budecort',
    dosage: '1 Respule',
    route: 'Inhalation',
    scheduledTime: '11:00 AM',
    status: 'pending',
  },
  {
    id: 'mar-005',
    admissionId: 'adm-004',
    patientName: 'K. Sitaram',
    bedNumber: 'GW-01',
    medicineName: 'Inj. Ceftriaxone',
    dosage: '1 gm',
    route: 'IV in 100ml NS',
    scheduledTime: '12:00 PM',
    status: 'pending',
  },
];

export const INITIAL_HANDOVERS: NursingHandover[] = [
  {
    id: 'hnd-001',
    shift: 'Morning',
    nurseName: 'Sister Maria Fernandez (Head Nurse)',
    wardName: 'ICU / CCU',
    patientCensus: 16,
    criticalPatientsCount: 3,
    handoverNotes: 'Bed ICU-01 (Rahul Verma) on cardiac monitor; repeat Troponin-T ordered at 12:00 PM. Vitals stable on Heparin infusion. Bed ICU-03 post-op day 1 extubated.',
    timestamp: '08:00 AM',
  },
  {
    id: 'hnd-002',
    shift: 'Morning',
    nurseName: 'Sister Sunitha G.',
    wardName: 'General Medical Ward',
    patientCensus: 42,
    criticalPatientsCount: 1,
    handoverNotes: 'GW-01 (K. Sitaram) SpO2 93% on room air, keep 2L O2 by nasal cannula. Bed GW-06 scheduled for ultrasound at 11:30 AM.',
    timestamp: '08:00 AM',
  },
];

export function getStoredMAR(): MARItem[] {
  if (typeof window === 'undefined') return INITIAL_MAR_ITEMS;
  try {
    const raw = localStorage.getItem(MAR_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(MAR_STORAGE_KEY, JSON.stringify(INITIAL_MAR_ITEMS));
      return INITIAL_MAR_ITEMS;
    }
    return JSON.parse(raw) as MARItem[];
  } catch (e) {
    console.error('Failed to parse MAR', e);
    return INITIAL_MAR_ITEMS;
  }
}

export function saveMAR(items: MARItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MAR_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to persist MAR', e);
  }
}

export function markMARAdministered(id: string, nurseName: string): void {
  const items = getStoredMAR();
  const item = items.find((m) => m.id === id);
  if (item) {
    item.status = 'administered';
    item.administeredAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    item.administeredBy = nurseName;
    saveMAR(items);
  }
}

export function getStoredHandovers(): NursingHandover[] {
  if (typeof window === 'undefined') return INITIAL_HANDOVERS;
  try {
    const raw = localStorage.getItem(HANDOVER_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(HANDOVER_STORAGE_KEY, JSON.stringify(INITIAL_HANDOVERS));
      return INITIAL_HANDOVERS;
    }
    return JSON.parse(raw) as NursingHandover[];
  } catch (e) {
    console.error('Failed to parse handovers', e);
    return INITIAL_HANDOVERS;
  }
}

export function saveHandoverRecord(handover: NursingHandover): void {
  if (typeof window === 'undefined') return;
  const list = getStoredHandovers();
  try {
    localStorage.setItem(HANDOVER_STORAGE_KEY, JSON.stringify([handover, ...list]));
  } catch (e) {
    console.error('Failed to persist handover', e);
  }
}
