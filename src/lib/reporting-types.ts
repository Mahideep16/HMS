export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: string;
  actorId: string;
  module: 'AUTH' | 'EMR' | 'PATIENTS' | 'APPOINTMENTS' | 'BILLING' | 'PHARMACY' | 'LIS' | 'RIS' | 'IPD';
  action: 'LOGIN' | 'VIEW' | 'CREATE' | 'UPDATE' | 'DELETE' | 'DISPENSE' | 'SIGN_OFF';
  targetResource: string;
  targetId: string;
  patientUhid?: string;
  ipAddress: string;
  status: 'SUCCESS' | 'DENIED' | 'FAILED';
  details: string;
}

export interface ABDMRecord {
  id: string;
  patientUhid: string;
  patientName: string;
  abhaAddress: string; // e.g. anita.sharma@abdm
  abhaNumber: string; // e.g. 91-8821-4402-9912
  linkedHIP: string; // CareSphere Hospital (IN281002)
  consentArtefactId: string;
  linkStatus: 'linked' | 'pending-consent' | 'delinked';
  lastSyncedAt: string;
}

export interface AnalyticsKpiSummary {
  opdFootfallToday: number;
  ipdAdmissionsToday: number;
  totalBedOccupancyRate: number;
  revenueCollectedToday: number;
  pharmacyDispenseCount: number;
  labInvestigationsCompleted: number;
  radiologyStudiesSigned: number;
  averageDoctorConsultationTimeMinutes: number;
  averageERDoorToTriageMinutes: number;
}
