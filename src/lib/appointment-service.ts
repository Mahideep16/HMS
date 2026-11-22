import type { Appointment } from './types';

const APPOINTMENTS_STORAGE_KEY = 'caresphere_appointments_data';

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-001',
    appointmentNumber: 'APT-2026-0091',
    patientId: 'pat-001',
    patientName: 'Anita Sharma',
    uhid: 'CS-2026-001041',
    patientPhone: '9845012345',
    doctorId: 'doc-001',
    doctorName: 'Dr. Suresh Mehta',
    department: 'Cardiology',
    date: '2026-11-13',
    time: '09:00 AM',
    tokenNumber: 'T-001',
    status: 'completed',
    type: 'Follow-up',
    chiefComplaint: 'Post-ECG review, mild dyspnea on exertion',
  },
  {
    id: 'apt-002',
    appointmentNumber: 'APT-2026-0092',
    patientId: 'pat-002',
    patientName: 'Vikram Patel',
    uhid: 'CS-2026-001042',
    patientPhone: '9712345678',
    doctorId: 'doc-002',
    doctorName: 'Dr. Ananya Gupta',
    department: 'Orthopedics',
    date: '2026-11-13',
    time: '09:30 AM',
    tokenNumber: 'T-002',
    status: 'in-progress',
    type: 'New Consultation',
    chiefComplaint: 'Right knee acute pain and joint swelling',
  },
  {
    id: 'apt-003',
    appointmentNumber: 'APT-2026-0093',
    patientId: 'pat-003',
    patientName: 'Priya Nair',
    uhid: 'CS-2026-001043',
    patientPhone: '9876543210',
    doctorId: 'doc-003',
    doctorName: 'Dr. Vikram Reddy',
    department: 'Pediatrics',
    date: '2026-11-13',
    time: '10:00 AM',
    tokenNumber: 'T-003',
    status: 'confirmed',
    type: 'Routine Review',
    chiefComplaint: 'Child seasonal cough and fever check',
  },
  {
    id: 'apt-004',
    appointmentNumber: 'APT-2026-0094',
    patientId: 'pat-004',
    patientName: 'Suresh Kumar',
    uhid: 'CS-2026-001044',
    patientPhone: '9440112233',
    doctorId: 'doc-004',
    doctorName: 'Dr. Priya Joshi',
    department: 'General Medicine',
    date: '2026-11-13',
    time: '10:30 AM',
    tokenNumber: 'T-004',
    status: 'scheduled',
    type: 'New Consultation',
    chiefComplaint: 'High fasting blood glucose and fatigue',
  },
  {
    id: 'apt-005',
    appointmentNumber: 'APT-2026-0095',
    patientId: 'pat-005',
    patientName: 'Rahul Verma',
    uhid: 'CS-2026-001045',
    patientPhone: '9988776655',
    doctorId: 'doc-001',
    doctorName: 'Dr. Suresh Mehta',
    department: 'Cardiology',
    date: '2026-11-13',
    time: '11:00 AM',
    tokenNumber: 'E-001',
    status: 'scheduled',
    type: 'Emergency Check-up',
    chiefComplaint: 'Acute retrosternal chest pain with radiation',
  },
  {
    id: 'apt-006',
    appointmentNumber: 'APT-2026-0096',
    patientId: 'pat-003',
    patientName: 'Rajiv Menon',
    uhid: 'CS-2026-001040',
    patientPhone: '9848011223',
    doctorId: 'doc-005',
    doctorName: 'Dr. Harshavardhan Singh',
    department: 'ENT',
    date: '2026-11-13',
    time: '11:30 AM',
    tokenNumber: 'T-005',
    status: 'cancelled',
    type: 'Follow-up',
    chiefComplaint: 'Chronic sinusitis review',
  },
];

export function getStoredAppointments(): Appointment[] {
  if (typeof window === 'undefined') return INITIAL_APPOINTMENTS;

  try {
    const raw = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(INITIAL_APPOINTMENTS));
      return INITIAL_APPOINTMENTS;
    }
    return JSON.parse(raw) as Appointment[];
  } catch (e) {
    console.error('Failed to parse stored appointments', e);
    return INITIAL_APPOINTMENTS;
  }
}

export function saveAppointments(appointments: Appointment[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments));
  } catch (e) {
    console.error('Failed to persist appointments', e);
  }
}

export const STANDARD_OPD_SLOTS = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
];

export function parseSlotToMinutes(timeStr: string): number {
  if (!timeStr) return 0;
  const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const modifier = match[3].toUpperCase();

  if (modifier === 'PM' && hours < 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

export function getLocalDateString(d: Date = new Date()): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTomorrowDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return getLocalDateString(d);
}

export function isSlotInPast(dateStr: string, timeStr: string, bufferMinutes: number = 15): boolean {
  if (!dateStr || !timeStr) return true;
  const todayStr = getLocalDateString();
  if (dateStr < todayStr) return true;
  if (dateStr > todayStr) return false;

  // Same day: check against current local time with buffer
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const slotMinutes = parseSlotToMinutes(timeStr);
  return slotMinutes <= (nowMinutes + bufferMinutes);
}

export interface SlotAvailability {
  slot: string;
  available: boolean;
  reason?: 'past' | 'booked';
}

export function getAvailableSlotsForDate(
  dateStr: string,
  doctorId?: string,
  customSlots: string[] = STANDARD_OPD_SLOTS
): SlotAvailability[] {
  const appointments = getStoredAppointments();
  const todayStr = getLocalDateString();
  const isPastDate = dateStr < todayStr;
  const isToday = dateStr === todayStr;
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return customSlots.map((slot) => {
    if (isPastDate) {
      return { slot, available: false, reason: 'past' as const };
    }
    if (isToday) {
      const slotMinutes = parseSlotToMinutes(slot);
      if (slotMinutes <= nowMinutes + 15) {
        return { slot, available: false, reason: 'past' as const };
      }
    }
    if (doctorId) {
      const isBooked = appointments.some(
        (apt) =>
          apt.doctorId === doctorId &&
          apt.date === dateStr &&
          apt.time === slot &&
          apt.status !== 'cancelled'
      );
      if (isBooked) {
        return { slot, available: false, reason: 'booked' as const };
      }
    }
    return { slot, available: true };
  });
}

export function getNextAvailableAppointment(doctorId?: string): {
  date: string;
  slot: string;
  isTomorrow: boolean;
  todayHasSlots: boolean;
} {
  const todayStr = getLocalDateString();
  const tomorrowStr = getTomorrowDateString();

  const todaySlots = getAvailableSlotsForDate(todayStr, doctorId);
  const availableToday = todaySlots.find((s) => s.available);

  if (availableToday) {
    return {
      date: todayStr,
      slot: availableToday.slot,
      isTomorrow: false,
      todayHasSlots: true,
    };
  }

  // Today has no slots left (e.g. at night or all passed) -> select tomorrow morning
  const tomorrowSlots = getAvailableSlotsForDate(tomorrowStr, doctorId);
  const availableTomorrow = tomorrowSlots.find((s) => s.available) || { slot: STANDARD_OPD_SLOTS[1] || '09:30 AM' };
  return {
    date: tomorrowStr,
    slot: availableTomorrow.slot,
    isTomorrow: true,
    todayHasSlots: false,
  };
}

export function bookAppointment(data: {
  patientId: string;
  patientName: string;
  uhid: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  type: Appointment['type'];
  chiefComplaint?: string;
}): { success: boolean; appointment?: Appointment; error?: string } {
  const todayStr = getLocalDateString();

  // 1. Date Validation: Cannot book past dates
  if (data.date < todayStr) {
    return {
      success: false,
      error: `Invalid Consultation Date: ${data.date} has already passed. Please select today or a future date.`,
    };
  }

  // 2. Slot Validation: Cannot book slots that already passed for today
  if (isSlotInPast(data.date, data.time)) {
    return {
      success: false,
      error: `Time Slot Expired: The ${data.time} slot on ${data.date} has already passed. Please choose an upcoming slot or book for tomorrow.`,
    };
  }

  const appointments = getStoredAppointments();

  // Clash Prevention Check: Is doctor already booked at this exact date & time?
  const isClash = appointments.some(
    (apt) =>
      apt.doctorId === data.doctorId &&
      apt.date === data.date &&
      apt.time === data.time &&
      apt.status !== 'cancelled'
  );

  if (isClash) {
    return {
      success: false,
      error: `Conflict Detected: ${data.doctorName} is already booked for ${data.time} on ${data.date}. Please select an alternate slot.`,
    };
  }

  // Generate Token Number
  const todayCount = appointments.filter((apt) => apt.date === data.date).length;
  const isEmergency = data.type === 'Emergency Check-up';
  const prefix = isEmergency ? 'E' : 'T';
  const tokenNumber = `${prefix}-${String(todayCount + 1).padStart(3, '0')}`;

  const newAppointment: Appointment = {
    id: `apt-${Date.now()}`,
    appointmentNumber: `APT-${new Date().getFullYear()}-${String(100 + appointments.length)}`,
    ...data,
    tokenNumber,
    status: 'confirmed',
  };

  const updated = [newAppointment, ...appointments];
  saveAppointments(updated);

  return { success: true, appointment: newAppointment };
}

export function updateAppointmentStatus(
  id: string,
  newStatus: Appointment['status']
): boolean {
  const appointments = getStoredAppointments();
  const index = appointments.findIndex((apt) => apt.id === id);
  if (index === -1) return false;

  appointments[index].status = newStatus;
  saveAppointments(appointments);
  return true;
}

export function rescheduleAppointment(
  id: string,
  newDate: string,
  newTime: string
): { success: boolean; error?: string } {
  const appointments = getStoredAppointments();
  const apt = appointments.find((a) => a.id === id);
  if (!apt) return { success: false, error: 'Appointment not found' };

  const todayStr = getLocalDateString();
  if (newDate < todayStr) {
    return {
      success: false,
      error: `Invalid Date: Cannot reschedule to ${newDate} as it has already passed.`,
    };
  }

  if (isSlotInPast(newDate, newTime)) {
    return {
      success: false,
      error: `Cannot reschedule: The slot ${newTime} on ${newDate} has already passed. Please pick an upcoming slot.`,
    };
  }

  // Check clash for new slot
  const isClash = appointments.some(
    (a) =>
      a.id !== id &&
      a.doctorId === apt.doctorId &&
      a.date === newDate &&
      a.time === newTime &&
      a.status !== 'cancelled'
  );

  if (isClash) {
    return {
      success: false,
      error: `Conflict: Slot ${newTime} on ${newDate} is already booked for this doctor.`,
    };
  }

  apt.date = newDate;
  apt.time = newTime;
  apt.status = 'confirmed';
  saveAppointments(appointments);
  return { success: true };
}

export function cancelAppointment(id: string): boolean {
  return updateAppointmentStatus(id, 'cancelled');
}

