import { AuditLogEntry, ABDMRecord, AnalyticsKpiSummary } from './reporting-types';

const AUDIT_STORAGE_KEY = 'caresphere_audit_logs';
const ABDM_STORAGE_KEY = 'caresphere_abdm_links';

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-001',
    timestamp: '2026-11-13 10:14:22',
    actorName: 'Dr. Suresh Mehta',
    actorRole: 'Doctor',
    actorId: 'doc-001',
    module: 'EMR',
    action: 'SIGN_OFF',
    targetResource: 'Consultation Case Sheet',
    targetId: 'cs-001',
    patientUhid: 'CS-2026-001041',
    ipAddress: '192.168.10.42 (Hospital LAN)',
    status: 'SUCCESS',
    details: 'Digitally signed Cardiology clinical case sheet and issued e-prescription.',
  },
  {
    id: 'log-002',
    timestamp: '2026-11-13 09:42:15',
    actorName: 'Chief Pharmacist Ramesh',
    actorRole: 'Pharmacist',
    actorId: 'stf-004',
    module: 'PHARMACY',
    action: 'DISPENSE',
    targetResource: 'Bill #PH-2026-00341',
    targetId: 'PH-2026-00341',
    patientUhid: 'CS-2026-001046',
    ipAddress: '192.168.10.88 (Pharmacy POS)',
    status: 'SUCCESS',
    details: 'Dispensed 10 Tab. Pan-D and 30 Tab. Telma-40 via FIFO batch deduction.',
  },
  {
    id: 'log-003',
    timestamp: '2026-11-13 09:18:04',
    actorName: 'Dr. Anita Desai',
    actorRole: 'Pathologist',
    actorId: 'stf-path-01',
    module: 'LIS',
    action: 'SIGN_OFF',
    targetResource: 'Troponin-T hs Requisition',
    targetId: 'REQ-2026-0041',
    patientUhid: 'CS-2026-001045',
    ipAddress: '192.168.10.65 (Central Lab)',
    status: 'SUCCESS',
    details: 'Verified elevated cardiac panic values (84.5 pg/mL) and initiated ICU direct alert.',
  },
  {
    id: 'log-004',
    timestamp: '2026-11-13 08:35:10',
    actorName: 'Senior Nurse Sunitha',
    actorRole: 'Nurse',
    actorId: 'stf-003',
    module: 'IPD',
    action: 'UPDATE',
    targetResource: 'e-MAR Administration',
    targetId: 'mar-001',
    patientUhid: 'CS-2026-001045',
    ipAddress: '192.168.10.33 (ICU Station)',
    status: 'SUCCESS',
    details: 'Administered 5000 IU Inj. Heparin IV Bolus to ICU Bed 01.',
  },
  {
    id: 'log-005',
    timestamp: '2026-11-13 08:00:00',
    actorName: 'Hospital Administrator',
    actorRole: 'Admin',
    actorId: 'usr-admin-01',
    module: 'AUTH',
    action: 'LOGIN',
    targetResource: 'Hospital Admin Desk',
    targetId: 'dashboard',
    ipAddress: '192.168.10.10 (Admin Suite)',
    status: 'SUCCESS',
    details: 'Successful administrator two-factor session authentication.',
  },
];

export const INITIAL_ABDM_RECORDS: ABDMRecord[] = [
  {
    id: 'abdm-001',
    patientUhid: 'CS-2026-001041',
    patientName: 'Anita Sharma',
    abhaAddress: 'anita.sharma@abdm',
    abhaNumber: '91-8821-4402-9912',
    linkedHIP: 'CareSphere Multispeciality Hospital (HIP-IN281002)',
    consentArtefactId: 'CONSENT-ABDM-2026-88910',
    linkStatus: 'linked',
    lastSyncedAt: 'Today, 09:30 AM',
  },
  {
    id: 'abdm-002',
    patientUhid: 'CS-2026-001045',
    patientName: 'Rahul Verma',
    abhaAddress: 'rahul.verma@abdm',
    abhaNumber: '91-7712-3390-1120',
    linkedHIP: 'CareSphere Multispeciality Hospital (HIP-IN281002)',
    consentArtefactId: 'CONSENT-ABDM-2026-88911',
    linkStatus: 'linked',
    lastSyncedAt: 'Today, 08:45 AM',
  },
];

export function getStoredAuditLogs(): AuditLogEntry[] {
  if (typeof window === 'undefined') return INITIAL_AUDIT_LOGS;
  try {
    const raw = localStorage.getItem(AUDIT_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(INITIAL_AUDIT_LOGS));
      return INITIAL_AUDIT_LOGS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_AUDIT_LOGS;
  }
}

export function logAuditEvent(entry: Omit<AuditLogEntry, 'id' | 'timestamp'>): void {
  if (typeof window === 'undefined') return;
  const list = getStoredAuditLogs();
  const newEntry: AuditLogEntry = {
    ...entry,
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
  };
  try {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify([newEntry, ...list]));
  } catch (e) {
    console.error('Failed to persist audit log', e);
  }
}

export function getStoredABDMRecords(): ABDMRecord[] {
  if (typeof window === 'undefined') return INITIAL_ABDM_RECORDS;
  try {
    const raw = localStorage.getItem(ABDM_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ABDM_STORAGE_KEY, JSON.stringify(INITIAL_ABDM_RECORDS));
      return INITIAL_ABDM_RECORDS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ABDM_RECORDS;
  }
}

export function saveABDMRecords(records: ABDMRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ABDM_STORAGE_KEY, JSON.stringify(records));
  } catch (e) {
    console.error('Failed to persist ABDM records', e);
  }
}
