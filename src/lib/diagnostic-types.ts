export interface LabParameter {
  id: string;
  name: string;
  unit: string;
  referenceRange: string;
  observedValue?: string;
  isAbnormal?: boolean;
}

export interface LabTestOrder {
  id: string;
  requisitionNumber: string;
  patientId: string;
  patientName: string;
  uhid: string;
  testName: string;
  department: 'Biochemistry' | 'Hematology' | 'Microbiology' | 'Pathology' | 'Clinical Pathology';
  specimen: string;
  barcode: string;
  orderedByDoctor: string;
  orderedAt: string;
  status: 'ordered' | 'sample-collected' | 'analyzing' | 'completed' | 'verified';
  criticalFlag: boolean;
  parameters: LabParameter[];
  pathologistNotes?: string;
  verifiedBy?: string;
  verifiedAt?: string;
}

export interface RadiologyStudy {
  id: string;
  requisitionNumber: string;
  patientId: string;
  patientName: string;
  uhid: string;
  modality: 'X-Ray' | 'CT Scan' | 'MRI' | 'Ultrasound' | '2D Echo';
  bodyPart: string;
  clinicalIndication: string;
  orderedByDoctor: string;
  orderedAt: string;
  scheduledTime?: string;
  status: 'scheduled' | 'procedure-done' | 'report-drafted' | 'final-signoff';
  radiologistName?: string;
  findings?: string;
  impression?: string;
  signedOffAt?: string;
}
