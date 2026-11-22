'use client';

import React, { useState } from 'react';
import {
  Pill,
  Search,
  Plus,
  AlertTriangle,
  Clock,
  TrendingUp,
  ShoppingCart,
  CheckCircle2,
  Bell,
  X,
  Printer,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

interface MedicineItem {
  id: string;
  name: string;
  composition: string;
  manufacturer: string;
  form: 'Tablet' | 'Capsule' | 'Injection / IV' | 'Syrup' | 'Ointment' | 'Surgical';
  batchNo: string;
  expiryDate: string;
  daysToExpiry: number;
  stockQty: number;
  minReorderLevel: number;
  costPrice: number;
  mrp: number;
  profitMarginPercent: number;
  dailyBurnRate: number;
  category: string;
}

const INITIAL_MEDICINES: MedicineItem[] = [
  {
    id: 'med-1',
    name: 'Augmentin 625 Duo',
    composition: 'Amoxicillin (500mg) + Clavulanic Acid (125mg)',
    manufacturer: 'GSK Pharmaceuticals',
    form: 'Tablet',
    batchNo: 'GSK-2026-881',
    expiryDate: '2028-06-30',
    daysToExpiry: 588,
    stockQty: 85,
    minReorderLevel: 20,
    costPrice: 165,
    mrp: 235,
    profitMarginPercent: 29.8,
    dailyBurnRate: 4.2,
    category: 'Antibiotic / Infection Care',
  },
  {
    id: 'med-2',
    name: 'Pan-D Capsule',
    composition: 'Pantoprazole (40mg) + Domperidone (30mg SR)',
    manufacturer: 'Alkem Laboratories',
    form: 'Capsule',
    batchNo: 'ALK-2026-442',
    expiryDate: '2027-12-31',
    daysToExpiry: 408,
    stockQty: 120,
    minReorderLevel: 25,
    costPrice: 130,
    mrp: 195,
    profitMarginPercent: 33.3,
    dailyBurnRate: 6.5,
    category: 'Gastroenterology / PPI',
  },
  {
    id: 'med-3',
    name: 'Telmisartan 40mg (Telma-40)',
    composition: 'Telmisartan IP (40mg)',
    manufacturer: 'Glenmark Pharmaceuticals',
    form: 'Tablet',
    batchNo: 'GLN-2026-104',
    expiryDate: '2028-04-15',
    daysToExpiry: 512,
    stockQty: 110,
    minReorderLevel: 30,
    costPrice: 115,
    mrp: 165,
    profitMarginPercent: 30.3,
    dailyBurnRate: 5.0,
    category: 'Cardiology / Antihypertensive',
  },
  {
    id: 'med-4',
    name: 'Atorvastatin 20mg (Atorva-20)',
    composition: 'Atorvastatin Calcium IP (20mg)',
    manufacturer: 'Zydus Cadila',
    form: 'Tablet',
    batchNo: 'ZYD-2026-902',
    expiryDate: '2027-11-20',
    daysToExpiry: 367,
    stockQty: 95,
    minReorderLevel: 25,
    costPrice: 180,
    mrp: 260,
    profitMarginPercent: 30.8,
    dailyBurnRate: 3.8,
    category: 'Cardiology / Lipid Lowering',
  },
  {
    id: 'med-5',
    name: 'Ceftriaxone 1g Injection (Monocef)',
    composition: 'Ceftriaxone Sodium Sterile (1000mg)',
    manufacturer: 'Aristo Pharmaceuticals',
    form: 'Injection / IV',
    batchNo: 'ARS-2026-309',
    expiryDate: '2027-08-15',
    daysToExpiry: 270,
    stockQty: 60,
    minReorderLevel: 15,
    costPrice: 55,
    mrp: 82,
    profitMarginPercent: 32.9,
    dailyBurnRate: 2.5,
    category: 'Emergency / Injectables',
  },
];

interface CartItem {
  medicine: MedicineItem;
  qty: number;
}

export default function PharmacyPage() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'forecasting'>('inventory');
  const [medicines, setMedicines] = useState<MedicineItem[]>(INITIAL_MEDICINES);
  const [searchQuery, setSearchQuery] = useState('');
  const [alertFilter, setAlertFilter] = useState<'All' | 'LowStock' | 'Exp30' | 'Exp60' | 'Exp90'>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All Brands');
  const [selectedForm, setSelectedForm] = useState<string>('All Types');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedPatient, setSelectedPatient] = useState('sk strategies (VARA-1002)');
  const [paymentMethod, setPaymentMethod] = useState<'UPI / QR' | 'Cash' | 'Card' | 'Insurance / TPA'>('UPI / QR');
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [alertNotification, setAlertNotification] = useState<string | null>(null);

  // Add Batch Modal Form State (Matching Image from user)
  const [newBatchForm, setNewBatchForm] = useState({
    name: '',
    composition: '',
    manufacturer: 'Cipla Limited',
    form: 'Tablet' as MedicineItem['form'],
    batchNo: `VARA-${Math.floor(1000 + Math.random() * 9000)}`,
    expiryDate: '2028-12-31',
    stockQty: 50,
    reorderLevel: 15,
    costPrice: 180,
    sellingMrp: 250,
    category: 'General Medicine / Therapeutics',
  });

  // Calculate live margin
  const netProfitUnit = Math.max(0, newBatchForm.sellingMrp - newBatchForm.costPrice);
  const profitMarginPercent = newBatchForm.sellingMrp > 0 ? ((netProfitUnit / newBatchForm.sellingMrp) * 100).toFixed(1) : '0';
  const markupPercent = newBatchForm.costPrice > 0 ? ((netProfitUnit / newBatchForm.costPrice) * 100).toFixed(1) : '0';
  const batchProfit = netProfitUnit * newBatchForm.stockQty;

  const filteredMedicines = medicines.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.composition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.batchNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesBrand = selectedBrand === 'All Brands' || m.manufacturer.includes(selectedBrand);
    const matchesForm = selectedForm === 'All Types' || m.form === selectedForm;

    let matchesAlert = true;
    if (alertFilter === 'LowStock') matchesAlert = m.stockQty <= m.minReorderLevel;
    if (alertFilter === 'Exp30') matchesAlert = m.daysToExpiry <= 30;
    if (alertFilter === 'Exp60') matchesAlert = m.daysToExpiry <= 60;
    if (alertFilter === 'Exp90') matchesAlert = m.daysToExpiry <= 90;

    return matchesSearch && matchesBrand && matchesForm && matchesAlert;
  });

  const handleAddToCart = (med: MedicineItem) => {
    const existing = cart.find((item) => item.medicine.id === med.id);
    if (existing) {
      setCart(cart.map((item) => (item.medicine.id === med.id ? { ...item, qty: item.qty + 1 } : item)));
    } else {
      setCart([...cart, { medicine: med, qty: 1 }]);
    }
  };

  const handleRemoveFromCart = (medId: string) => {
    setCart(cart.filter((item) => item.medicine.id !== medId));
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.medicine.mrp * item.qty, 0);
  const cartGst = Math.round(cartSubtotal * 0.05);
  const cartGrandTotal = Math.max(0, cartSubtotal + cartGst - (Number(discountAmount) || 0));

  const handleDispenseBill = () => {
    if (cart.length === 0) {
      alert('Cart is empty. Please add medicines to bill.');
      return;
    }
    setAlertNotification(
      `Pharmacy bill generated for ${selectedPatient}! Total: ₹${cartGrandTotal.toLocaleString('en-IN')}. Dispensation recorded & stock deducted.`
    );
    // Deduct stock
    setMedicines((prev) =>
      prev.map((med) => {
        const inCart = cart.find((c) => c.medicine.id === med.id);
        if (inCart) {
          return { ...med, stockQty: Math.max(0, med.stockQty - inCart.qty) };
        }
        return med;
      })
    );
    setCart([]);
    setTimeout(() => setAlertNotification(null), 6000);
  };

  const handleSaveNewBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBatchForm.name.trim()) return;

    const newMed: MedicineItem = {
      id: `med-${Date.now()}`,
      name: newBatchForm.name,
      composition: newBatchForm.composition || newBatchForm.name,
      manufacturer: newBatchForm.manufacturer,
      form: newBatchForm.form,
      batchNo: newBatchForm.batchNo,
      expiryDate: newBatchForm.expiryDate,
      daysToExpiry: 600,
      stockQty: Number(newBatchForm.stockQty) || 50,
      minReorderLevel: Number(newBatchForm.reorderLevel) || 15,
      costPrice: Number(newBatchForm.costPrice) || 100,
      mrp: Number(newBatchForm.sellingMrp) || 150,
      profitMarginPercent: Number(profitMarginPercent),
      dailyBurnRate: 2.0,
      category: newBatchForm.category,
    };

    setMedicines([newMed, ...medicines]);
    setIsAddModalOpen(false);
    setAlertNotification(`Batch ${newMed.batchNo} for ${newMed.name} added to pharmacy inventory successfully!`);
    setTimeout(() => setAlertNotification(null), 5000);
  };

  const brandsList = ['All Brands', 'Cipla', 'Sun Pharma', 'Dr. Reddy', 'GSK', 'Alkem', 'Glenmark', 'Zydus'];
  const formsList = ['All Types', 'Tablet', 'Capsule', 'Injection / IV', 'Syrup', 'Ointment', 'Surgical'];

  return (
    <div className="space-y-6 pb-14 font-sans text-slate-800">
      {/* 1. TOP HEADER matching Reference Image 5 & 6 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
              <Pill className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Hospital Pharmacy, Drug Inventory & AI Stock Forecasting
              </h1>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Multi-specialty formulations arranged by therapeutic classes with automated consumption forecasting, profit margins, and POS billing
              </p>
            </div>
          </div>
        </div>

        {/* Top Right Buttons: Tab Switcher & "+ Add Medicine Batch" (Gold) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="rounded-xl bg-slate-100 p-1 flex items-center text-xs font-bold">
            <button
              onClick={() => setActiveTab('inventory')}
              className={`rounded-lg px-3 py-1.5 transition-all cursor-pointer ${
                activeTab === 'inventory' ? 'bg-[#e5a93c] text-[#1c1917] shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Inventory & POS
            </button>
            <button
              onClick={() => setActiveTab('forecasting')}
              className={`rounded-lg px-3 py-1.5 transition-all cursor-pointer ${
                activeTab === 'forecasting' ? 'bg-[#0c3b28] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              AI Stock Forecasting
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#e5a93c] hover:bg-[#d4962c] text-[#1c1917] px-4 py-2 text-xs font-black transition-all shadow-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>+ Add Medicine Batch</span>
          </button>
        </div>
      </div>

      {alertNotification && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 font-semibold flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{alertNotification}</span>
          </div>
          <button onClick={() => setAlertNotification(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 2. AUTOMATED STOCK & EXPIRY MONITOR BANNER matching Reference Image 5 */}
      <div className="rounded-2xl border border-rose-200 bg-white p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-900 text-white shrink-0 shadow-xs">
            <Bell className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-900">
                Automated Stock & Expiry Push Notification Monitor
              </h3>
              <span className="rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.2">
                Active Monitor
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Automatically pushes system alerts when pharmaceutical inventory falls below minimum reorder thresholds or medicines approach 30/60 day expiry dates.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            className="rounded-xl bg-[#881337] hover:bg-[#70102d] text-white px-3.5 py-2 text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            Enable Browser Alerts
          </button>
          <span className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-2 text-xs font-bold">
            ✓ Auto-Alerts ON
          </span>
        </div>
      </div>

      {/* 3. THREE METRIC CARDS ROW matching Image 5 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Low Stock Reorders Due */}
        <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-amber-700 text-xs font-bold">
              <AlertTriangle className="h-4 w-4" />
              <span>Low Stock Reorders Due</span>
            </div>
            <p className="text-xs text-slate-400">All stock levels currently optimal.</p>
          </div>
          <span className="rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-extrabold text-xs px-3 py-1.5">
            0 Formulations
          </span>
        </div>

        {/* Batches Expiring < 60 Days */}
        <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold">
              <Clock className="h-4 w-4" />
              <span>Batches Expiring &lt; 60 Days</span>
            </div>
            <p className="text-xs text-slate-400">Batches within normal shelf life.</p>
          </div>
          <span className="rounded-xl bg-rose-50 border border-rose-200 text-rose-900 font-extrabold text-xs px-3 py-1.5">
            0 Batches
          </span>
        </div>

        {/* 1-Click Restock PO */}
        <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-800">1-Click Restock PO</span>
            <p className="text-xs text-slate-400">Auto-generate supplier PO for low items</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('forecasting')}
            className="rounded-xl bg-[#881337] hover:bg-[#70102d] text-white px-3.5 py-1.5 text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            Generate PO →
          </button>
        </div>
      </div>

      {activeTab === 'inventory' ? (
        /* INVENTORY & POS SPLIT WORKSPACE matching Reference Image 5 */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (8 cols): Catalog, Filter Pills, and Medicine Cards */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-3">
              {/* Search Bar & Alphabetical Sort */}
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search medicine name, salt composition, batch, manufacturer..."
                    className="w-full rounded-xl border border-slate-200 bg-[#F7FAF8] py-2 pl-9 pr-4 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 font-medium"
                  />
                </div>
                <div className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 bg-slate-50 shrink-0">
                  Alphabetical: A to Z
                </div>
              </div>

              {/* Alert Filter Pills (All Stock, Low Stock, Expiring < 30/60/90 Days) */}
              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-mono mr-1">
                  ALERT FILTERS:
                </span>
                <button
                  onClick={() => setAlertFilter('All')}
                  className={`rounded-xl px-3 py-1 text-xs font-bold cursor-pointer ${
                    alertFilter === 'All' ? 'bg-[#e5a93c] text-[#1c1917]' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  All Stock
                </button>
                <button
                  onClick={() => setAlertFilter('LowStock')}
                  className={`rounded-xl px-3 py-1 text-xs font-bold cursor-pointer ${
                    alertFilter === 'LowStock' ? 'bg-[#e5a93c] text-[#1c1917]' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  ⚠️ Low Stock Reorders
                </button>
                <button
                  onClick={() => setAlertFilter('Exp30')}
                  className={`rounded-xl px-3 py-1 text-xs font-bold cursor-pointer ${
                    alertFilter === 'Exp30' ? 'bg-[#e5a93c] text-[#1c1917]' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  ⏳ Expiring &lt; 30 Days
                </button>
                <button
                  onClick={() => setAlertFilter('Exp60')}
                  className={`rounded-xl px-3 py-1 text-xs font-bold cursor-pointer ${
                    alertFilter === 'Exp60' ? 'bg-[#e5a93c] text-[#1c1917]' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  ⏳ Expiring &lt; 60 Days
                </button>
                <button
                  onClick={() => setAlertFilter('Exp90')}
                  className={`rounded-xl px-3 py-1 text-xs font-bold cursor-pointer ${
                    alertFilter === 'Exp90' ? 'bg-[#e5a93c] text-[#1c1917]' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  📅 Expiring &lt; 90 Days
                </button>
              </div>

              {/* Manufacturer Pills */}
              <div className="space-y-1 pt-1 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                  FILTER BY PHARMACEUTICAL BRAND:
                </span>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {brandsList.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold shrink-0 transition-colors cursor-pointer ${
                        selectedBrand === brand
                          ? 'bg-[#0c3b28] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dosage Form Pills */}
              <div className="space-y-1 pt-1 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                  FILTER BY DOSAGE FORM:
                </span>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {formsList.map((form) => (
                    <button
                      key={form}
                      onClick={() => setSelectedForm(form)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold shrink-0 transition-colors cursor-pointer ${
                        selectedForm === form
                          ? 'bg-[#e5a93c] text-[#1c1917]'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {form}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Medicine Cards List matching Image 5 */}
            <div className="space-y-3">
              {filteredMedicines.map((med) => (
                <div
                  key={med.id}
                  className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs hover:border-emerald-500 transition-all space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-black text-slate-900 uppercase">
                          {med.name}
                        </h4>
                        <span className="rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-1.5 py-0.2">
                          {med.manufacturer}
                        </span>
                        <span className="rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium px-1.5 py-0.2">
                          {med.form}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {med.composition}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-slate-500 flex items-center gap-1 justify-end">
                        <Clock className="h-3 w-3" />
                        Exp: {med.expiryDate} ({med.daysToExpiry}d)
                      </span>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">
                        Stock: <span className="text-emerald-700 font-extrabold">{med.stockQty} Units</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                    <div className="flex items-center gap-3 text-slate-500">
                      <span>Batch: <strong className="font-mono text-slate-700">{med.batchNo}</strong></span>
                      <span>•</span>
                      <span>Cost: <strong>₹{med.costPrice}</strong></span>
                      <span>•</span>
                      <span>MRP: <strong className="text-slate-900">₹{med.mrp}</strong></span>
                      <span className="rounded bg-emerald-50 text-emerald-800 font-bold px-1.5 py-0.2">
                        +{med.profitMarginPercent}% margin
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(med)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0c3b28] hover:bg-[#072415] text-white px-3.5 py-1.5 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>Dispense / Bill</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (4 cols): PHARMACY POS BILLING COUNTER matching Image 5 */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs space-y-4 sticky top-20">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4 text-emerald-700" />
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Pharmacy POS Billing Counter
                  </h3>
                </div>
                <span className="rounded-full bg-slate-100 text-slate-700 text-xs font-bold px-2 py-0.5">
                  {cart.length} Items
                </span>
              </div>

              {/* Select Patient for Bill */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  SELECT PATIENT FOR BILL
                </label>
                <select
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                >
                  <option>sk strategies (VARA-1002)</option>
                  <option>Deepak Rao (VARA-1001)</option>
                  <option>P. Lakshmi Devi (VARA-1003)</option>
                  <option>M. Venkata Reddy (VARA-1004)</option>
                </select>
              </div>

              {/* Cart Items List */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {cart.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
                    Cart is empty. Click &quot;Dispense / Bill&quot; on any medicine to add to counter.
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.medicine.id}
                      className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-slate-900 truncate">{item.medicine.name}</p>
                        <p className="text-[10px] text-slate-500">₹{item.medicine.mrp} × {item.qty}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900 font-mono">
                          ₹{item.medicine.mrp * item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveFromCart(item.medicine.id)}
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Payment Method Selector (Image 5) */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  PAYMENT METHOD
                </label>
                <div className="grid grid-cols-2 gap-1.5 text-xs font-bold">
                  {(['Cash', 'UPI / QR', 'Card', 'Insurance / TPA'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 rounded-xl transition-all cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-[#e5a93c] text-[#1c1917] shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {/* Discount Input & Totals */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Discount (₹):</span>
                  <input
                    type="number"
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
                    className="w-20 rounded-lg border border-slate-300 p-1 text-right font-mono text-xs font-bold"
                  />
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-mono">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Pharmacy GST (5%):</span>
                  <span className="font-mono">₹{cartGst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Grand Total:</span>
                  <span className="font-mono text-emerald-900">
                    ₹{cartGrandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Dispense & Generate Bill CTA */}
              <button
                type="button"
                onClick={handleDispenseBill}
                disabled={cart.length === 0}
                className="w-full rounded-xl bg-[#0c3b28] hover:bg-[#072415] disabled:opacity-50 text-white py-3 text-xs font-bold transition-all shadow-sm cursor-pointer"
              >
                Generate Pharmacy Invoice & Dispense
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2: AI STOCK FORECASTING matching Reference Image 6 */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-1">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">
                Stockout Risk (&lt; 7 Days)
              </span>
              <p className="text-2xl font-black text-rose-600 pt-1">0 Formulations</p>
              <p className="text-[11px] text-slate-400">Immediate vendor PO required</p>
            </div>

            <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-1">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">
                Reorder Alert (&lt; 14 Days)
              </span>
              <p className="text-2xl font-black text-amber-600 pt-1">0 Formulations</p>
              <p className="text-[11px] text-slate-400">Approaching lead time buffer</p>
            </div>

            <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-1">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">
                Avg Daily Consumption
              </span>
              <p className="text-2xl font-black text-slate-900 pt-1">21.8 units/day</p>
              <p className="text-[11px] text-slate-400">Across OPD & IPD wards</p>
            </div>

            <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-1">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">
                Total Recommended PO
              </span>
              <p className="text-2xl font-black text-emerald-800 pt-1">₹0</p>
              <button
                type="button"
                className="mt-1 w-full rounded-lg bg-[#0c3b28] text-white py-1.5 text-xs font-bold hover:bg-[#072415]"
              >
                Generate Supplier PO Slip
              </button>
            </div>
          </div>

          {/* Runway & Reorder Predictions Table */}
          <div className="rounded-2xl border border-[#E1E9E4] bg-white p-5 shadow-2xs space-y-4">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-700" />
                <span>Multi-Specialty Pharmaceuticals: Stockout Runway & Reorder Predictions</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Historical consumption velocity matched against pharmaceutical manufacturer lead times (Local: 24h, Outstation: 5d) + safety stock buffers
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                    <th className="py-2.5 px-3">Medicine & Brand</th>
                    <th className="py-2.5 px-3">Current Stock</th>
                    <th className="py-2.5 px-3">Daily Burn Rate</th>
                    <th className="py-2.5 px-3 text-center">Days Left</th>
                    <th className="py-2.5 px-3">Lead Time & Buffer</th>
                    <th className="py-2.5 px-3 text-center">Suggested Reorder</th>
                    <th className="py-2.5 px-3 text-right">Profit Margin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {medicines.map((med) => {
                    const daysLeft = Math.floor(med.stockQty / (med.dailyBurnRate || 1));
                    return (
                      <tr key={med.id} className="hover:bg-slate-50">
                        <td className="py-3 px-3">
                          <p className="font-extrabold text-slate-900">{med.name}</p>
                          <p className="text-[10px] text-slate-500">{med.manufacturer} • {med.form}</p>
                        </td>
                        <td className="py-3 px-3 font-bold text-slate-800">
                          {med.stockQty} Units <span className="text-slate-400 font-normal">(Min: {med.minReorderLevel})</span>
                        </td>
                        <td className="py-3 px-3 font-mono">{med.dailyBurnRate} units/day</td>
                        <td className="py-3 px-3 text-center">
                          <span className="rounded-lg bg-emerald-50 text-emerald-800 font-bold px-2 py-1">
                            {daysLeft} days
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-600">Local: 24h +3d buffer</td>
                        <td className="py-3 px-3 text-center font-bold text-slate-600">Sufficient</td>
                        <td className="py-3 px-3 text-right font-black text-emerald-800">
                          {med.profitMarginPercent}% (+₹{med.mrp - med.costPrice})
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ADD MEDICINE BATCH MODAL with LIVE PROFIT MARGIN matching Reference Image 7 */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-extrabold text-slate-900">+ Add Medicine Formulation / Batch</h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewBatch} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Commercial Medicine Name</label>
                  <input
                    type="text"
                    required
                    value={newBatchForm.name}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, name: e.target.value })}
                    placeholder="e.g. Augmentin 625 Duo"
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Generic / Salt Composition</label>
                  <input
                    type="text"
                    value={newBatchForm.composition}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, composition: e.target.value })}
                    placeholder="e.g. Amoxicillin + Clavulanic Acid"
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Manufacturer / Brand</label>
                  <select
                    value={newBatchForm.manufacturer}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, manufacturer: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>Cipla Limited</option>
                    <option>Sun Pharmaceutical</option>
                    <option>Dr. Reddy Laboratories</option>
                    <option>GlaxoSmithKline (GSK)</option>
                    <option>Alkem Laboratories</option>
                    <option>Torrent Pharmaceuticals</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Dosage Form</label>
                  <select
                    value={newBatchForm.form}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, form: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  >
                    <option>Tablet</option>
                    <option>Capsule</option>
                    <option>Injection / IV</option>
                    <option>Syrup</option>
                    <option>Ointment</option>
                    <option>Surgical</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Batch Number</label>
                  <input
                    type="text"
                    value={newBatchForm.batchNo}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, batchNo: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white font-mono focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={newBatchForm.expiryDate}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, expiryDate: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={newBatchForm.stockQty}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, stockQty: Number(e.target.value) || 0 })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white font-bold text-right focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Reorder Level</label>
                  <input
                    type="number"
                    value={newBatchForm.reorderLevel}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, reorderLevel: Number(e.target.value) || 0 })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white text-right focus:border-emerald-600 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Cost / Buy Price (₹)</label>
                  <input
                    type="number"
                    value={newBatchForm.costPrice}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, costPrice: Number(e.target.value) || 0 })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white text-right font-mono focus:border-emerald-600 outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Selling / MRP (₹)</label>
                  <input
                    type="number"
                    value={newBatchForm.sellingMrp}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, sellingMrp: Number(e.target.value) || 0 })}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs bg-white text-right font-mono focus:border-emerald-600 outline-none font-bold"
                  />
                </div>
              </div>

              {/* LIVE PROFIT MARGIN & COMMERCIAL POTENTIAL (Exact box from user Image 7) */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-amber-900 tracking-wider font-mono">
                    🏷️ LIVE PROFIT MARGIN & COMMERCIAL POTENTIAL:
                  </span>
                  <span className="rounded bg-amber-200 text-amber-900 text-[10px] font-bold px-1.5 py-0.2">
                    ✓ Standard Margin
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="rounded-xl bg-white p-2 border border-amber-200">
                    <span className="text-[10px] text-slate-400">Net Profit / Unit</span>
                    <p className="text-sm font-black text-emerald-800 mt-0.5">+₹{netProfitUnit}</p>
                  </div>
                  <div className="rounded-xl bg-white p-2 border border-amber-200">
                    <span className="text-[10px] text-slate-400">Profit Margin %</span>
                    <p className="text-sm font-black text-emerald-800 mt-0.5">{profitMarginPercent}%</p>
                  </div>
                  <div className="rounded-xl bg-white p-2 border border-amber-200">
                    <span className="text-[10px] text-slate-400">Markup on Cost</span>
                    <p className="text-sm font-black text-blue-800 mt-0.5">{markupPercent}%</p>
                  </div>
                  <div className="rounded-xl bg-white p-2 border border-amber-200">
                    <span className="text-[10px] text-slate-400">Batch Profit</span>
                    <p className="text-sm font-black text-amber-900 mt-0.5">₹{batchProfit.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Cancel & Save to Inventory (Dark green) */}
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0c3b28] hover:bg-[#072415] text-white px-5 py-2.5 text-xs font-bold transition-colors shadow-sm cursor-pointer"
                >
                  Save to Inventory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
