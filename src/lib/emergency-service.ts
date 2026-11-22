import type { EmergencyTriage } from './types';

const EMERGENCY_STORAGE_KEY = 'caresphere_emergency_data';

export const INITIAL_EMERGENCY_CASES: EmergencyTriage[] = [
  {
    id: 'emg-001',
    emergencyNumber: 'EMG-2026-081',
    patientName: 'Devender Reddy',
    uhid: 'CS-2026-001048',
    age: 52,
    gender: 'Male',
    category: 'red',
    chiefComplaint: 'Acute chest pain radiating to left arm, diaphoretic, severe hypotension',
    arrivalTime: '08:45 AM',
    assignedDoctor: 'Dr. Suresh Mehta (Cardiology)',
    status: 'stabilizing',
    bp: '90/60',
    spO2: 92,
    pulse: 115,
  },
  {
    id: 'emg-002',
    emergencyNumber: 'EMG-2026-082',
    patientName: 'K. Srilatha',
    uhid: 'CS-2026-001049',
    age: 29,
    gender: 'Female',
    category: 'yellow',
    chiefComplaint: 'Road traffic injury with right tibia laceration and fracture deformity',
    arrivalTime: '09:05 AM',
    assignedDoctor: 'Dr. Ananya Gupta (Orthopedics)',
    status: 'triaged',
    bp: '124/82',
    spO2: 98,
    pulse: 88,
  },
  {
    id: 'emg-003',
    emergencyNumber: 'EMG-2026-083',
    patientName: 'Master Ayaan',
    age: 4,
    gender: 'Male',
    category: 'yellow',
    chiefComplaint: 'High-grade febrile seizure episode, post-ictal drowsiness',
    arrivalTime: '09:20 AM',
    assignedDoctor: 'Dr. Vikram Reddy (Pediatrics)',
    status: 'stabilizing',
    bp: '100/65',
    spO2: 96,
    pulse: 130,
  },
  {
    id: 'emg-004',
    emergencyNumber: 'EMG-2026-084',
    patientName: 'Subhash Chandra',
    age: 63,
    gender: 'Male',
    category: 'green',
    chiefComplaint: 'Minor scalp contusion following fall, conscious and oriented GCS 15/15',
    arrivalTime: '09:35 AM',
    assignedDoctor: 'Dr. Priya Joshi (General Medicine)',
    status: 'triaged',
    bp: '136/86',
    spO2: 99,
    pulse: 76,
  },
];

export function getStoredEmergencyCases(): EmergencyTriage[] {
  if (typeof window === 'undefined') return INITIAL_EMERGENCY_CASES;
  try {
    const raw = localStorage.getItem(EMERGENCY_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(EMERGENCY_STORAGE_KEY, JSON.stringify(INITIAL_EMERGENCY_CASES));
      return INITIAL_EMERGENCY_CASES;
    }
    return JSON.parse(raw) as EmergencyTriage[];
  } catch (e) {
    console.error('Failed to parse emergency data', e);
    return INITIAL_EMERGENCY_CASES;
  }
}

export function saveEmergencyCases(cases: EmergencyTriage[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(EMERGENCY_STORAGE_KEY, JSON.stringify(cases));
  } catch (e) {
    console.error('Failed to persist emergency data', e);
  }
}

export function registerEmergencyPatient(data: {
  patientName: string;
  uhid?: string;
  age: number;
  gender: string;
  category: EmergencyTriage['category'];
  chiefComplaint: string;
  assignedDoctor: string;
  bp?: string;
  spO2?: number;
  pulse?: number;
}): EmergencyTriage {
  const cases = getStoredEmergencyCases();
  const emergencyNumber = `EMG-${new Date().getFullYear()}-${String(85 + cases.length).padStart(3, '0')}`;

  const newCase: EmergencyTriage = {
    id: `emg-${Date.now()}`,
    emergencyNumber,
    ...data,
    arrivalTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: data.category === 'red' ? 'stabilizing' : 'triaged',
  };

  const updated = [newCase, ...cases];
  saveEmergencyCases(updated);
  return newCase;
}

export function updateEmergencyStatus(
  id: string,
  newStatus: EmergencyTriage['status']
): void {
  const cases = getStoredEmergencyCases();
  const item = cases.find((c) => c.id === id);
  if (item) {
    item.status = newStatus;
    saveEmergencyCases(cases);
  }
}
