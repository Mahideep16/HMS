import type { Doctor } from './types';

export const DOCTORS_DIRECTORY: Doctor[] = [
  {
    id: 'doc-001',
    name: 'Dr. Suresh Mehta',
    specialization: 'Senior Interventional Cardiologist',
    department: 'Cardiology',
    qualification: 'MBBS, MD, DM (Cardiology), FACC',
    experienceYears: 18,
    consultationFee: 900,
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '04:00 PM', '04:30 PM'],
    avatarInitial: 'SM',
    isAvailableToday: true,
  },
  {
    id: 'doc-002',
    name: 'Dr. Ananya Gupta',
    specialization: 'Consultant Orthopedic & Joint Replacement Surgeon',
    department: 'Orthopedics',
    qualification: 'MBBS, MS (Ortho), MCh (Ortho, UK)',
    experienceYears: 14,
    consultationFee: 800,
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri', 'Sat'],
    slots: ['09:30 AM', '10:00 AM', '10:30 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM'],
    avatarInitial: 'AG',
    isAvailableToday: true,
  },
  {
    id: 'doc-003',
    name: 'Dr. Vikram Reddy',
    specialization: 'Senior Pediatrician & Neonatologist',
    department: 'Pediatrics',
    qualification: 'MBBS, DCH, DNB (Pediatrics)',
    experienceYears: 12,
    consultationFee: 700,
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['10:00 AM', '10:30 AM', '11:00 AM', '12:00 PM', '05:00 PM', '05:30 PM', '06:00 PM'],
    avatarInitial: 'VR',
    isAvailableToday: true,
  },
  {
    id: 'doc-004',
    name: 'Dr. Priya Joshi',
    specialization: 'Chief Consultant Physician & Diabetologist',
    department: 'General Medicine',
    qualification: 'MBBS, MD (General Medicine)',
    experienceYears: 16,
    consultationFee: 650,
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '03:00 PM', '03:30 PM'],
    avatarInitial: 'PJ',
    isAvailableToday: true,
  },
  {
    id: 'doc-005',
    name: 'Dr. Harshavardhan Singh',
    specialization: 'Senior Consultant ENT & Head-Neck Surgeon',
    department: 'ENT',
    qualification: 'MBBS, MS (ENT), DOHNS (London)',
    experienceYears: 15,
    consultationFee: 750,
    availableDays: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['11:00 AM', '11:30 AM', '12:00 PM', '04:00 PM', '04:30 PM'],
    avatarInitial: 'HS',
    isAvailableToday: true,
  },
];

export function getDoctors(): Doctor[] {
  return DOCTORS_DIRECTORY;
}

export function getDoctorById(id: string): Doctor | undefined {
  return DOCTORS_DIRECTORY.find((d) => d.id === id);
}

export function getDoctorsByDepartment(dept: string): Doctor[] {
  if (!dept || dept === 'all') return DOCTORS_DIRECTORY;
  return DOCTORS_DIRECTORY.filter((d) => d.department.toLowerCase() === dept.toLowerCase());
}
