export interface FollowUpRecord {
  id: string;
  uhid: string;
  patientName: string;
  patientPhone: string;
  doctorName: string;
  doctorRole: string;
  department: string;
  roomNumber: string;
  prescribedDate: string;
  intervalDays: number; // e.g. 5, 10, 14, 30
  dueDate: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:30 AM"
  followUpType: 'Routine Review' | 'Post-Operative Check' | 'Lab Report Review' | 'Medication Adjustment' | 'Wound Dressing';
  reason: string;
  doctorInstructions: string;
  preparationChecklist: string[];
  status: 'Scheduled' | 'Confirmed' | 'Completed' | 'Rescheduled';
  whatsappReminderSent: boolean;
  smsReminderSent: boolean;
  patientConfirmed: boolean;
  confirmedAt?: string;
  doctorClinicalRemarks?: string;
}

const STORAGE_KEY = 'caresphere_patient_followups_v1';

export const INITIAL_FOLLOWUPS: FollowUpRecord[] = [
  {
    id: 'fup-101',
    uhid: 'CS-2026-001041',
    patientName: 'Anita Sharma',
    patientPhone: '+91 98765 43210',
    doctorName: 'Dr. K. Ramesh, MD, DM',
    doctorRole: 'Senior Consultant Interventional Cardiologist',
    department: 'Cardiology',
    roomNumber: 'OPD Room 204, 2nd Floor (Cardiology Wing)',
    prescribedDate: '2026-11-14',
    intervalDays: 10,
    dueDate: '2026-11-24',
    timeSlot: '10:30 AM',
    followUpType: 'Medication Adjustment',
    reason: '10-Day Follow-Up: Review BP Stability & Titrate Beta-Blocker Dosage',
    doctorInstructions:
      'Please take morning medicines after blood pressure reading. Note your daily morning and evening BP in the log book and bring the readings.',
    preparationChecklist: [
      '12-Hour Overnight Fasting for Repeat Fasting Blood Sugar & Lipid Profile',
      'Bring home BP diary with last 7 days twice-daily recordings',
      'Carry all ongoing medication strips & previous prescription sheet',
    ],
    status: 'Scheduled',
    whatsappReminderSent: true,
    smsReminderSent: true,
    patientConfirmed: false,
  },
  {
    id: 'fup-102',
    uhid: 'CS-2026-001041',
    patientName: 'Anita Sharma',
    patientPhone: '+91 98765 43210',
    doctorName: 'Dr. Priya Desai, MD (Gen Med)',
    doctorRole: 'Consultant Physician & Diabetologist',
    department: 'General Medicine',
    roomNumber: 'OPD Room 108, Ground Floor',
    prescribedDate: '2026-11-04',
    intervalDays: 5,
    dueDate: '2026-11-09',
    timeSlot: '11:15 AM',
    followUpType: 'Routine Review',
    reason: '5-Day Post-Viral Fever & Hydration Assessment',
    doctorInstructions:
      'Fever subsiding well. Re-evaluated complete blood count and platelet parameters.',
    preparationChecklist: ['Repeat CBC test done on Nov 08', 'Bring hydration intake record'],
    status: 'Completed',
    whatsappReminderSent: true,
    smsReminderSent: true,
    patientConfirmed: true,
    confirmedAt: '2026-11-08T18:30:00Z',
    doctorClinicalRemarks: 'Vitals stable. Hemoglobin 12.8, Platelets 2.8 Lakhs. Advised complete course of vitamins.',
  },
  {
    id: 'fup-103',
    uhid: 'CS-2026-001042',
    patientName: 'Vikram Patel',
    patientPhone: '+91 98765 43211',
    doctorName: 'Dr. Suresh Varma, MS, MCh (Ortho)',
    doctorRole: 'Chief Orthopedic & Joint Replacement Surgeon',
    department: 'Orthopedics',
    roomNumber: 'OPD Room 302, 3rd Floor (Surgical Complex)',
    prescribedDate: '2026-11-16',
    intervalDays: 5,
    dueDate: '2026-11-21',
    timeSlot: '09:45 AM',
    followUpType: 'Wound Dressing',
    reason: '5-Day Post-Op Wound Inspection & Range of Motion Review',
    doctorInstructions:
      'Keep dressing completely dry. Do gentle ankle pump exercises as demonstrated by physiotherapist. Come for suture line inspection.',
    preparationChecklist: [
      'Do not apply water or local ointments to knee dressing before inspection',
      'Wear loose-fitting comfortable trousers for ease of examination',
      'Carry X-Ray CD/Films from surgery discharge summary',
    ],
    status: 'Scheduled',
    whatsappReminderSent: true,
    smsReminderSent: true,
    patientConfirmed: true,
    confirmedAt: '2026-11-17T10:15:00Z',
  },
  {
    id: 'fup-104',
    uhid: 'CS-2026-001045',
    patientName: 'Kiran Kumar',
    patientPhone: '+91 83741 84541',
    doctorName: 'Dr. K. Ramesh, MD, DM',
    doctorRole: 'Senior Consultant Interventional Cardiologist',
    department: 'Cardiology',
    roomNumber: 'OPD Room 204, 2nd Floor',
    prescribedDate: '2026-11-14',
    intervalDays: 10,
    dueDate: '2026-11-24',
    timeSlot: '02:30 PM',
    followUpType: 'Post-Operative Check',
    reason: '10-Day Post-PTCA Follow-Up & Dual Antiplatelet Check',
    doctorInstructions:
      'Check radial puncture site healing. Ensure Aspirin and Ticagrelor are taken without missing a single dose.',
    preparationChecklist: [
      'Check puncture site for any tenderness or bruising',
      'Bring ECG tracing from discharge',
    ],
    status: 'Scheduled',
    whatsappReminderSent: false,
    smsReminderSent: true,
    patientConfirmed: false,
  },
  {
    id: 'fup-105',
    uhid: 'VARA-1002',
    patientName: 'sk strategies',
    patientPhone: '8560303216',
    doctorName: 'Dr. S. Sharma, MD',
    doctorRole: 'Consultant Physician',
    department: 'General Medicine',
    roomNumber: 'OPD Room 102, Ground Floor',
    prescribedDate: '2026-11-15',
    intervalDays: 5,
    dueDate: '2026-11-20',
    timeSlot: '11:00 AM',
    followUpType: 'Lab Report Review',
    reason: '5-Day Review: Fasting Glucose & Skin Allergic Response',
    doctorInstructions:
      'Report with 2 hours post-prandial blood sugar results. Continue topical soothing ointment.',
    preparationChecklist: [
      'Report with fasting blood sugar sample before 8:30 AM at Lab',
      'Carry previous blood test receipt',
    ],
    status: 'Scheduled',
    whatsappReminderSent: true,
    smsReminderSent: true,
    patientConfirmed: false,
  },
];

export function getStoredFollowUps(): FollowUpRecord[] {
  if (typeof window === 'undefined') return INITIAL_FOLLOWUPS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_FOLLOWUPS));
      return INITIAL_FOLLOWUPS;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse stored follow-ups', e);
    return INITIAL_FOLLOWUPS;
  }
}

export function saveFollowUps(records: FollowUpRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (e) {
    console.error('Failed to save follow-ups', e);
  }
}

export function getPatientFollowUps(uhid: string): FollowUpRecord[] {
  const all = getStoredFollowUps();
  const direct = all.filter((f) => f.uhid.toLowerCase() === uhid.toLowerCase());
  if (direct.length > 0) return direct;

  // Fallback for demo patients to ensure rich experience
  return all.filter((f) => f.uhid === 'CS-2026-001041');
}

export function confirmPatientAttendance(id: string): { success: boolean; record?: FollowUpRecord } {
  const all = getStoredFollowUps();
  const idx = all.findIndex((f) => f.id === id);
  if (idx === -1) return { success: false };

  all[idx] = {
    ...all[idx],
    status: 'Confirmed',
    patientConfirmed: true,
    confirmedAt: new Date().toISOString(),
  };
  saveFollowUps(all);
  return { success: true, record: all[idx] };
}

export function rescheduleFollowUp(
  id: string,
  newDate: string,
  newTime: string,
  reason?: string
): { success: boolean; record?: FollowUpRecord } {
  const all = getStoredFollowUps();
  const idx = all.findIndex((f) => f.id === id);
  if (idx === -1) return { success: false };

  all[idx] = {
    ...all[idx],
    dueDate: newDate,
    timeSlot: newTime,
    status: 'Rescheduled',
    patientConfirmed: true,
    reason: reason ? `${all[idx].reason} (Rescheduled: ${reason})` : all[idx].reason,
  };
  saveFollowUps(all);
  return { success: true, record: all[idx] };
}

export function triggerWhatsAppReminder(id: string): { success: boolean; message: string } {
  const all = getStoredFollowUps();
  const item = all.find((f) => f.id === id);
  if (!item) return { success: false, message: 'Follow-up not found' };

  item.whatsappReminderSent = true;
  saveFollowUps(all);

  const text = `🏥 *VARA MULTI SPECIALITY HOSPITAL, Gannavaram*\n\nNamaste ${item.patientName},\n\nThis is a gentle reminder from *${item.doctorName}* (${item.department}).\n\n📌 *Doctor Advised Next Follow-Up:* In ${item.intervalDays} Days\n📅 *Due Date:* ${item.dueDate} at ${item.timeSlot}\n📍 *Location:* ${item.roomNumber}\n\n📋 *Purpose:* ${item.reason}\n\n💡 *Pre-Visit Instructions:*\n${item.preparationChecklist.map((c) => `• ${c}`).join('\n')}\n\nEmergency Desk: 07947426358\nGoogle Maps: https://maps.google.com/?q=Vara+Multi+Speciality+Hospital+Gannavaram`;

  return { success: true, message: text };
}

export function calculateDaysRemaining(dueDateStr: string): {
  days: number;
  label: string;
  isUrgent: boolean;
  isPast: boolean;
} {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(dueDateStr);
  target.setHours(0, 0, 0, 0);

  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return { days: 0, label: 'Due Today!', isUrgent: true, isPast: false };
  } else if (diffDays === 1) {
    return { days: 1, label: 'Due Tomorrow!', isUrgent: true, isPast: false };
  } else if (diffDays > 1) {
    return { days: diffDays, label: `Due in ${diffDays} Days`, isUrgent: diffDays <= 3, isPast: false };
  } else {
    return { days: Math.abs(diffDays), label: `Overdue by ${Math.abs(diffDays)} Day(s)`, isUrgent: true, isPast: true };
  }
}
