import type { Patient } from './types';

const PATIENTS_STORAGE_KEY = 'caresphere_patients_data';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'pat-001',
    uhid: 'CS-2026-001041',
    firstName: 'Anita',
    lastName: 'Sharma',
    dob: '1984-06-15',
    gender: 'Female',
    bloodGroup: 'B+',
    phone: '9845012345',
    email: 'anita.sharma@example.com',
    address: 'Flat 402, Green Valley Enclave, Sector 4',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    emergencyContactName: 'Ramesh Sharma',
    emergencyContactPhone: '9845099887',
    emergencyContactRelation: 'Spouse',
    allergies: 'Penicillin, Sulfa drugs',
    medicalHistory: 'Hypertension (diagnosed 2018), Mild Asthma',
    insuranceProvider: 'Star Health & Allied Insurance',
    policyNumber: 'SH-88492019-A',
    registeredAt: '2026-10-12T09:30:00Z',
    status: 'in-treatment',
  },
  {
    id: 'pat-002',
    uhid: 'CS-2026-001042',
    firstName: 'Vikram',
    lastName: 'Patel',
    dob: '1976-11-22',
    gender: 'Male',
    bloodGroup: 'O+',
    phone: '9712345678',
    email: 'vikram.patel@example.com',
    address: 'H.No 12-4-88, Banjara Hills Rd 12',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500034',
    emergencyContactName: 'Sunita Patel',
    emergencyContactPhone: '9712399881',
    emergencyContactRelation: 'Spouse',
    allergies: 'None reported',
    medicalHistory: 'Type-2 Diabetes Mellitus (on Metformin 500mg)',
    insuranceProvider: 'HDFC ERGO General Insurance',
    policyNumber: 'HE-99281744',
    registeredAt: '2026-10-15T11:15:00Z',
    status: 'active',
  },
  {
    id: 'pat-003',
    uhid: 'CS-2026-001043',
    firstName: 'Priya',
    lastName: 'Nair',
    dob: '1995-03-08',
    gender: 'Female',
    bloodGroup: 'A+',
    phone: '9876543210',
    email: 'priya.nair@example.com',
    address: 'Villa 14, Rainbow Meadows',
    city: 'Secunderabad',
    state: 'Telangana',
    pincode: '500003',
    emergencyContactName: 'K. Unnikrishnan Nair',
    emergencyContactPhone: '9876500001',
    emergencyContactRelation: 'Father',
    allergies: 'Dust, Pollen',
    medicalHistory: 'Migraine episodes',
    insuranceProvider: 'ICICI Lombard Health Care',
    policyNumber: 'IL-33829104',
    registeredAt: '2026-10-20T14:00:00Z',
    status: 'active',
  },
  {
    id: 'pat-004',
    uhid: 'CS-2026-001044',
    firstName: 'Suresh',
    lastName: 'Kumar',
    dob: '1962-09-18',
    gender: 'Male',
    bloodGroup: 'AB+',
    phone: '9440112233',
    email: 'suresh.kumar62@example.com',
    address: 'Plot 89, Vivekananda Colony, Kukatpally',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500072',
    emergencyContactName: 'Arun Kumar',
    emergencyContactPhone: '9440199882',
    emergencyContactRelation: 'Son',
    allergies: 'Aspirin (causes gastric irritation)',
    medicalHistory: 'CAD post-PTCA stenting (2021), Dyslipidemia',
    insuranceProvider: 'Care Health Insurance',
    policyNumber: 'CHI-9948201',
    registeredAt: '2026-10-25T10:00:00Z',
    status: 'active',
  },
  {
    id: 'pat-005',
    uhid: 'CS-2026-001045',
    firstName: 'Rahul',
    lastName: 'Verma',
    dob: '1990-12-05',
    gender: 'Male',
    bloodGroup: 'O-',
    phone: '9988776655',
    email: 'rahul.verma@example.com',
    address: 'Flat 101, Sri Sai Heights, Madhapur',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    emergencyContactName: 'Neha Verma',
    emergencyContactPhone: '9988711223',
    emergencyContactRelation: 'Sister',
    allergies: 'None',
    medicalHistory: 'Acute chest discomfort (Emergency admission under evaluation)',
    insuranceProvider: 'Bajaj Allianz Health Guard',
    policyNumber: 'BA-77492019',
    registeredAt: '2026-11-12T08:30:00Z',
    status: 'in-treatment',
  },
];

export function getStoredPatients(): Patient[] {
  if (typeof window === 'undefined') return INITIAL_PATIENTS;

  try {
    const raw = localStorage.getItem(PATIENTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PATIENTS_STORAGE_KEY, JSON.stringify(INITIAL_PATIENTS));
      return INITIAL_PATIENTS;
    }
    return JSON.parse(raw) as Patient[];
  } catch (e) {
    console.error('Failed to parse stored patients', e);
    return INITIAL_PATIENTS;
  }
}

export function savePatients(patients: Patient[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PATIENTS_STORAGE_KEY, JSON.stringify(patients));
  } catch (e) {
    console.error('Failed to persist patients', e);
  }
}

export function generateUHID(existingCount: number): string {
  const year = new Date().getFullYear();
  const sequence = String(1046 + existingCount).padStart(6, '0');
  return `CS-${year}-${sequence}`;
}

export function checkDuplicatePatient(
  phone: string,
  email?: string,
  firstName?: string,
  lastName?: string
): { isDuplicate: boolean; matchedPatient?: Patient; reason?: string } {
  const patients = getStoredPatients();

  // Check phone
  const cleanPhone = phone.trim().replace(/\D/g, '');
  const phoneMatch = patients.find(
    (p) => p.phone.replace(/\D/g, '') === cleanPhone
  );
  if (phoneMatch) {
    return {
      isDuplicate: true,
      matchedPatient: phoneMatch,
      reason: `Patient with phone number ${phone} already exists (UHID: ${phoneMatch.uhid}).`,
    };
  }

  // Check email if provided
  if (email && email.trim()) {
    const cleanEmail = email.trim().toLowerCase();
    const emailMatch = patients.find(
      (p) => p.email && p.email.trim().toLowerCase() === cleanEmail
    );
    if (emailMatch) {
      return {
        isDuplicate: true,
        matchedPatient: emailMatch,
        reason: `Patient with email ${email} already exists (UHID: ${emailMatch.uhid}).`,
      };
    }
  }

  // Check name match
  if (firstName && lastName) {
    const nameMatch = patients.find(
      (p) =>
        p.firstName.trim().toLowerCase() === firstName.trim().toLowerCase() &&
        p.lastName.trim().toLowerCase() === lastName.trim().toLowerCase()
    );
    if (nameMatch) {
      return {
        isDuplicate: true,
        matchedPatient: nameMatch,
        reason: `Potential duplicate: Patient "${firstName} ${lastName}" is already registered (UHID: ${nameMatch.uhid}).`,
      };
    }
  }

  return { isDuplicate: false };
}

export function registerNewPatient(
  patientData: Omit<Patient, 'id' | 'uhid' | 'registeredAt' | 'status'>
): { success: boolean; patient: Patient; error?: string } {
  const patients = getStoredPatients();

  // Generate unique UHID
  const uhid = generateUHID(patients.length);
  const id = `pat-${Date.now()}`;

  const newPatient: Patient = {
    ...patientData,
    id,
    uhid,
    registeredAt: new Date().toISOString(),
    status: 'active',
  };

  const updated = [newPatient, ...patients];
  savePatients(updated);

  return { success: true, patient: newPatient };
}

export function getPatientById(idOrUhid: string): Patient | undefined {
  const patients = getStoredPatients();
  return patients.find((p) => p.id === idOrUhid || p.uhid === idOrUhid);
}

export function updatePatient(
  id: string,
  updates: Partial<Omit<Patient, 'id' | 'uhid' | 'registeredAt'>>
): Patient | null {
  const patients = getStoredPatients();
  const index = patients.findIndex((p) => p.id === id);
  if (index === -1) return null;

  patients[index] = { ...patients[index], ...updates };
  savePatients(patients);
  return patients[index];
}

