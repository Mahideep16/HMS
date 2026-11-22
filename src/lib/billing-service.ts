import { HospitalInvoice, DayClosingRecord } from './billing-types';

const BILLING_STORAGE_KEY = 'caresphere_invoices_data';

export const INITIAL_INVOICES: HospitalInvoice[] = [
  {
    id: 'inv-001',
    invoiceNumber: 'INV-2026-00812',
    invoiceType: 'IPD',
    patientId: 'pat-001',
    patientName: 'Rahul Verma',
    uhid: 'CS-2026-001045',
    admissionId: 'adm-001',
    attendingDoctor: 'Dr. Suresh Menon (Cardiology)',
    billingDate: 'Today',
    items: [
      { id: 'item-1', category: 'Bed Charges', description: 'ICU Bed Charges (Day 1)', quantity: 1, unitRate: 4500, amount: 4500, date: 'Today' },
      { id: 'item-2', category: 'Consultation', description: 'Critical Care Specialist Round', quantity: 2, unitRate: 1200, amount: 2400, date: 'Today' },
      { id: 'item-3', category: 'Laboratory', description: 'Cardiac Troponin-T hs & CK-MB', quantity: 1, unitRate: 1800, amount: 1800, date: 'Today' },
      { id: 'item-4', category: 'Radiology', description: '2D Echocardiogram Transthoracic', quantity: 1, unitRate: 2500, amount: 2500, date: 'Today' },
      { id: 'item-5', category: 'Pharmacy', description: 'Inj. Heparin & Cardiac Infusions', quantity: 1, unitRate: 1650, amount: 1650, date: 'Today' },
    ],
    subtotal: 12850,
    discount: 500,
    taxAmount: 0,
    totalAmount: 12350,
    advancePaid: 10000,
    balanceDue: 2350,
    paymentStatus: 'partial',
    paymentMode: 'Insurance / TPA',
    insuranceDetails: {
      tpaName: 'Star Health & Allied Insurance',
      policyNumber: 'SH-299810-AP',
      preAuthCode: 'PA-2026-8801',
      claimStatus: 'approved',
    },
  },
  {
    id: 'inv-002',
    invoiceNumber: 'INV-2026-00813',
    invoiceType: 'OPD',
    patientId: 'pat-002',
    patientName: 'Priya Sharma',
    uhid: 'CS-2026-001046',
    attendingDoctor: 'Dr. Rajesh Iyer (General Medicine)',
    billingDate: 'Today',
    items: [
      { id: 'item-6', category: 'Consultation', description: 'OPD Specialist Consultation Fee', quantity: 1, unitRate: 600, amount: 600, date: 'Today' },
      { id: 'item-7', category: 'Laboratory', description: 'Complete Blood Count (CBC) with ESR', quantity: 1, unitRate: 450, amount: 450, date: 'Today' },
    ],
    subtotal: 1050,
    discount: 0,
    taxAmount: 0,
    totalAmount: 1050,
    advancePaid: 1050,
    balanceDue: 0,
    paymentStatus: 'paid',
    paymentMode: 'UPI',
  },
  {
    id: 'inv-003',
    invoiceNumber: 'INV-2026-00814',
    invoiceType: 'OPD',
    patientId: 'pat-003',
    patientName: 'Amit Patel',
    uhid: 'CS-2026-001047',
    attendingDoctor: 'Dr. Rajesh Iyer',
    billingDate: 'Today',
    items: [
      { id: 'item-8', category: 'Consultation', description: 'OPD Consultation Fee', quantity: 1, unitRate: 600, amount: 600, date: 'Today' },
      { id: 'item-9', category: 'Laboratory', description: 'Fasting Blood Sugar & HbA1c', quantity: 1, unitRate: 650, amount: 650, date: 'Today' },
      { id: 'item-10', category: 'Radiology', description: 'USG Abdomen & Pelvis', quantity: 1, unitRate: 1400, amount: 1400, date: 'Today' },
    ],
    subtotal: 2650,
    discount: 150,
    taxAmount: 0,
    totalAmount: 2500,
    advancePaid: 2500,
    balanceDue: 0,
    paymentStatus: 'paid',
    paymentMode: 'Cash',
  },
];

export function getStoredInvoices(): HospitalInvoice[] {
  if (typeof window === 'undefined') return INITIAL_INVOICES;
  try {
    const raw = localStorage.getItem(BILLING_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(BILLING_STORAGE_KEY, JSON.stringify(INITIAL_INVOICES));
      return INITIAL_INVOICES;
    }
    return JSON.parse(raw) as HospitalInvoice[];
  } catch (e) {
    console.error('Failed to parse invoices', e);
    return INITIAL_INVOICES;
  }
}

export function saveInvoices(invoices: HospitalInvoice[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BILLING_STORAGE_KEY, JSON.stringify(invoices));
  } catch (e) {
    console.error('Failed to persist invoices', e);
  }
}

export function recordPayment(invoiceId: string, amount: number, mode: HospitalInvoice['paymentMode']): void {
  const invoices = getStoredInvoices();
  const inv = invoices.find((i) => i.id === invoiceId);
  if (inv) {
    inv.advancePaid += amount;
    inv.balanceDue = Math.max(0, inv.totalAmount - inv.advancePaid);
    if (inv.balanceDue === 0) {
      inv.paymentStatus = 'paid';
    } else {
      inv.paymentStatus = 'partial';
    }
    inv.paymentMode = mode;
    saveInvoices(invoices);
  }
}

export function createNewInvoice(invoice: HospitalInvoice): void {
  const invoices = getStoredInvoices();
  saveInvoices([invoice, ...invoices]);
}
