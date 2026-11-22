export interface StaffMember {
  id: string;
  employeeCode: string;
  name: string;
  role: 'Doctor' | 'Nurse' | 'Pharmacist' | 'Lab Technician' | 'Receptionist' | 'Administrator' | 'Biomedical Engineer';
  department: string;
  designation: string;
  phone: string;
  email: string;
  dateOfJoining: string;
  shift: 'Morning' | 'Evening' | 'Night' | 'General';
  status: 'active' | 'on-leave' | 'off-duty';
  attendanceToday: 'present' | 'late' | 'absent' | 'on-leave';
  checkInTime?: string;
  allocatedWardOrOPD?: string;
}

export interface BiomedicalEquipment {
  id: string;
  assetTag: string;
  name: string;
  department: string;
  wardOrLocation: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  installationDate: string;
  lastCalibrationDate: string;
  nextCalibrationDue: string;
  status: 'operational' | 'under-maintenance' | 'calibration-due' | 'decommissioned';
  maintenanceContract: 'CMC' | 'AMC' | 'In-House';
}

export interface AttendanceRecord {
  id: string;
  staffId: string;
  employeeCode: string;
  name: string;
  date: string;
  inTime: string;
  outTime?: string;
  status: 'present' | 'late' | 'half-day' | 'absent';
  biometricDeviceId: string;
}
