export interface MedicineItem {
  id: string;
  name: string;
  genericName: string;
  category: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Inhaler' | 'Ointment' | 'IV Fluid';
  strength: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: string; // YYYY-MM
  unitPrice: number;
  stockQuantity: number;
  reorderLevel: number;
  scheduleH: boolean; // Prescription mandatory
  isNearExpiry?: boolean;
}

export interface PharmacyDispenseItem {
  medicineId: string;
  medicineName: string;
  batchNumber: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface PharmacyDispensation {
  id: string;
  billNumber: string;
  patientName: string;
  uhid: string;
  prescribingDoctor: string;
  prescriptionId?: string;
  items: PharmacyDispenseItem[];
  totalAmount: number;
  paymentMode: 'Cash' | 'UPI' | 'Card' | 'IPD Credit';
  status: 'dispensed' | 'pending';
  dispensedBy: string;
  timestamp: string;
}
