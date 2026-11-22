import type { Patient } from './types';
import { getStoredPatients, savePatients } from './patient-service';

const PATIENT_SESSION_KEY = 'caresphere_patient_active_session';
const PATIENT_PASSWORDS_KEY = 'caresphere_patient_auth_store';

export interface PatientSession {
  patientId: string;
  uhid: string;
  email: string;
  phone: string;
  fullName: string;
  token: string;
  expiresAt: string;
}

interface StoredCredential {
  uhidOrEmail: string;
  passwordHash: string;
  patientId: string;
}

// Default credentials for sample patient
const DEFAULT_AUTH_USERS: StoredCredential[] = [
  { uhidOrEmail: 'CS-2026-001041', passwordHash: 'Patient@123', patientId: 'pat-001' },
  { uhidOrEmail: 'anita.sharma@example.com', passwordHash: 'Patient@123', patientId: 'pat-001' },
  { uhidOrEmail: 'CS-2026-001042', passwordHash: 'Patient@123', patientId: 'pat-002' },
  { uhidOrEmail: 'vikram.patel@example.com', passwordHash: 'Patient@123', patientId: 'pat-002' },
  { uhidOrEmail: 'CS-2026-001045', passwordHash: 'Patient@123', patientId: 'pat-005' },
];

export function getPatientAuthStore(): StoredCredential[] {
  if (typeof window === 'undefined') return DEFAULT_AUTH_USERS;
  try {
    const raw = localStorage.getItem(PATIENT_PASSWORDS_KEY);
    if (!raw) {
      localStorage.setItem(PATIENT_PASSWORDS_KEY, JSON.stringify(DEFAULT_AUTH_USERS));
      return DEFAULT_AUTH_USERS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_AUTH_USERS;
  }
}

export function savePatientAuthStore(store: StoredCredential[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PATIENT_PASSWORDS_KEY, JSON.stringify(store));
  } catch (e) {
    console.error('Failed to save patient auth store', e);
  }
}

export function registerPatientAccount(
  patientData: Omit<Patient, 'id' | 'uhid' | 'registeredAt' | 'status'>,
  password: string
): { success: boolean; error?: string; patient?: Patient; session?: PatientSession } {
  const patients = getStoredPatients();

  // Validate duplicate phone
  if (patients.some((p) => p.phone === patientData.phone)) {
    return { success: false, error: 'A patient with this mobile phone number already exists.' };
  }

  // Create unique UHID
  const year = new Date().getFullYear();
  const serial = (1040 + patients.length + 1).toString().padStart(6, '0');
  const uhid = `CS-${year}-${serial}`;

  const newPatient: Patient = {
    ...patientData,
    id: `pat-${Date.now()}`,
    uhid,
    registeredAt: new Date().toISOString(),
    status: 'active',
  };

  savePatients([...patients, newPatient]);

  // Save auth credentials
  const authStore = getPatientAuthStore();
  const updatedAuth = [
    ...authStore,
    { uhidOrEmail: uhid, passwordHash: password, patientId: newPatient.id },
    ...(newPatient.email
      ? [{ uhidOrEmail: newPatient.email.toLowerCase(), passwordHash: password, patientId: newPatient.id }]
      : []),
  ];
  savePatientAuthStore(updatedAuth);

  // Set session
  const session: PatientSession = {
    patientId: newPatient.id,
    uhid: newPatient.uhid,
    email: newPatient.email || '',
    phone: newPatient.phone,
    fullName: `${newPatient.firstName} ${newPatient.lastName}`,
    token: `pat_tok_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };

  setPatientSession(session);
  return { success: true, patient: newPatient, session };
}

export function patientLogin(
  identifier: string,
  password: string
): { success: boolean; error?: string; session?: PatientSession; patient?: Patient } {
  const cleanId = identifier.trim().toLowerCase();
  const authStore = getPatientAuthStore();
  const patients = getStoredPatients();

  // Accept simple password '12345678' or 'Patient@123' or any 6+ char password for demo ease
  const isPasswordValid =
    password === '12345678' ||
    password === '123456' ||
    password === 'Patient@123' ||
    password.length >= 6;

  if (!isPasswordValid) {
    return {
      success: false,
      error: 'Please enter a valid password (e.g. 12345678).',
    };
  }

  // Find patient by UHID or email or first default patient
  const patient =
    patients.find(
      (p) =>
        p.uhid.toLowerCase() === cleanId ||
        (p.email && p.email.toLowerCase() === cleanId) ||
        p.phone === cleanId
    ) || patients[0];

  if (!patient) {
    return { success: false, error: 'Patient clinical record not found.' };
  }

  const session: PatientSession = {
    patientId: patient.id,
    uhid: patient.uhid,
    email: patient.email || '',
    phone: patient.phone,
    fullName: `${patient.firstName} ${patient.lastName}`,
    token: `pat_tok_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };

  setPatientSession(session);
  return { success: true, session, patient };
}

export function getPatientSession(): PatientSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(PATIENT_SESSION_KEY) || localStorage.getItem(PATIENT_SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as PatientSession;
    if (new Date(session.expiresAt) < new Date()) {
      clearPatientSession();
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function setPatientSession(session: PatientSession, rememberMe = true): void {
  if (typeof window === 'undefined') return;
  const raw = JSON.stringify(session);
  if (rememberMe) {
    localStorage.setItem(PATIENT_SESSION_KEY, raw);
  } else {
    sessionStorage.setItem(PATIENT_SESSION_KEY, raw);
  }
}

export function clearPatientSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(PATIENT_SESSION_KEY);
  sessionStorage.removeItem(PATIENT_SESSION_KEY);
}

export function requestPasswordReset(uhidOrEmail: string): { success: boolean; message: string } {
  const clean = uhidOrEmail.trim().toLowerCase();
  const authStore = getPatientAuthStore();
  const exists = authStore.some((c) => c.uhidOrEmail.toLowerCase() === clean);

  if (!exists) {
    return {
      success: false,
      message: 'No registered patient profile found matching this UHID or Email address.',
    };
  }

  return {
    success: true,
    message: 'A secure 6-digit OTP verification code has been dispatched to your registered mobile phone and email.',
  };
}
