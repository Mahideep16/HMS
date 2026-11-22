export interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  hospital: string;
  branch: string;
  doctorId?: string;
  department?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: string;
}

export interface KPICard {
  id: string;
  label: string;
  value: string;
  icon: string;
  trend: 'up' | 'down' | 'neutral';
  trendPercentage: number;
  trendLabel: string;
}

export interface Patient {
  id: string;
  uhid: string; // e.g. CS-2026-001045
  firstName: string;
  lastName: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;
  allergies?: string;
  medicalHistory?: string;
  insuranceProvider?: string;
  policyNumber?: string;
  registeredAt: string;
  status: 'active' | 'in-treatment' | 'discharged';
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  qualification: string;
  experienceYears: number;
  consultationFee: number;
  availableDays: string[];
  slots: string[];
  avatarInitial: string;
  isAvailableToday: boolean;
}

export interface Appointment {
  id: string;
  appointmentNumber: string;
  patientId: string;
  patientName: string;
  uhid: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  tokenNumber: string;
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  type: 'New Consultation' | 'Follow-up' | 'Emergency Check-up' | 'Routine Review';
  chiefComplaint?: string;
}

export interface Vitals {
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  heartRate?: number;
  temperature?: number;
  respiratoryRate?: number;
  spO2?: number;
  weightKg?: number;
  heightCm?: number;
  bmi?: number;
  recordedAt: string;
}

export interface PrescriptionItem {
  id: string;
  medicineName: string;
  dosage: string;
  frequency: string; // e.g. 1-0-1 (After Food)
  durationDays: number;
  instructions?: string;
}

export interface LabRequisitionItem {
  id: string;
  testName: string;
  department: string;
  priority: 'normal' | 'urgent' | 'critical';
  notes?: string;
}

export interface Consultation {
  id: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  uhid: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  chiefComplaints: string;
  vitals: Vitals;
  icd10Diagnosis: string;
  clinicalNotes: string;
  prescriptions: PrescriptionItem[];
  labOrders: LabRequisitionItem[];
  followUpDate?: string;
  status: 'draft' | 'finalized';
}

export interface BedStatus {
  ward: string;
  total: number;
  occupied: number;
  available: number;
  maintenance: number;
}

export interface LabReport {
  id: string;
  patientName: string;
  testName: string;
  requestedBy: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'normal' | 'urgent' | 'critical';
  requestedAt: string;
}

export interface WaitingPatient {
  id: string;
  name: string;
  tokenNumber: string;
  department: string;
  waitTime: string;
  priority: 'normal' | 'urgent' | 'emergency';
}

export interface DepartmentActivity {
  department: string;
  patientsToday: number;
  appointmentsToday: number;
  revenue: number;
  occupancy: number;
}

export interface CollectionData {
  day: string;
  amount: number;
}

export interface BedDetail {
  id: string;
  wardName: string;
  bedNumber: string;
  bedType: 'General' | 'ICU' | 'Pediatric' | 'Maternity' | 'Surgical' | 'Private AC';
  dailyTariff: number;
  status: 'vacant' | 'occupied' | 'maintenance' | 'cleaning' | 'reserved';
  currentAdmissionId?: string;
  patientName?: string;
  uhid?: string;
  admittedDate?: string;
  attendingDoctor?: string;
}

export interface Admission {
  id: string;
  admissionNumber: string;
  patientId: string;
  patientName: string;
  uhid: string;
  admittingDoctorId: string;
  admittingDoctorName: string;
  department: string;
  wardName: string;
  bedNumber: string;
  admissionDate: string;
  provisionalDiagnosis: string;
  status: 'admitted' | 'discharged' | 'transferred';
  dischargeDate?: string;
  dischargeSummary?: string;
}

export interface EmergencyTriage {
  id: string;
  emergencyNumber: string;
  patientName: string;
  uhid?: string;
  age: number;
  gender: string;
  category: 'red' | 'yellow' | 'green';
  chiefComplaint: string;
  arrivalTime: string;
  assignedDoctor: string;
  status: 'triaged' | 'stabilizing' | 'admitted-ipd' | 'discharged';
  bp?: string;
  spO2?: number;
  pulse?: number;
}

export interface MARItem {
  id: string;
  admissionId: string;
  patientName: string;
  bedNumber: string;
  medicineName: string;
  dosage: string;
  route: string;
  scheduledTime: string;
  status: 'pending' | 'administered' | 'held';
  administeredAt?: string;
  administeredBy?: string;
}

export interface NursingHandover {
  id: string;
  shift: 'Morning' | 'Evening' | 'Night';
  nurseName: string;
  wardName: string;
  patientCensus: number;
  criticalPatientsCount: number;
  handoverNotes: string;
  timestamp: string;
}
