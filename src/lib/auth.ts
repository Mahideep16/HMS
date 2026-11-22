// DEMO AUTHENTICATION ONLY
// WARNING: This is for UI development and client demos only.
// Role-based access control (RBAC) with strict data isolation.

import type { User } from './types';

export const DEMO_CREDENTIALS = {
  email: 'admin@varahospital.demo',
  username: 'admin',
  password: '12345678',
  user: {
    id: 'usr-admin-001',
    name: 'Hospital Administrator',
    role: 'Hospital Admin',
    email: 'admin@varahospital.demo',
    hospital: 'Vara Multi Speciality Hospital',
    branch: 'Gannavaram Center (150 Beds)',
    department: 'Hospital Management',
  } satisfies User,
};

const AUTH_STORAGE_KEY = 'caresphere_demo_auth';
const REMEMBER_STORAGE_KEY = 'caresphere_demo_remember';

export async function demoLogin(
  identifier: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  // Simulate network latency (150ms)
  await new Promise((resolve) => setTimeout(resolve, 150));

  const cleanIdentifier = identifier.trim().toLowerCase();

  // Accept any standard demo password: 123456, 12345678, demo1234, Admin@123, or 6+ chars
  const isDemoPassword =
    password === '12345678' ||
    password === '123456' ||
    password === 'demo1234' ||
    password === 'Admin@123' ||
    password.length >= 6;

  if (!isDemoPassword) {
    return {
      success: false,
      error: 'Please enter a valid password (universal demo password is 12345678).',
    };
  }

  let matchedUser: User;

  if (cleanIdentifier.includes('swathi') || cleanIdentifier.includes('gynae') || cleanIdentifier.includes('maternity')) {
    matchedUser = {
      id: 'usr-doc-005',
      name: 'Dr. Swathi Reddy',
      role: 'Doctor',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Obstetrics & Gynecology (Gannavaram)',
      doctorId: 'doc-005',
      department: 'Gynecology & Maternity',
    };
  } else if (cleanIdentifier.includes('sneha') || cleanIdentifier.includes('dental')) {
    matchedUser = {
      id: 'usr-doc-006',
      name: 'Dr. K. Sneha',
      role: 'Doctor',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Dental & Maxillofacial (Gannavaram)',
      doctorId: 'doc-006',
      department: 'Dental & Oral Surgery',
    };
  } else if (cleanIdentifier.includes('ananya') || cleanIdentifier.includes('ortho')) {
    matchedUser = {
      id: 'usr-doc-002',
      name: 'Dr. Ananya Gupta',
      role: 'Doctor',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Orthopedics & Joint Replacement (Gannavaram)',
      doctorId: 'doc-002',
      department: 'Orthopedics',
    };
  } else if (cleanIdentifier.includes('priya') || cleanIdentifier.includes('medicine')) {
    matchedUser = {
      id: 'usr-doc-004',
      name: 'Dr. Priya Joshi',
      role: 'Doctor',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'General Medicine & Diabetology (Gannavaram)',
      doctorId: 'doc-004',
      department: 'General Medicine',
    };
  } else if (cleanIdentifier.includes('vikram') || cleanIdentifier.includes('pediatric')) {
    matchedUser = {
      id: 'usr-doc-003',
      name: 'Dr. Vikram Reddy',
      role: 'Doctor',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Pediatrics & Neonatology (Gannavaram)',
      doctorId: 'doc-003',
      department: 'Pediatrics',
    };
  } else if (cleanIdentifier.includes('doctor') || cleanIdentifier.includes('suresh') || cleanIdentifier.includes('cardio')) {
    matchedUser = {
      id: 'usr-doc-001',
      name: 'Dr. Suresh Mehta',
      role: 'Doctor',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Cardiology & CCU (Gannavaram)',
      doctorId: 'doc-001',
      department: 'Cardiology',
    };
  } else if (cleanIdentifier.includes('pharmacy') || cleanIdentifier.includes('chemist') || cleanIdentifier.includes('store') || cleanIdentifier.includes('medical')) {
    matchedUser = {
      id: 'usr-phr-001',
      name: 'Venkatesh Rao (Chief Pharmacist)',
      role: 'Pharmacist',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Medical Store & 24/7 Dispensary (Gannavaram)',
      department: 'Medical Store & Pharmacy',
    };
  } else if (cleanIdentifier.includes('nurse')) {
    matchedUser = {
      id: 'usr-nur-001',
      name: 'Sister Sunitha G.',
      role: 'Nurse',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'ICU / General Ward (Gannavaram)',
      department: 'Nursing & Inpatient Care',
    };
  } else if (cleanIdentifier.includes('reception') || cleanIdentifier.includes('front')) {
    matchedUser = {
      id: 'usr-rec-001',
      name: 'Pooja Sharma',
      role: 'Receptionist',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Front Desk & Reception (Gannavaram)',
      department: 'Front Office & OPD Intake',
    };
  } else if (cleanIdentifier.includes('accountant') || cleanIdentifier.includes('finance')) {
    matchedUser = {
      id: 'usr-acc-001',
      name: 'Srinivas Rao',
      role: 'Accountant',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Hospital Accounts & Audit (Gannavaram)',
      department: 'Finance, Accounts & TPA',
    };
  } else if (cleanIdentifier.includes('ward') || cleanIdentifier.includes('boy') || cleanIdentifier.includes('orderly') || cleanIdentifier.includes('transport')) {
    matchedUser = {
      id: 'usr-wrd-001',
      name: 'Raju Kumar',
      role: 'Ward Boy',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Patient Logistics & OT Bay (Gannavaram)',
      department: 'Ward Logistics & Patient Transport',
    };
  } else if (cleanIdentifier.includes('cashier') || cleanIdentifier.includes('billing')) {
    matchedUser = {
      id: 'usr-bil-001',
      name: 'Ramesh Babu',
      role: 'Billing Desk',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Hospital Cashier & TPA Desk (Gannavaram)',
      department: 'Billing & Cashier',
    };
  } else {
    // Default: Hospital Admin with master oversight
    matchedUser = {
      id: 'usr-admin-001',
      name: 'Hospital Administrator',
      role: 'Hospital Admin',
      email: cleanIdentifier,
      hospital: 'Vara Multi Speciality Hospital',
      branch: 'Gannavaram Center (150 Beds)',
      department: 'Hospital Management',
    };
  }

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(matchedUser));
    } catch (e) {
      console.error('Failed to save session to localStorage', e);
    }
  }

  return { success: true, user: matchedUser };
}

export function demoLogout(): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (e) {
      console.error('Failed to remove session', e);
    }
  }
}

export function getDemoUser(): User | null {
  if (typeof window === 'undefined') return DEMO_CREDENTIALS.user;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return DEMO_CREDENTIALS.user;
    return JSON.parse(raw) as User;
  } catch {
    return DEMO_CREDENTIALS.user;
  }
}

export function getRememberedEmail(): string {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(REMEMBER_STORAGE_KEY) || '';
}

export function setRememberMePreference(remember: boolean, email: string): void {
  if (typeof window === 'undefined') return;
  if (remember) {
    localStorage.setItem(REMEMBER_STORAGE_KEY, email);
  } else {
    localStorage.removeItem(REMEMBER_STORAGE_KEY);
  }
}
