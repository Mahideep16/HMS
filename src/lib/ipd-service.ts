import type { BedDetail, Admission } from './types';

const BEDS_STORAGE_KEY = 'caresphere_beds_data';
const ADMISSIONS_STORAGE_KEY = 'caresphere_admissions_data';

export const INITIAL_BEDS: BedDetail[] = [
  // ICU (20 Beds total, representative sample)
  { id: 'bed-icu-01', wardName: 'ICU / CCU', bedNumber: 'ICU-01', bedType: 'ICU', dailyTariff: 4500, status: 'occupied', currentAdmissionId: 'adm-001', patientName: 'Rahul Verma', uhid: 'CS-2026-001045', admittedDate: '2026-11-12', attendingDoctor: 'Dr. Suresh Mehta' },
  { id: 'bed-icu-02', wardName: 'ICU / CCU', bedNumber: 'ICU-02', bedType: 'ICU', dailyTariff: 4500, status: 'occupied', currentAdmissionId: 'adm-002', patientName: 'Venkat Rao', uhid: 'CS-2026-001032', admittedDate: '2026-11-11', attendingDoctor: 'Dr. Suresh Mehta' },
  { id: 'bed-icu-03', wardName: 'ICU / CCU', bedNumber: 'ICU-03', bedType: 'ICU', dailyTariff: 4500, status: 'occupied', currentAdmissionId: 'adm-003', patientName: 'G. Narayana', uhid: 'CS-2026-001021', admittedDate: '2026-11-10', attendingDoctor: 'Dr. Priya Joshi' },
  { id: 'bed-icu-04', wardName: 'ICU / CCU', bedNumber: 'ICU-04', bedType: 'ICU', dailyTariff: 4500, status: 'vacant' },
  { id: 'bed-icu-05', wardName: 'ICU / CCU', bedNumber: 'ICU-05', bedType: 'ICU', dailyTariff: 4500, status: 'cleaning' },
  { id: 'bed-icu-06', wardName: 'ICU / CCU', bedNumber: 'ICU-06', bedType: 'ICU', dailyTariff: 4500, status: 'maintenance' },

  // General Ward (Sample)
  { id: 'bed-gen-01', wardName: 'General Medical Ward', bedNumber: 'GW-01', bedType: 'General', dailyTariff: 1200, status: 'occupied', currentAdmissionId: 'adm-004', patientName: 'K. Sitaram', uhid: 'CS-2026-001018', admittedDate: '2026-11-09', attendingDoctor: 'Dr. Priya Joshi' },
  { id: 'bed-gen-02', wardName: 'General Medical Ward', bedNumber: 'GW-02', bedType: 'General', dailyTariff: 1200, status: 'occupied', currentAdmissionId: 'adm-005', patientName: 'Mohd. Iqbal', uhid: 'CS-2026-001028', admittedDate: '2026-11-10', attendingDoctor: 'Dr. Priya Joshi' },
  { id: 'bed-gen-03', wardName: 'General Medical Ward', bedNumber: 'GW-03', bedType: 'General', dailyTariff: 1200, status: 'vacant' },
  { id: 'bed-gen-04', wardName: 'General Medical Ward', bedNumber: 'GW-04', bedType: 'General', dailyTariff: 1200, status: 'vacant' },
  { id: 'bed-gen-05', wardName: 'General Medical Ward', bedNumber: 'GW-05', bedType: 'General', dailyTariff: 1200, status: 'vacant' },
  { id: 'bed-gen-06', wardName: 'General Medical Ward', bedNumber: 'GW-06', bedType: 'General', dailyTariff: 1200, status: 'occupied', currentAdmissionId: 'adm-006', patientName: 'Laxmi Bai', uhid: 'CS-2026-001035', admittedDate: '2026-11-11', attendingDoctor: 'Dr. Ananya Gupta' },

  // Pediatric Ward (Sample)
  { id: 'bed-ped-01', wardName: 'Pediatric Ward', bedNumber: 'PED-01', bedType: 'Pediatric', dailyTariff: 1500, status: 'occupied', currentAdmissionId: 'adm-007', patientName: 'Baby of Kavitha', uhid: 'CS-2026-001039', admittedDate: '2026-11-12', attendingDoctor: 'Dr. Vikram Reddy' },
  { id: 'bed-ped-02', wardName: 'Pediatric Ward', bedNumber: 'PED-02', bedType: 'Pediatric', dailyTariff: 1500, status: 'vacant' },
  { id: 'bed-ped-03', wardName: 'Pediatric Ward', bedNumber: 'PED-03', bedType: 'Pediatric', dailyTariff: 1500, status: 'vacant' },

  // Surgical Ward (Sample)
  { id: 'bed-surg-01', wardName: 'Surgical Ward', bedNumber: 'SW-01', bedType: 'Surgical', dailyTariff: 2000, status: 'occupied', currentAdmissionId: 'adm-008', patientName: 'B. Srinivas', uhid: 'CS-2026-001015', admittedDate: '2026-11-08', attendingDoctor: 'Dr. Ananya Gupta' },
  { id: 'bed-surg-02', wardName: 'Surgical Ward', bedNumber: 'SW-02', bedType: 'Surgical', dailyTariff: 2000, status: 'vacant' },
  { id: 'bed-surg-03', wardName: 'Surgical Ward', bedNumber: 'SW-03', bedType: 'Surgical', dailyTariff: 2000, status: 'cleaning' },

  // Maternity Ward (Sample)
  { id: 'bed-mat-01', wardName: 'Maternity Ward', bedNumber: 'MAT-01', bedType: 'Maternity', dailyTariff: 2200, status: 'occupied', currentAdmissionId: 'adm-009', patientName: 'Sunita Devi', uhid: 'CS-2026-001026', admittedDate: '2026-11-10', attendingDoctor: 'Dr. Priya Joshi' },
  { id: 'bed-mat-02', wardName: 'Maternity Ward', bedNumber: 'MAT-02', bedType: 'Maternity', dailyTariff: 2200, status: 'vacant' },

  // Private AC Rooms
  { id: 'bed-pvt-01', wardName: 'Private AC Deluxe', bedNumber: 'PVT-101', bedType: 'Private AC', dailyTariff: 3500, status: 'occupied', currentAdmissionId: 'adm-010', patientName: 'Rajeshwar Reddy', uhid: 'CS-2026-001012', admittedDate: '2026-11-07', attendingDoctor: 'Dr. Suresh Mehta' },
  { id: 'bed-pvt-02', wardName: 'Private AC Deluxe', bedNumber: 'PVT-102', bedType: 'Private AC', dailyTariff: 3500, status: 'vacant' },
];

export const INITIAL_ADMISSIONS: Admission[] = [
  {
    id: 'adm-001',
    admissionNumber: 'IPD-2026-0045',
    patientId: 'pat-005',
    patientName: 'Rahul Verma',
    uhid: 'CS-2026-001045',
    admittingDoctorId: 'doc-001',
    admittingDoctorName: 'Dr. Suresh Mehta',
    department: 'Cardiology',
    wardName: 'ICU / CCU',
    bedNumber: 'ICU-01',
    admissionDate: '2026-11-12T08:30:00Z',
    provisionalDiagnosis: 'Acute Coronary Syndrome (NSTEMI) with unstable vitals',
    status: 'admitted',
  },
  {
    id: 'adm-004',
    admissionNumber: 'IPD-2026-0041',
    patientId: 'pat-004',
    patientName: 'K. Sitaram',
    uhid: 'CS-2026-001018',
    admittingDoctorId: 'doc-004',
    admittingDoctorName: 'Dr. Priya Joshi',
    department: 'General Medicine',
    wardName: 'General Medical Ward',
    bedNumber: 'GW-01',
    admissionDate: '2026-11-09T14:00:00Z',
    provisionalDiagnosis: 'Severe Lower Respiratory Tract Infection & COPD exacerbation',
    status: 'admitted',
  },
];

export function getStoredBeds(): BedDetail[] {
  if (typeof window === 'undefined') return INITIAL_BEDS;
  try {
    const raw = localStorage.getItem(BEDS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(BEDS_STORAGE_KEY, JSON.stringify(INITIAL_BEDS));
      return INITIAL_BEDS;
    }
    return JSON.parse(raw) as BedDetail[];
  } catch (e) {
    console.error('Failed to parse beds', e);
    return INITIAL_BEDS;
  }
}

export function saveBeds(beds: BedDetail[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BEDS_STORAGE_KEY, JSON.stringify(beds));
  } catch (e) {
    console.error('Failed to persist beds', e);
  }
}

export function getStoredAdmissions(): Admission[] {
  if (typeof window === 'undefined') return INITIAL_ADMISSIONS;
  try {
    const raw = localStorage.getItem(ADMISSIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ADMISSIONS_STORAGE_KEY, JSON.stringify(INITIAL_ADMISSIONS));
      return INITIAL_ADMISSIONS;
    }
    return JSON.parse(raw) as Admission[];
  } catch (e) {
    console.error('Failed to parse admissions', e);
    return INITIAL_ADMISSIONS;
  }
}

export function saveAdmissions(admissions: Admission[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ADMISSIONS_STORAGE_KEY, JSON.stringify(admissions));
  } catch (e) {
    console.error('Failed to persist admissions', e);
  }
}

export function admitPatientToBed(data: {
  patientId: string;
  patientName: string;
  uhid: string;
  admittingDoctorId: string;
  admittingDoctorName: string;
  department: string;
  bedId: string;
  provisionalDiagnosis: string;
}): { success: boolean; admission?: Admission; error?: string } {
  const beds = getStoredBeds();
  const bedIndex = beds.findIndex((b) => b.id === data.bedId);

  if (bedIndex === -1) return { success: false, error: 'Selected bed does not exist' };
  if (beds[bedIndex].status !== 'vacant') {
    return { success: false, error: `Bed ${beds[bedIndex].bedNumber} is currently ${beds[bedIndex].status}. Choose a vacant bed.` };
  }

  const admissions = getStoredAdmissions();
  const admissionId = `adm-${Date.now()}`;
  const admissionNumber = `IPD-${new Date().getFullYear()}-${String(50 + admissions.length).padStart(4, '0')}`;

  const newAdmission: Admission = {
    id: admissionId,
    admissionNumber,
    patientId: data.patientId,
    patientName: data.patientName,
    uhid: data.uhid,
    admittingDoctorId: data.admittingDoctorId,
    admittingDoctorName: data.admittingDoctorName,
    department: data.department,
    wardName: beds[bedIndex].wardName,
    bedNumber: beds[bedIndex].bedNumber,
    admissionDate: new Date().toISOString(),
    provisionalDiagnosis: data.provisionalDiagnosis,
    status: 'admitted',
  };

  // Update Bed
  beds[bedIndex].status = 'occupied';
  beds[bedIndex].currentAdmissionId = admissionId;
  beds[bedIndex].patientName = data.patientName;
  beds[bedIndex].uhid = data.uhid;
  beds[bedIndex].admittedDate = new Date().toISOString().split('T')[0];
  beds[bedIndex].attendingDoctor = data.admittingDoctorName;

  saveBeds(beds);
  saveAdmissions([newAdmission, ...admissions]);

  return { success: true, admission: newAdmission };
}

export function transferPatientBed(
  admissionId: string,
  newBedId: string
): { success: boolean; error?: string } {
  const beds = getStoredBeds();
  const admissions = getStoredAdmissions();

  const admIndex = admissions.findIndex((a) => a.id === admissionId && a.status === 'admitted');
  if (admIndex === -1) return { success: false, error: 'Active admission not found' };

  const targetBedIndex = beds.findIndex((b) => b.id === newBedId);
  if (targetBedIndex === -1 || beds[targetBedIndex].status !== 'vacant') {
    return { success: false, error: 'Target bed is not vacant' };
  }

  // Vacate old bed
  const oldBedIndex = beds.findIndex((b) => b.currentAdmissionId === admissionId);
  if (oldBedIndex !== -1) {
    beds[oldBedIndex].status = 'cleaning';
    delete beds[oldBedIndex].currentAdmissionId;
    delete beds[oldBedIndex].patientName;
    delete beds[oldBedIndex].uhid;
    delete beds[oldBedIndex].admittedDate;
    delete beds[oldBedIndex].attendingDoctor;
  }

  // Occupy new bed
  const admission = admissions[admIndex];
  beds[targetBedIndex].status = 'occupied';
  beds[targetBedIndex].currentAdmissionId = admissionId;
  beds[targetBedIndex].patientName = admission.patientName;
  beds[targetBedIndex].uhid = admission.uhid;
  beds[targetBedIndex].admittedDate = admission.admissionDate.split('T')[0];
  beds[targetBedIndex].attendingDoctor = admission.admittingDoctorName;

  // Update admission
  admission.wardName = beds[targetBedIndex].wardName;
  admission.bedNumber = beds[targetBedIndex].bedNumber;

  saveBeds(beds);
  saveAdmissions(admissions);

  return { success: true };
}

export function dischargePatient(
  admissionId: string,
  dischargeSummary: string
): { success: boolean; error?: string } {
  const beds = getStoredBeds();
  const admissions = getStoredAdmissions();

  const admIndex = admissions.findIndex((a) => a.id === admissionId);
  if (admIndex === -1) return { success: false, error: 'Admission not found' };

  admissions[admIndex].status = 'discharged';
  admissions[admIndex].dischargeDate = new Date().toISOString();
  admissions[admIndex].dischargeSummary = dischargeSummary;

  // Mark bed for cleaning
  const bedIndex = beds.findIndex((b) => b.currentAdmissionId === admissionId);
  if (bedIndex !== -1) {
    beds[bedIndex].status = 'cleaning';
    delete beds[bedIndex].currentAdmissionId;
    delete beds[bedIndex].patientName;
    delete beds[bedIndex].uhid;
    delete beds[bedIndex].admittedDate;
    delete beds[bedIndex].attendingDoctor;
  }

  saveBeds(beds);
  saveAdmissions(admissions);

  return { success: true };
}

export function updateBedMaintenance(bedId: string, status: BedDetail['status']): void {
  const beds = getStoredBeds();
  const bed = beds.find((b) => b.id === bedId);
  if (bed) {
    bed.status = status;
    saveBeds(beds);
  }
}
