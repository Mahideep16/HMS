'use client';

import React, { useState } from 'react';
import {
  Receipt,
  Search,
  Plus,
  Printer,
  X,
  CreditCard,
  Building,
  CheckCircle2,
  Trash2,
  ShieldCheck,
  QrCode,
  DollarSign,
  Download,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

interface InvoiceLineItem {
  id: string;
  description: string;
  department: string;
  qty: number;
  unitRate: number;
  total: number;
}

interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  patientName: string;
  uhid: string;
  date: string;
  paymentMethod: 'UPI / QR' | 'Cash' | 'Insurance / TPA' | 'Card';
  status: 'Paid' | 'Pending' | 'Partially Paid';
  items: InvoiceLineItem[];
  subtotal: number;
  gst: number;
  discount: number;
  grandTotal: number;
}

const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-2026-3205',
    patientName: 'sk strategies',
    uhid: 'VARA-1002',
    date: '2026-11-19',
    paymentMethod: 'UPI / QR',
    status: 'Paid',
    items: [
      {
        id: 'item-1',
        description: 'Comprehensive Specialist Medical Consultation & Vitals',
        department: 'General Medicine & Diabetology',
        qty: 1,
        unitRate: 800,
        total: 800,
      },
      {
        id: 'item-2',
        description: 'Complete Multi-Specialty Lab & Diagnostic Panel (CBC, LFT, KFT, ECG)',
        department: 'Clinical Pathology & Diagnostics',
        qty: 1,
        unitRate: 4200,
        total: 4200,
      },
      {
        id: 'item-3',
        description: 'Hospital Pharmacy Dispensation (Antibiotics, Antihypertensives & Analgesics)',
        department: 'Hospital Pharmacy',
        qty: 1,
        unitRate: 4500,
        total: 4500,
      },
    ],
    subtotal: 9500,
    gst: 475,
    discount: 460,
    grandTotal: 9515,
  },
  {
    id: 'inv-2',
    invoiceNumber: 'INV-2026-8188',
    patientName: 'Deepak Rao',
    uhid: 'VARA-1001',
    date: '2026-11-18',
    paymentMethod: 'UPI / QR',
    status: 'Paid',
    items: [
      {
        id: 'item-4',
        description: 'Cardiology Consultant Review & 2D-Echocardiography',
        department: 'Cardiology & CCU',
        qty: 1,
        unitRate: 3500,
        total: 3500,
      },
      {
        id: 'item-5',
        description: 'Post-PTCA Cardiac Rehabilitation & Medication Management',
        department: 'Cardiology',
        qty: 1,
        unitRate: 5800,
        total: 5800,
      },
    ],
    subtotal: 9300,
    gst: 465,
    discount: 0,
    grandTotal: 9765,
  },
  {
    id: 'inv-3',
    invoiceNumber: 'INV-2026-1142',
    patientName: 'P. Lakshmi Devi',
    uhid: 'VARA-1003',
    date: '2026-11-17',
    paymentMethod: 'Cash',
    status: 'Paid',
    items: [
      {
        id: 'item-6',
        description: 'Orthopedic Consultation & Knee Joint Intra-Articular Injection',
        department: 'Orthopedics',
        qty: 1,
        unitRate: 2500,
        total: 2500,
      },
      {
        id: 'item-7',
        description: 'Bilateral Knee Digital X-Ray (AP & Lateral views)',
        department: 'Radiology & Imaging',
        qty: 1,
        unitRate: 1200,
        total: 1200,
      },
    ],
    subtotal: 3700,
    gst: 185,
    discount: 100,
    grandTotal: 3785,
  },
];

export default function BillingPage() {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord>(INITIAL_INVOICES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentFilter, setPaymentFilter] = useState<'All' | 'UPI' | 'Cash' | 'Insurance'>('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  // Modal Form State (Image 4 from user)
  const [modalPatient, setModalPatient] = useState('sk strategies (VARA-1002)');
  const [modalPaymentMethod, setModalPaymentMethod] = useState<'UPI / QR' | 'Cash' | 'Card' | 'Insurance / TPA'>('UPI / QR');
  const [modalDiscount, setModalDiscount] = useState<number>(0);
  const [modalItems, setModalItems] = useState<Array<{ description: string; department: string; amount: number }>>([
    { description: 'Specialist Consultation & Vitals', department: 'Consultation', amount: 800 },
    { description: 'Multi-Specialty Clinical Care & Procedure', department: 'Day Care / Minor OT', amount: 8500 },
  ]);

  const modalSubtotal = modalItems.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const modalGst = Math.round(modalSubtotal * 0.05);
  const modalGrandTotal = Math.max(0, modalSubtotal + modalGst - (Number(modalDiscount) || 0));

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.uhid.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      paymentFilter === 'All' ||
      (paymentFilter === 'UPI' && inv.paymentMethod === 'UPI / QR') ||
      (paymentFilter === 'Cash' && inv.paymentMethod === 'Cash') ||
      (paymentFilter === 'Insurance' && inv.paymentMethod === 'Insurance / TPA');

    return matchesSearch && matchesFilter;
  });

  const handleAddLineItem = () => {
    setModalItems([...modalItems, { description: 'Hospital Diagnostic Test / Pharmacy', department: 'Diagnostics', amount: 1200 }]);
  };

  const handleRemoveLineItem = (idx: number) => {
    if (modalItems.length > 1) {
      setModalItems(modalItems.filter((_, i) => i !== idx));
    }
  };

  const handleCreateInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newInv: InvoiceRecord = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName: modalPatient.split(' (')[0],
      uhid: modalPatient.includes('VARA-') ? modalPatient.split('(')[1].split(')')[0] : 'VARA-1002',
      date: new Date().toISOString().split('T')[0],
      paymentMethod: modalPaymentMethod,
      status: 'Paid',
      items: modalItems.map((item, idx) => ({
        id: `item-${Date.now()}-${idx}`,
        description: item.description,
        department: item.department,
        qty: 1,
        unitRate: item.amount,
        total: item.amount,
      })),
      subtotal: modalSubtotal,
      gst: modalGst,
      discount: modalDiscount,
      grandTotal: modalGrandTotal,
    };

    setInvoices([newInv, ...invoices]);
    setSelectedInvoice(newInv);
    setIsCreateModalOpen(false);
    setAlertMessage(`Invoice ${newInv.invoiceNumber} for ${newInv.patientName} created successfully! Total: ₹${newInv.grandTotal.toLocaleString('en-IN')}`);
    setTimeout(() => setAlertMessage(null), 5000);
  };

  const handlePrint = () => {
    window.print();
  };

  const totalBilled = invoices.reduce((sum, inv) => sum + inv.grandTotal, 0);

  return (
    <div className="space-y-6 pb-14 font-sans text-slate-800">
      {/* 1. TOP HEADER matching Reference Image 3 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
              <Receipt className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Billing, Invoicing & Cashless Insurance (TPA) Desk
              </h1>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Cashless insurance claims, surgical package billing, pharmacy settlements, and GST invoices
              </p>
            </div>
          </div>
        </div>

        {/* Top Right Action Button: Gold "+ Generate New Invoice" (Image 3) */}
        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e5a93c] hover:bg-[#d4962c] text-[#1c1917] px-4 py-2.5 text-xs font-black transition-all shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>+ Generate New Invoice</span>
        </button>
      </div>

      {alertMessage && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 font-semibold flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{alertMessage}</span>
          </div>
          <button onClick={() => setAlertMessage(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 2. THREE TOP METRIC TILES matching Reference Image 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tile 1: Total Revenue Billed */}
        <div className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs space-y-1">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">
            TOTAL REVENUE BILLED (UNIT)
          </span>
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-3xl font-black text-slate-900">
              ₹{totalBilled.toLocaleString('en-IN')}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium pt-1">
            {invoices.length} invoices generated this month
          </p>
        </div>

        {/* Tile 2: Cashless Insurance / TPA Claims */}
        <div className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs space-y-1">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">
              CASHLESS INSURANCE / TPA CLAIMS
            </span>
          </div>
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-3xl font-black text-slate-900">₹0</span>
          </div>
          <p className="text-xs text-slate-500 font-medium pt-1">
            Pre-authorized cashless settlements
          </p>
        </div>

        {/* Tile 3: Centralized Unit Audit */}
        <div className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs space-y-1">
          <div className="flex items-center gap-1.5">
            <Building className="h-4 w-4 text-blue-600" />
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">
              CENTRALIZED UNIT AUDIT
            </span>
          </div>
          <div className="pt-1">
            <h3 className="text-base font-extrabold text-slate-900 truncate">
              Vara Hospital - Gannavaram Main
            </h3>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              GSTIN: 37AAACV9821M1ZB
            </p>
          </div>
        </div>
      </div>

      {/* 3. TWO-COLUMN SPLIT WORKSPACE matching Reference Image 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 Cols): Search & Invoices List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search invoice #, patient, UHID..."
                className="w-full rounded-xl border border-slate-200 bg-[#F7FAF8] py-2 pl-9 pr-4 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 font-medium"
              />
            </div>

            {/* Filter Tabs (All, UPI, Cash, Insurance) */}
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100 text-xs font-bold text-center">
              {(['All', 'UPI', 'Cash', 'Insurance'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPaymentFilter(tab)}
                  className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                    paymentFilter === tab
                      ? 'bg-[#e5a93c] text-[#1c1917] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Invoices List Cards (Image 3) */}
            <div className="space-y-2.5 pt-1">
              {filteredInvoices.map((inv) => {
                const isSelected = selectedInvoice?.id === inv.id;
                return (
                  <div
                    key={inv.id}
                    onClick={() => setSelectedInvoice(inv)}
                    className={`rounded-2xl border p-4 transition-all cursor-pointer space-y-2 ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/40 shadow-xs'
                        : 'border-[#E1E9E4] bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-[#991b1b] tracking-wider font-mono">
                        {inv.invoiceNumber}
                      </span>
                      <span className="text-slate-400 font-medium">{inv.date}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {inv.patientName}{' '}
                          <span className="text-xs text-slate-500 font-normal">
                            ({inv.uhid})
                          </span>
                        </h4>
                        <p className="text-base font-black text-slate-900 mt-0.5">
                          ₹{inv.grandTotal.toLocaleString('en-IN')}
                        </p>
                      </div>

                      <span className="rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
                        {inv.paymentMethod}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): INVOICE PREVIEW matching Reference Image 3 */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E1E9E4] bg-white p-6 shadow-2xs space-y-6">
            {/* Preview Header & Print Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-emerald-700" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  Invoice Preview: {selectedInvoice.invoiceNumber}
                </h3>
              </div>

              {/* Dark Green "Print Official Tax Invoice" Button */}
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0c3b28] hover:bg-[#072415] text-white px-4 py-2 text-xs font-bold transition-all shadow-sm cursor-pointer shrink-0"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Official Tax Invoice</span>
              </button>
            </div>

            {/* Official Hospital Tax Invoice Document (Printable 1:1 format) */}
            <div className="border border-slate-200 rounded-2xl p-4 sm:p-6 bg-white space-y-6 text-xs">
              {/* Top Hospital Title & Tax Invoice Badge */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <img
                      src={BRAND.logoPath}
                      alt="Vara Hospital"
                      className="h-8 w-8 object-contain rounded"
                    />
                    <div>
                      <h2 className="text-base font-black tracking-tight text-slate-900 uppercase">
                        VARA MULTI SPECIALITY HOSPITAL
                      </h2>
                      <p className="text-[10px] text-slate-500 font-medium">
                        National Highway 16, Gannavaram, Krishna District, AP - 521101
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 pt-1">
                    Phone: 07947426358 • Email: care@varahospital.com
                  </p>
                  <p className="text-[10px] font-mono text-slate-500">
                    GSTIN: 37AAACV9821M1ZB • Clinical Reg: REG-VARA-2026-5335
                  </p>
                </div>

                <div className="text-right space-y-1">
                  <span className="rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-[10px] font-extrabold px-2.5 py-1 uppercase tracking-wider font-mono">
                    TAX INVOICE
                  </span>
                  <p className="text-xs font-bold text-slate-800 pt-1">
                    Invoice #: <span className="font-mono">{selectedInvoice.invoiceNumber}</span>
                  </p>
                  <p className="text-xs text-slate-500">
                    Date: <strong>{selectedInvoice.date}</strong>
                  </p>
                </div>
              </div>

              {/* Patient Details & Payment Status */}
              <div className="grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <div>
                  <span className="text-[11px] text-slate-400">Patient:</span>
                  <p className="font-extrabold text-slate-900 text-sm mt-0.5">
                    {selectedInvoice.patientName}
                  </p>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    UHID: {selectedInvoice.uhid}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-400">Payment Status:</span>
                  <p className="font-extrabold text-emerald-800 text-sm mt-0.5">
                    {selectedInvoice.status}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Method: <strong>{selectedInvoice.paymentMethod}</strong>
                  </p>
                </div>
              </div>

              {/* Itemized Table matching Image 3 */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                      <th className="py-2.5 px-2">#</th>
                      <th className="py-2.5 px-2">Description / Department</th>
                      <th className="py-2.5 px-2 text-center">Qty</th>
                      <th className="py-2.5 px-2 text-right">Unit Rate</th>
                      <th className="py-2.5 px-2 text-right">Total Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {selectedInvoice.items.map((item, idx) => (
                      <tr key={item.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-2 font-mono text-slate-400 font-bold">{idx + 1}</td>
                        <td className="py-3 px-2">
                          <p className="font-bold text-slate-900">{item.description}</p>
                          <p className="text-[10px] text-slate-500">{item.department}</p>
                        </td>
                        <td className="py-3 px-2 text-center font-mono">{item.qty}</td>
                        <td className="py-3 px-2 text-right font-mono text-slate-600">
                          ₹{item.unitRate.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 px-2 text-right font-mono font-bold text-slate-900">
                          ₹{item.total.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Subtotal, GST, Discount & Grand Total */}
              <div className="flex justify-end pt-2 border-t border-slate-200">
                <div className="w-64 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Sub Total:</span>
                    <span className="font-mono">₹{selectedInvoice.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>CGST + SGST (5%):</span>
                    <span className="font-mono">₹{selectedInvoice.gst.toLocaleString('en-IN')}</span>
                  </div>
                  {selectedInvoice.discount > 0 && (
                    <div className="flex justify-between text-rose-600">
                      <span>Discount:</span>
                      <span className="font-mono">-₹{selectedInvoice.discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                    <span>Grand Total:</span>
                    <span className="font-mono text-emerald-900 text-base">
                      ₹{selectedInvoice.grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Invoice Footer Disclaimer */}
              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-[10px] text-slate-400">
                <p>Generated electronically by Vara Multi Speciality Hospital ERP. Original for Recipient.</p>
                <p className="font-semibold text-slate-600 mt-1 sm:mt-0">Authorized Signatory / Accounts Desk</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CREATE NEW HOSPITAL INVOICE MODAL matching Reference Image 4 */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">Create New Hospital Invoice</h3>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoiceSubmit} className="space-y-4 text-xs">
              {/* Select Patient */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Select Patient</label>
                <select
                  value={modalPatient}
                  onChange={(e) => setModalPatient(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                >
                  <option>sk strategies (VARA-1002)</option>
                  <option>Deepak Rao (VARA-1001)</option>
                  <option>P. Lakshmi Devi (VARA-1003)</option>
                  <option>M. Venkata Reddy (VARA-1004)</option>
                </select>
              </div>

              {/* Billable Line Items */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block font-bold text-slate-700">Billable Line Items</label>
                  <button
                    type="button"
                    onClick={handleAddLineItem}
                    className="text-xs font-bold text-[#e5a93c] hover:text-[#d4962c] cursor-pointer"
                  >
                    + Add Line Item
                  </button>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {modalItems.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => {
                          const updated = [...modalItems];
                          updated[idx].description = e.target.value;
                          setModalItems(updated);
                        }}
                        placeholder="Item description"
                        className="flex-1 rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                      />
                      <select
                        value={item.department}
                        onChange={(e) => {
                          const updated = [...modalItems];
                          updated[idx].department = e.target.value;
                          setModalItems(updated);
                        }}
                        className="w-36 rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                      >
                        <option>Consultation</option>
                        <option>Cardiology / ICU</option>
                        <option>Orthopedics</option>
                        <option>General Surgery</option>
                        <option>Diagnostics & Labs</option>
                        <option>Hospital Pharmacy</option>
                        <option>Day Care / Minor OT</option>
                      </select>
                      <input
                        type="number"
                        value={item.amount}
                        onChange={(e) => {
                          const updated = [...modalItems];
                          updated[idx].amount = Number(e.target.value) || 0;
                          setModalItems(updated);
                        }}
                        className="w-24 rounded-xl border border-slate-300 p-2 text-xs bg-white text-right font-mono focus:border-emerald-600 outline-none font-bold"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveLineItem(idx)}
                        className="text-slate-400 hover:text-rose-600 p-1"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Method & Discount */}
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Payment Method</label>
                  <select
                    value={modalPaymentMethod}
                    onChange={(e) => setModalPaymentMethod(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>UPI / QR Code</option>
                    <option>Cash</option>
                    <option>Credit / Debit Card</option>
                    <option>Insurance / TPA</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Discount (₹)</label>
                  <input
                    type="number"
                    value={modalDiscount}
                    onChange={(e) => setModalDiscount(Number(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-white text-right font-mono focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
              </div>

              {/* Subtotal, GST, Total Payable (matching Image 4) */}
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 text-right space-y-1">
                <p className="text-xs text-slate-500">Subtotal: ₹{modalSubtotal.toLocaleString('en-IN')}</p>
                <p className="text-xs text-slate-500">GST (5%): ₹{modalGst.toLocaleString('en-IN')}</p>
                <p className="text-base font-black text-[#991b1b] pt-1">
                  Total Payable: ₹{modalGrandTotal.toLocaleString('en-IN')}
                </p>
              </div>

              {/* Action Buttons: Cancel & Issue Invoice (Dark green) */}
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0c3b28] hover:bg-[#072415] text-white px-5 py-2.5 text-xs font-bold transition-colors shadow-sm cursor-pointer"
                >
                  Issue Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
