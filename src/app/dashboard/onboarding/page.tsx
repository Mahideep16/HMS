'use client';

import React, { useState } from 'react';
import {
  UtensilsCrossed,
  Plus,
  Printer,
  MessageSquare,
  Edit2,
  Check,
  CheckCircle2,
  X,
  Search,
  ChevronRight,
  Clock,
  Heart,
  Activity,
  Flame,
  Apple,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

interface MealSlot {
  time: string;
  name: string;
  recommendation: string;
}

interface DietProtocol {
  id: string;
  title: string;
  category: string;
  indication: string;
  caloriesTarget: string;
  proteinTarget: string;
  meals: MealSlot[];
  foodsToEat: string[];
  foodsToAvoid: string[];
}

const CLINICAL_DIET_PROTOCOLS: DietProtocol[] = [
  {
    id: 'diet-cardio',
    title: 'Cardiovascular Care & DASH Diet',
    category: 'Cardiology',
    indication: 'Hypertension, Post-PTCA, Ischemic Heart Disease',
    caloriesTarget: '1600 - 1800 kcal',
    proteinTarget: '65 - 75 g',
    meals: [
      { time: 'Early Morning (06:30 AM)', name: 'Hydration & Antioxidants', recommendation: 'Warm water with chia seeds and 5 soaked almonds' },
      { time: 'Breakfast (08:30 AM)', name: 'High-Fiber Grains', recommendation: 'Steamed vegetable oats porridge or 2 multigrain idlis with mint coriander chutney' },
      { time: 'Mid-Day Drink (11:00 AM)', name: 'Electrolytes & Potassium', recommendation: 'Fresh tender coconut water or buttermilk with roasted cumin' },
      { time: 'Main Lunch (01:00 PM)', name: 'Balanced Macronutrients', recommendation: 'Brown rice (1 cup) or 2 whole wheat rotis, yellow moong dal, seasonal gourd sabzi, cucumber salad' },
      { time: 'Evening Refreshment (04:30 PM)', name: 'Low Glycemic Snack', recommendation: 'Roasted makhana (foxnuts) or boiled green gram sprouts with lemon' },
      { time: 'Light Dinner (Before 07:30 PM)', name: 'Easy Digestion', recommendation: 'Light mixed vegetable soup and 1 soft jowar roti with bottle gourd stew' },
      { time: 'Bedtime (09:45 PM)', name: 'Endothelial Recovery', recommendation: 'Warm skimmed milk (150ml) with a pinch of turmeric and cinnamon' },
    ],
    foodsToEat: ['Fresh garlic', 'Bottle gourd', 'Oats', 'Flaxseeds', 'Pomegranate', 'Steamed lentils'],
    foodsToAvoid: ['Table salt (>3g/day)', 'Fried snacks', 'Papad & pickles', 'Processed meats', 'Palm oil'],
  },
  {
    id: 'diet-diabetic',
    title: 'Type 2 Diabetes Mellitus Glycemic Control',
    category: 'Diabetology',
    indication: 'Hyperglycemia, Insulin Resistance, HbA1c > 7.0%',
    caloriesTarget: '1500 - 1700 kcal',
    proteinTarget: '70 - 80 g',
    meals: [
      { time: 'Early Morning (06:30 AM)', name: 'Fenugreek Infusion', recommendation: 'Methi seed soaked warm water, 4 walnut halves' },
      { time: 'Breakfast (08:30 AM)', name: 'Complex Carbohydrates', recommendation: 'Moong dal chilla with green chutney or vegetable ragi upma' },
      { time: 'Mid-Day Drink (11:00 AM)', name: 'Low GI Fruit', recommendation: '1 small green apple or guava slices' },
      { time: 'Main Lunch (01:00 PM)', name: 'High Fiber Plate', recommendation: '2 multigrain phulkas, Palak dal, grilled paneer / soya chunks, large raw salad' },
      { time: 'Evening Refreshment (04:30 PM)', name: 'Nutrient Dense', recommendation: 'Roasted chana (gram) and green tea without sugar' },
      { time: 'Light Dinner (Before 07:30 PM)', name: 'Low Carb Regimen', recommendation: 'Clear tomato-coriander soup, steamed broccoli, methi roti' },
      { time: 'Bedtime (09:45 PM)', name: 'Nocturnal Hypoglycemia Buffer', recommendation: 'Half glass warm almond milk with crushed cardamom' },
    ],
    foodsToEat: ['Bitter gourd (Karela)', 'Fenugreek', 'Cinnamon', 'Millet roti', 'Barley', 'Chia seeds'],
    foodsToAvoid: ['White sugar', 'Refined flour (Maida)', 'Fruit juices & sodas', 'Potatoes & white rice excess', 'Bakery biscuits'],
  },
  {
    id: 'diet-ortho',
    title: 'Joint Care, Osteoarthritis & Bone Density',
    category: 'Orthopedics',
    indication: 'Knee Osteoarthritis, Osteopenia, Post-Fracture Healing',
    caloriesTarget: '1700 - 1900 kcal',
    proteinTarget: '80 - 90 g',
    meals: [
      { time: 'Early Morning (06:30 AM)', name: 'Calcium & Omega-3', recommendation: 'Warm water with soaked black raisins and flaxseed powder' },
      { time: 'Breakfast (08:30 AM)', name: 'Bone Strengthening', recommendation: 'Ragi porridge with milk or paneer vegetable stuffed roti' },
      { time: 'Mid-Day Drink (11:00 AM)', name: 'Vitamin C Booster', recommendation: 'Fresh orange slices or amla (Indian gooseberry) shot' },
      { time: 'Main Lunch (01:00 PM)', name: 'Collagen & Cartilage Support', recommendation: 'Steamed rice, rajma / chole, drumstick sambar, homemade curd' },
      { time: 'Evening Refreshment (04:30 PM)', name: 'Joint Anti-Inflammatory', recommendation: 'Roasted sesame seeds, almonds, and warm ginger tea' },
      { time: 'Light Dinner (Before 07:30 PM)', name: 'Light Protein', recommendation: 'Moong dal khichdi with 1 tsp pure cow ghee, steamed zucchini' },
      { time: 'Bedtime (09:45 PM)', name: 'Nocturnal Bone Mineralization', recommendation: 'Warm cow milk with a pinch of nutmeg and turmeric' },
    ],
    foodsToEat: ['Sesame seeds', 'Ragi', 'Drumstick', 'Cow milk & curd', 'Spinach', 'Walnuts'],
    foodsToAvoid: ['Sodas and carbonated drinks', 'Excess refined flour', 'Deep-fried greasy foods', 'Packaged chips'],
  },
];

export default function ClinicalDietStudioPage() {
  const [selectedProtocol, setSelectedProtocol] = useState<DietProtocol>(CLINICAL_DIET_PROTOCOLS[0]);
  const [selectedPatient, setSelectedPatient] = useState('sk strategies (VARA-1002)');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isEditing, setIsEditing] = useState(false);
  const [alertBanner, setAlertBanner] = useState<string | null>(null);

  const filteredProtocols = CLINICAL_DIET_PROTOCOLS.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.indication.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handlePrint = () => {
    window.print();
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(
      `Dear ${selectedPatient.split(' (')[0]},\n\nHere is your customized clinical diet & nutrition chart from *VARA MULTI SPECIALITY HOSPITAL, Gannavaram* for *${selectedProtocol.title}*:\n\n🥣 Breakfast: ${selectedProtocol.meals[1].recommendation}\n🥗 Lunch: ${selectedProtocol.meals[3].recommendation}\n🍵 Dinner: ${selectedProtocol.meals[5].recommendation}\n\n✅ Foods to Include: ${selectedProtocol.foodsToEat.join(', ')}\n❌ Foods to Avoid: ${selectedProtocol.foodsToAvoid.join(', ')}\n\nFor questions, call our Clinical Nutrition desk: 07947426358.`
    );
    window.open(`https://wa.me/918560303216?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6 pb-14 font-sans text-slate-800">
      {/* 1. TOP HEADER matching Reference Image 11 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider font-mono">
              Clinical Nutrition & Therapeutic Diet Studio
            </span>
            <span className="text-xs text-slate-400 font-mono">Disease-Specific Lifestyle Prescriptions</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
            Disease-Specific Clinical Nutrition & Therapeutic Diet Charts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Pre-configured clinical regimens with foods to eat, foods to avoid, calorie targets, and hydration plans. Fully doctor-editable and printable with Vara Hospital logo.
          </p>
        </div>

        {/* Top Right Buttons: Create, Print Branded Diet Chart (Crimson), WhatsApp (Green) */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#881337] hover:bg-[#70102d] text-white px-3.5 py-2 text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print Branded Diet Chart</span>
          </button>

          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white px-3.5 py-2 text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Send to Patient WhatsApp</span>
          </button>
        </div>
      </div>

      {alertBanner && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 font-semibold flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{alertBanner}</span>
          </div>
          <button onClick={() => setAlertBanner(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 2. PRESCRIBING PATIENT SELECTOR BAR matching Reference Image 11 */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#881337] text-white shrink-0 shadow-xs">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
              PRESCRIBING DIET FOR PATIENT
            </span>
            <h3 className="text-sm font-extrabold text-slate-900">
              {selectedPatient}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Change Patient:</span>
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            className="rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs font-bold text-slate-800 outline-none focus:border-emerald-600"
          >
            <option>sk strategies (VARA-1002)</option>
            <option>Deepak Rao (VARA-1001)</option>
            <option>P. Lakshmi Devi (VARA-1003)</option>
            <option>M. Venkata Reddy (VARA-1004)</option>
          </select>
        </div>
      </div>

      {/* 3. TWO-COLUMN SPLIT: Protocol Browser & Meal-by-Meal Timetable */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (4 cols): Clinical Diet Protocols List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="rounded-2xl border border-[#E1E9E4] bg-white p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wider font-mono">
                CLINICAL DIET PROTOCOLS ({filteredProtocols.length})
              </span>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search condition, specialty, nutrition..."
                className="w-full rounded-xl border border-slate-200 bg-[#F7FAF8] py-2 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-emerald-600 font-medium"
              />
            </div>

            {/* Protocol Cards List */}
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {filteredProtocols.map((p) => {
                const isSelected = selectedProtocol.id === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setSelectedProtocol(p)}
                    className={`rounded-2xl border p-3.5 transition-all cursor-pointer space-y-1.5 ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/50 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-slate-900">{p.title}</h4>
                      <span className="rounded bg-slate-100 text-slate-700 text-[10px] font-bold px-1.5 py-0.2">
                        {p.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{p.indication}</p>
                    <div className="flex items-center gap-3 text-[10px] font-mono text-emerald-800 pt-1">
                      <span>🔥 {p.caloriesTarget}</span>
                      <span>🥩 {p.proteinTarget}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (8 cols): MEAL-BY-MEAL NUTRITION TIMETABLE matching Image 11 */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-[#E1E9E4] bg-white p-6 shadow-2xs space-y-5">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 font-mono">
                  {selectedProtocol.category} • EVIDENCE-BASED NUTRITION REGIMEN
                </span>
                <h3 className="text-base font-black text-slate-900 tracking-tight mt-0.5">
                  {selectedProtocol.title}
                </h3>
                <p className="text-xs text-slate-500">{selectedProtocol.indication}</p>
              </div>

              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 px-3.5 py-2 text-xs font-bold transition-all cursor-pointer"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>{isEditing ? 'Save Changes' : 'Edit Every Field'}</span>
              </button>
            </div>

            {/* Meal Slots List matching Image 11 */}
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider font-mono">
                🥗 MEAL-BY-MEAL CLINICAL NUTRITION TIMETABLE:
              </span>

              <div className="space-y-2.5">
                {selectedProtocol.meals.map((meal, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-[#F7FAF8] border border-slate-200/80 text-xs"
                  >
                    <div className="sm:w-56 shrink-0">
                      <span className="font-extrabold text-slate-900 block">{meal.time}</span>
                      <span className="text-[11px] text-slate-400 font-medium">{meal.name}</span>
                    </div>

                    <div className="flex-1 font-medium text-slate-700">
                      {meal.recommendation}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Foods to Eat vs Foods to Avoid (Two column comparison box) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2 text-xs">
                <span className="font-extrabold text-emerald-900 font-mono text-[11px]">
                  ✅ RECOMMENDED FOODS & INGREDIENTS:
                </span>
                <ul className="space-y-1 text-emerald-800 list-disc list-inside text-[11px] font-medium">
                  {selectedProtocol.foodsToEat.map((food, i) => (
                    <li key={i}>{food}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 space-y-2 text-xs">
                <span className="font-extrabold text-rose-900 font-mono text-[11px]">
                  ❌ FOODS TO STRICTLY AVOID / RESTRICT:
                </span>
                <ul className="space-y-1 text-rose-800 list-disc list-inside text-[11px] font-medium">
                  {selectedProtocol.foodsToAvoid.map((food, i) => (
                    <li key={i}>{food}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
