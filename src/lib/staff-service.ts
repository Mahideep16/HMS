import { StaffMember, BiomedicalEquipment, AttendanceRecord } from './staff-types';

const STAFF_STORAGE_KEY = 'caresphere_staff_records';
const EQUIP_STORAGE_KEY = 'caresphere_equipment_records';

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'stf-001',
    employeeCode: 'EMP-DOC-012',
    name: 'Dr. Suresh Menon',
    role: 'Doctor',
    department: 'Cardiology',
    designation: 'Senior Consultant Cardiologist',
    phone: '+91 98450 11223',
    email: 'suresh.menon@caresphere.hospital',
    dateOfJoining: '2021-03-15',
    shift: 'Morning',
    status: 'active',
    attendanceToday: 'present',
    checkInTime: '08:15 AM',
    allocatedWardOrOPD: 'OPD Chamber 102 & ICU',
  },
  {
    id: 'stf-002',
    employeeCode: 'EMP-DOC-015',
    name: 'Dr. Rajesh Iyer',
    role: 'Doctor',
    department: 'General Medicine',
    designation: 'Consultant Physician',
    phone: '+91 98450 22334',
    email: 'rajesh.iyer@caresphere.hospital',
    dateOfJoining: '2022-06-01',
    shift: 'General',
    status: 'active',
    attendanceToday: 'present',
    checkInTime: '08:45 AM',
    allocatedWardOrOPD: 'OPD Chamber 105',
  },
  {
    id: 'stf-003',
    employeeCode: 'EMP-NUR-041',
    name: 'Sister Sunitha G.',
    role: 'Nurse',
    department: 'Nursing Services',
    designation: 'Senior Staff Nurse (RN)',
    phone: '+91 98450 33445',
    email: 'sunitha.g@caresphere.hospital',
    dateOfJoining: '2023-01-10',
    shift: 'Morning',
    status: 'active',
    attendanceToday: 'present',
    checkInTime: '06:55 AM',
    allocatedWardOrOPD: 'ICU / CCU Station',
  },
  {
    id: 'stf-004',
    employeeCode: 'EMP-PHR-008',
    name: 'Ramesh Babu',
    role: 'Pharmacist',
    department: 'Pharmacy',
    designation: 'Chief Pharmacist (B.Pharm)',
    phone: '+91 98450 44556',
    email: 'ramesh.b@caresphere.hospital',
    dateOfJoining: '2020-08-20',
    shift: 'Morning',
    status: 'active',
    attendanceToday: 'present',
    checkInTime: '07:45 AM',
    allocatedWardOrOPD: 'Central OPD Pharmacy',
  },
  {
    id: 'stf-005',
    employeeCode: 'EMP-LAB-019',
    name: 'Anjali Sharma',
    role: 'Lab Technician',
    department: 'Laboratory Services',
    designation: 'Senior Medical Lab Technologist',
    phone: '+91 98450 55667',
    email: 'anjali.s@caresphere.hospital',
    dateOfJoining: '2023-09-01',
    shift: 'Morning',
    status: 'active',
    attendanceToday: 'present',
    checkInTime: '07:30 AM',
    allocatedWardOrOPD: 'Central Biochemistry Lab',
  },
  {
    id: 'stf-006',
    employeeCode: 'EMP-BIO-004',
    name: 'Kiran Kumar V.',
    role: 'Biomedical Engineer',
    department: 'Biomedical Engineering',
    designation: 'Lead Biomedical Engineer',
    phone: '+91 98450 66778',
    email: 'kiran.k@caresphere.hospital',
    dateOfJoining: '2022-11-15',
    shift: 'General',
    status: 'active',
    attendanceToday: 'present',
    checkInTime: '08:30 AM',
    allocatedWardOrOPD: 'Hospital Engineering Bay',
  },
];

export const INITIAL_EQUIPMENT: BiomedicalEquipment[] = [
  {
    id: 'bme-001',
    assetTag: 'CS-BME-ICU-001',
    name: 'Dräger Evita V300 Ventilator',
    department: 'Critical Care',
    wardOrLocation: 'ICU Bed 01',
    manufacturer: 'Dräger Medical',
    model: 'Evita V300',
    serialNumber: 'DRAG-998210',
    installationDate: '2022-04-10',
    lastCalibrationDate: '2026-09-15',
    nextCalibrationDue: '2027-03-15',
    status: 'operational',
    maintenanceContract: 'CMC',
  },
  {
    id: 'bme-002',
    assetTag: 'CS-BME-ICU-004',
    name: 'Philips IntelliVue MX750 Patient Monitor',
    department: 'Critical Care',
    wardOrLocation: 'ICU Bed 04',
    manufacturer: 'Philips Healthcare',
    model: 'IntelliVue MX750',
    serialNumber: 'PHI-776210',
    installationDate: '2022-06-20',
    lastCalibrationDate: '2026-08-10',
    nextCalibrationDue: '2026-11-20', // Approaching calibration
    status: 'operational',
    maintenanceContract: 'CMC',
  },
  {
    id: 'bme-003',
    assetTag: 'CS-BME-RAD-002',
    name: 'GE Revolution ACT CT Scanner 32-Slice',
    department: 'Radiology',
    wardOrLocation: 'Radiology Suite Ground Floor',
    manufacturer: 'GE Healthcare',
    model: 'Revolution ACT',
    serialNumber: 'GE-REV-3392',
    installationDate: '2021-08-15',
    lastCalibrationDate: '2026-05-10',
    nextCalibrationDue: '2026-11-10', // Overdue/Due
    status: 'calibration-due',
    maintenanceContract: 'CMC',
  },
  {
    id: 'bme-004',
    assetTag: 'CS-BME-OT-001',
    name: 'Mindray BeneHeart D6 Defibrillator',
    department: 'Emergency & OT',
    wardOrLocation: 'Emergency Crash Cart 1',
    manufacturer: 'Mindray Bio-Medical',
    model: 'BeneHeart D6',
    serialNumber: 'MIN-554109',
    installationDate: '2023-02-12',
    lastCalibrationDate: '2026-08-01',
    nextCalibrationDue: '2027-02-01',
    status: 'operational',
    maintenanceContract: 'AMC',
  },
];

export function getStoredStaff(): StaffMember[] {
  if (typeof window === 'undefined') return INITIAL_STAFF;
  try {
    const raw = localStorage.getItem(STAFF_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STAFF_STORAGE_KEY, JSON.stringify(INITIAL_STAFF));
      return INITIAL_STAFF;
    }
    return JSON.parse(raw) as StaffMember[];
  } catch (e) {
    console.error('Failed to parse staff', e);
    return INITIAL_STAFF;
  }
}

export function saveStaff(staff: StaffMember[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STAFF_STORAGE_KEY, JSON.stringify(staff));
  } catch (e) {
    console.error('Failed to persist staff', e);
  }
}

export function getStoredEquipment(): BiomedicalEquipment[] {
  if (typeof window === 'undefined') return INITIAL_EQUIPMENT;
  try {
    const raw = localStorage.getItem(EQUIP_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(EQUIP_STORAGE_KEY, JSON.stringify(INITIAL_EQUIPMENT));
      return INITIAL_EQUIPMENT;
    }
    return JSON.parse(raw) as BiomedicalEquipment[];
  } catch (e) {
    console.error('Failed to parse equipment', e);
    return INITIAL_EQUIPMENT;
  }
}

export function saveEquipment(equipment: BiomedicalEquipment[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(EQUIP_STORAGE_KEY, JSON.stringify(equipment));
  } catch (e) {
    console.error('Failed to persist equipment', e);
  }
}

export function updateEquipmentStatus(id: string, status: BiomedicalEquipment['status']): void {
  const list = getStoredEquipment();
  const eq = list.find((e) => e.id === id);
  if (eq) {
    eq.status = status;
    if (status === 'operational') {
      eq.lastCalibrationDate = new Date().toISOString().split('T')[0];
      eq.nextCalibrationDue = '2027-05-15';
    }
    saveEquipment(list);
  }
}
