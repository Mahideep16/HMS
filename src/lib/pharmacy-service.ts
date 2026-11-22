import { MedicineItem, PharmacyDispensation } from './pharmacy-types';

const MEDICINES_STORAGE_KEY = 'caresphere_medicines_inventory';
const DISPENSATIONS_STORAGE_KEY = 'caresphere_pharmacy_dispensations';

export const INITIAL_MEDICINES: MedicineItem[] = [
  {
    id: 'med-001',
    name: 'Tab. Pan-D',
    genericName: 'Pantoprazole 40mg + Domperidone 30mg',
    category: 'Capsule',
    strength: '40mg/30mg',
    manufacturer: 'Alkem Laboratories',
    batchNumber: 'ALK-2601',
    expiryDate: '2027-08',
    unitPrice: 14.5,
    stockQuantity: 420,
    reorderLevel: 100,
    scheduleH: false,
  },
  {
    id: 'med-002',
    name: 'Tab. Telma-40',
    genericName: 'Telmisartan 40mg',
    category: 'Tablet',
    strength: '40 mg',
    manufacturer: 'Glenmark Pharmaceuticals',
    batchNumber: 'GLN-9982',
    expiryDate: '2027-11',
    unitPrice: 9.8,
    stockQuantity: 580,
    reorderLevel: 150,
    scheduleH: true,
  },
  {
    id: 'med-003',
    name: 'Inj. Ceftriaxone 1g',
    genericName: 'Ceftriaxone Sodium Sterile',
    category: 'Injection',
    strength: '1 gm vial',
    manufacturer: 'Cipla Ltd',
    batchNumber: 'CIP-4421',
    expiryDate: '2026-12',
    unitPrice: 78.0,
    stockQuantity: 65,
    reorderLevel: 80, // Low stock trigger
    scheduleH: true,
  },
  {
    id: 'med-004',
    name: 'Tab. Clopilet-75',
    genericName: 'Clopidogrel 75mg',
    category: 'Tablet',
    strength: '75 mg',
    manufacturer: 'Sun Pharma',
    batchNumber: 'SUN-1102',
    expiryDate: '2027-05',
    unitPrice: 11.2,
    stockQuantity: 310,
    reorderLevel: 100,
    scheduleH: true,
  },
  {
    id: 'med-005',
    name: 'Inj. Heparin 5000 IU',
    genericName: 'Heparin Sodium',
    category: 'Injection',
    strength: '5000 IU/ml',
    manufacturer: 'Gland Pharma',
    batchNumber: 'GLD-7820',
    expiryDate: '2026-10',
    unitPrice: 145.0,
    stockQuantity: 45,
    reorderLevel: 50,
    scheduleH: true,
    isNearExpiry: true,
  },
  {
    id: 'med-006',
    name: 'IV Normal Saline 0.9%',
    genericName: 'Sodium Chloride 0.9% w/v',
    category: 'IV Fluid',
    strength: '500 ml bottle',
    manufacturer: 'Baxter India',
    batchNumber: 'BAX-3301',
    expiryDate: '2028-01',
    unitPrice: 42.0,
    stockQuantity: 280,
    reorderLevel: 100,
    scheduleH: false,
  },
];

export const INITIAL_DISPENSATIONS: PharmacyDispensation[] = [
  {
    id: 'disp-001',
    billNumber: 'PH-2026-00341',
    patientName: 'Priya Sharma',
    uhid: 'CS-2026-001046',
    prescribingDoctor: 'Dr. Rajesh Iyer',
    items: [
      { medicineId: 'med-001', medicineName: 'Tab. Pan-D', batchNumber: 'ALK-2601', quantity: 10, unitPrice: 14.5, totalPrice: 145.0 },
      { medicineId: 'med-002', medicineName: 'Tab. Telma-40', batchNumber: 'GLN-9982', quantity: 30, unitPrice: 9.8, totalPrice: 294.0 },
    ],
    totalAmount: 439.0,
    paymentMode: 'UPI',
    status: 'dispensed',
    dispensedBy: 'Chief Pharmacist Ramesh (B.Pharm)',
    timestamp: '09:40 AM',
  },
];

export function getStoredMedicines(): MedicineItem[] {
  if (typeof window === 'undefined') return INITIAL_MEDICINES;
  try {
    const raw = localStorage.getItem(MEDICINES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(MEDICINES_STORAGE_KEY, JSON.stringify(INITIAL_MEDICINES));
      return INITIAL_MEDICINES;
    }
    return JSON.parse(raw) as MedicineItem[];
  } catch (e) {
    console.error('Failed to parse medicines', e);
    return INITIAL_MEDICINES;
  }
}

export function saveMedicines(items: MedicineItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MEDICINES_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to persist medicines', e);
  }
}

export function getStoredDispensations(): PharmacyDispensation[] {
  if (typeof window === 'undefined') return INITIAL_DISPENSATIONS;
  try {
    const raw = localStorage.getItem(DISPENSATIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(DISPENSATIONS_STORAGE_KEY, JSON.stringify(INITIAL_DISPENSATIONS));
      return INITIAL_DISPENSATIONS;
    }
    return JSON.parse(raw) as PharmacyDispensation[];
  } catch (e) {
    console.error('Failed to parse dispensations', e);
    return INITIAL_DISPENSATIONS;
  }
}

export function recordDispensation(dispensation: PharmacyDispensation): void {
  if (typeof window === 'undefined') return;
  const list = getStoredDispensations();
  const medicines = getStoredMedicines();

  // Deduct stock using FIFO principle
  dispensation.items.forEach((item) => {
    const med = medicines.find((m) => m.id === item.medicineId);
    if (med) {
      med.stockQuantity = Math.max(0, med.stockQuantity - item.quantity);
    }
  });

  saveMedicines(medicines);
  try {
    localStorage.setItem(DISPENSATIONS_STORAGE_KEY, JSON.stringify([dispensation, ...list]));
  } catch (e) {
    console.error('Failed to persist dispensation', e);
  }
}
