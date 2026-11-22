export interface BillLineItem {
  id: string;
  category: 'Consultation' | 'Bed Charges' | 'Laboratory' | 'Radiology' | 'Pharmacy' | 'Nursing / Procedures' | 'OT Charges';
  description: string;
  quantity: number;
  unitRate: number;
  amount: number;
  date: string;
}

export interface HospitalInvoice {
  id: string;
  invoiceNumber: string;
  invoiceType: 'OPD' | 'IPD';
  patientId: string;
  patientName: string;
  uhid: string;
  admissionId?: string;
  attendingDoctor: string;
  billingDate: string;
  items: BillLineItem[];
  subtotal: number;
  discount: number;
  taxAmount: number;
  totalAmount: number;
  advancePaid: number;
  balanceDue: number;
  paymentStatus: 'paid' | 'partial' | 'pending' | 'insurance-claim';
  paymentMode: 'Cash' | 'UPI' | 'Card' | 'Insurance / TPA' | 'Corporate';
  insuranceDetails?: {
    tpaName: string;
    policyNumber: string;
    preAuthCode?: string;
    claimStatus: 'initiated' | 'approved' | 'settled';
  };
}

export interface DayClosingRecord {
  date: string;
  cashTotal: number;
  upiTotal: number;
  cardTotal: number;
  tpaReceivable: number;
  grandTotal: number;
  closedBy: string;
  closedAt: string;
}
