import type { Doctor } from './types';

export const DOCTORS_DIRECTORY: Doctor[] = [
  {
    id: 'doc-001',
    name: 'Dr. N. L. Vamsi Krishna',
    specialization: 'Chief Surgeon & Managing Director — General & Laparoscopic Surgeon',
    department: 'General & Laparoscopic Surgery',
    qualification: 'M.B.B.S., M.S. (General & Laparoscopic Surgery)',
    experienceYears: 16,
    consultationFee: 600,
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM'],
    avatarInitial: 'VK',
    isAvailableToday: true,
  },
  {
    id: 'doc-002',
    name: 'Dr. Naveen Thota',
    specialization: 'Visiting Neurologist — Brain, Nerve & Spine Diagnostics',
    department: 'Visiting Neurology Clinic',
    qualification: 'M.B.B.S., M.D., D.M. (Neurology)',
    experienceYears: 14,
    consultationFee: 800,
    availableDays: ['Tue', 'Thu', 'Sat'],
    slots: ['10:00 AM', '11:00 AM', '12:00 PM', '05:30 PM', '06:30 PM', '07:30 PM'],
    avatarInitial: 'NT',
    isAvailableToday: true,
  },
  {
    id: 'doc-003',
    name: 'Dr. Ananya Gupta',
    specialization: 'Consultant Orthopedic & Joint/Fracture Care Surgeon',
    department: 'Orthopedics',
    qualification: 'M.B.B.S., M.S. (Orthopedics)',
    experienceYears: 14,
    consultationFee: 650,
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri', 'Sat'],
    slots: ['10:00 AM', '10:30 AM', '11:30 AM', '12:00 PM', '05:30 PM', '06:30 PM', '07:30 PM'],
    avatarInitial: 'AG',
    isAvailableToday: true,
  },
  {
    id: 'doc-004',
    name: 'Dr. Harshavardhan Singh',
    specialization: 'Consultant ENT & Microsurgical Specialist',
    department: 'ENT',
    qualification: 'M.B.B.S., M.S. (ENT, Head & Neck)',
    experienceYears: 15,
    consultationFee: 600,
    availableDays: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['10:30 AM', '11:00 AM', '11:30 AM', '12:30 PM', '05:30 PM', '06:00 PM', '07:00 PM'],
    avatarInitial: 'HS',
    isAvailableToday: true,
  },
  {
    id: 'doc-005',
    name: 'Dr. Priya Joshi',
    specialization: 'Senior Outpatient Physician & Diabetologist',
    department: 'General Medicine',
    qualification: 'M.B.B.S., M.D. (General Medicine)',
    experienceYears: 16,
    consultationFee: 500,
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:30 PM'],
    avatarInitial: 'PJ',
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
