import { LabTestOrder, RadiologyStudy } from './diagnostic-types';

const LAB_STORAGE_KEY = 'caresphere_lab_orders';
const RAD_STORAGE_KEY = 'caresphere_radiology_studies';

export const INITIAL_LAB_ORDERS: LabTestOrder[] = [
  {
    id: 'lab-001',
    requisitionNumber: 'REQ-2026-0041',
    patientId: 'pat-001',
    patientName: 'Rahul Verma',
    uhid: 'CS-2026-001045',
    testName: 'Cardiac Troponin-T & CK-MB',
    department: 'Biochemistry',
    specimen: 'Serum (Yellow Top SST)',
    barcode: 'BC-889012',
    orderedByDoctor: 'Dr. Suresh Menon (Cardiology)',
    orderedAt: '08:30 AM',
    status: 'completed',
    criticalFlag: true,
    parameters: [
      { id: 'p1', name: 'Troponin-T hs', unit: 'pg/mL', referenceRange: '< 14', observedValue: '84.5', isAbnormal: true },
      { id: 'p2', name: 'CK-MB', unit: 'ng/mL', referenceRange: '0.0 - 5.0', observedValue: '12.8', isAbnormal: true },
    ],
    pathologistNotes: 'Elevated cardiac enzymes indicative of acute myocardial event. Cardiologist alerted immediately.',
    verifiedBy: 'Dr. Anita Desai (Consultant Pathologist)',
    verifiedAt: '09:15 AM',
  },
  {
    id: 'lab-002',
    requisitionNumber: 'REQ-2026-0042',
    patientId: 'pat-002',
    patientName: 'Priya Sharma',
    uhid: 'CS-2026-001046',
    testName: 'Complete Blood Count (CBC) with ESR',
    department: 'Hematology',
    specimen: 'Whole Blood (EDTA Purple Top)',
    barcode: 'BC-889013',
    orderedByDoctor: 'Dr. Rajesh Iyer (General Medicine)',
    orderedAt: '09:00 AM',
    status: 'analyzing',
    criticalFlag: false,
    parameters: [
      { id: 'p3', name: 'Hemoglobin', unit: 'g/dL', referenceRange: '12.0 - 15.5', observedValue: '11.8', isAbnormal: false },
      { id: 'p4', name: 'Total Leukocyte Count (TLC)', unit: '/cumm', referenceRange: '4000 - 11000', observedValue: '7200', isAbnormal: false },
      { id: 'p5', name: 'Platelet Count', unit: 'lakhs/cumm', referenceRange: '1.5 - 4.5', observedValue: '2.4', isAbnormal: false },
    ],
  },
  {
    id: 'lab-003',
    requisitionNumber: 'REQ-2026-0043',
    patientId: 'pat-004',
    patientName: 'K. Sitaram',
    uhid: 'CS-2026-001048',
    testName: 'Arterial Blood Gas (ABG)',
    department: 'Clinical Pathology',
    specimen: 'Heparinized Arterial Blood',
    barcode: 'BC-889014',
    orderedByDoctor: 'Dr. Suresh Menon (Cardiology)',
    orderedAt: '09:30 AM',
    status: 'sample-collected',
    criticalFlag: false,
    parameters: [
      { id: 'p6', name: 'pH', unit: '', referenceRange: '7.35 - 7.45', observedValue: '7.38', isAbnormal: false },
      { id: 'p7', name: 'pO2', unit: 'mmHg', referenceRange: '80 - 100', observedValue: '86', isAbnormal: false },
      { id: 'p8', name: 'pCO2', unit: 'mmHg', referenceRange: '35 - 45', observedValue: '41', isAbnormal: false },
    ],
  },
  {
    id: 'lab-004',
    requisitionNumber: 'REQ-2026-0044',
    patientId: 'pat-003',
    patientName: 'Amit Patel',
    uhid: 'CS-2026-001047',
    testName: 'Fasting Blood Glucose & HbA1c',
    department: 'Biochemistry',
    specimen: 'Fluoride Plasma & Whole Blood',
    barcode: 'BC-889015',
    orderedByDoctor: 'Dr. Rajesh Iyer (General Medicine)',
    orderedAt: '10:00 AM',
    status: 'ordered',
    criticalFlag: false,
    parameters: [
      { id: 'p9', name: 'Fasting Blood Glucose', unit: 'mg/dL', referenceRange: '70 - 100', observedValue: '142', isAbnormal: true },
      { id: 'p10', name: 'HbA1c', unit: '%', referenceRange: '< 5.7', observedValue: '7.4', isAbnormal: true },
    ],
  },
];

export const INITIAL_RAD_STUDIES: RadiologyStudy[] = [
  {
    id: 'rad-001',
    requisitionNumber: 'RAD-2026-0018',
    patientId: 'pat-001',
    patientName: 'Rahul Verma',
    uhid: 'CS-2026-001045',
    modality: '2D Echo',
    bodyPart: 'Cardiovascular (Transthoracic)',
    clinicalIndication: 'Chest pain, anterior wall STEMI rule-out',
    orderedByDoctor: 'Dr. Suresh Menon',
    orderedAt: '08:45 AM',
    scheduledTime: '10:30 AM',
    status: 'final-signoff',
    radiologistName: 'Dr. Sanjay Nambiar (Radiologist)',
    findings: 'Regional wall motion abnormality in LAD territory. Left ventricular ejection fraction (LVEF) 45%. Mild mitral regurgitation.',
    impression: 'Anterior wall hypokinesia consistent with ischemic event. Moderate LV systolic dysfunction.',
    signedOffAt: '10:55 AM',
  },
  {
    id: 'rad-002',
    requisitionNumber: 'RAD-2026-0019',
    patientId: 'pat-004',
    patientName: 'K. Sitaram',
    uhid: 'CS-2026-001048',
    modality: 'X-Ray',
    bodyPart: 'Chest PA View',
    clinicalIndication: 'Productive cough with low-grade pyrexia for 5 days',
    orderedByDoctor: 'Dr. Rajesh Iyer',
    orderedAt: '09:15 AM',
    scheduledTime: '11:15 AM',
    status: 'procedure-done',
    radiologistName: 'Dr. Sanjay Nambiar',
    findings: 'Bilateral mild bronchovascular markings accentuated in right lower lobe.',
    impression: 'Subsegmental right basal infiltrates suggestive of early bronchopneumonia.',
  },
  {
    id: 'rad-003',
    requisitionNumber: 'RAD-2026-0020',
    patientId: 'pat-003',
    patientName: 'Amit Patel',
    uhid: 'CS-2026-001047',
    modality: 'Ultrasound',
    bodyPart: 'Whole Abdomen & Pelvis',
    clinicalIndication: 'Recurrent epigastric pain and dyspepsia',
    orderedByDoctor: 'Dr. Rajesh Iyer',
    orderedAt: '10:00 AM',
    scheduledTime: '01:30 PM',
    status: 'scheduled',
  },
];

export function getStoredLabOrders(): LabTestOrder[] {
  if (typeof window === 'undefined') return INITIAL_LAB_ORDERS;
  try {
    const raw = localStorage.getItem(LAB_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LAB_STORAGE_KEY, JSON.stringify(INITIAL_LAB_ORDERS));
      return INITIAL_LAB_ORDERS;
    }
    return JSON.parse(raw) as LabTestOrder[];
  } catch (e) {
    console.error('Failed to parse lab orders', e);
    return INITIAL_LAB_ORDERS;
  }
}

export function saveLabOrders(orders: LabTestOrder[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LAB_STORAGE_KEY, JSON.stringify(orders));
  } catch (e) {
    console.error('Failed to persist lab orders', e);
  }
}

export function updateLabOrderStatus(id: string, status: LabTestOrder['status'], verifiedBy?: string): void {
  const orders = getStoredLabOrders();
  const order = orders.find((o) => o.id === id);
  if (order) {
    order.status = status;
    if (status === 'verified' && verifiedBy) {
      order.verifiedBy = verifiedBy;
      order.verifiedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    saveLabOrders(orders);
  }
}

export function getStoredRadiologyStudies(): RadiologyStudy[] {
  if (typeof window === 'undefined') return INITIAL_RAD_STUDIES;
  try {
    const raw = localStorage.getItem(RAD_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(RAD_STORAGE_KEY, JSON.stringify(INITIAL_RAD_STUDIES));
      return INITIAL_RAD_STUDIES;
    }
    return JSON.parse(raw) as RadiologyStudy[];
  } catch (e) {
    console.error('Failed to parse radiology studies', e);
    return INITIAL_RAD_STUDIES;
  }
}

export function saveRadiologyStudies(studies: RadiologyStudy[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(RAD_STORAGE_KEY, JSON.stringify(studies));
  } catch (e) {
    console.error('Failed to persist radiology studies', e);
  }
}

export function signOffRadiologyReport(id: string, radiologistName: string, impression: string, findings: string): void {
  const list = getStoredRadiologyStudies();
  const study = list.find((s) => s.id === id);
  if (study) {
    study.status = 'final-signoff';
    study.radiologistName = radiologistName;
    study.impression = impression;
    study.findings = findings;
    study.signedOffAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    saveRadiologyStudies(list);
  }
}
