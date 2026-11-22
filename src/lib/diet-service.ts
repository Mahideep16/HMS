export interface MealItem {
  time: string;
  title: string;
  menu: string[];
  clinicalNotes: string;
}

export interface PatientDietPlan {
  id: string;
  uhid: string;
  patientName: string;
  patientPhone: string;
  doctorName: string;
  department: string;
  dietTitle: string;
  prescribedDate: string;
  dailyCalories: string;
  dailyProtein: string;
  specialRestriction: string;
  hydrationTarget: string;
  meals: {
    earlyMorning: MealItem;
    breakfast: MealItem;
    midMorning: MealItem;
    lunch: MealItem;
    eveningSnack: MealItem;
    dinner: MealItem;
  };
  foodsToEat: { title: string; desc: string }[];
  foodsToAvoid: { title: string; desc: string }[];
  clinicalInstructions: string[];
}

const DIET_STORAGE_KEY = 'caresphere_patient_diets_v1';

export const INITIAL_DIET_PLANS: PatientDietPlan[] = [
  {
    id: 'diet-101',
    uhid: 'CS-2026-001041',
    patientName: 'Anita Sharma',
    patientPhone: '+91 98765 43210',
    doctorName: 'Dr. Suresh Mehta, MD, DM',
    department: 'Cardiology',
    dietTitle: 'Cardiac DASH Clinical Nutrition (Low Sodium, Low Fat)',
    prescribedDate: '2026-11-14',
    dailyCalories: '1,800 kcal / day',
    dailyProtein: '65 g / day',
    specialRestriction: 'Strict Sodium Limit: < 2.0g Salt per day',
    hydrationTarget: '2.5 Liters Clean Water Daily',
    meals: {
      earlyMorning: {
        time: '06:30 AM',
        title: 'Early Morning Cleanser',
        menu: [
          'Warm Lemon-Ginger Water (No Sugar or Honey)',
          '5 Soaked & Peeled Almonds',
          '2 Whole Walnuts (Rich in Omega-3)',
        ],
        clinicalNotes: 'Helps dilate arterial blood vessels and provides anti-inflammatory healthy fats.',
      },
      breakfast: {
        time: '08:30 AM',
        title: 'High-Fiber Heart Breakfast',
        menu: [
          'Option A: Steel-Cut Rolled Oats with 1 pinch Cinnamon & Skimmed Milk',
          'Option B: 2 Steamed Ragi / Multigrain Idlis with Fresh Mint-Coriander Chutney (No added salt)',
        ],
        clinicalNotes: 'Beta-glucan fibers help reduce circulating LDL cholesterol.',
      },
      midMorning: {
        time: '11:00 AM',
        title: 'Mid-Morning Hydration & Electrolytes',
        menu: [
          '1 Medium Green Apple OR 1 Pomegranate Cup',
          '1 Glass Tender Coconut Water (Rich in natural potassium)',
        ],
        clinicalNotes: 'Potassium counteracts excess sodium and gently lowers systemic systolic BP.',
      },
      lunch: {
        time: '01:30 PM',
        title: 'Balanced Clinical Lunch',
        menu: [
          '2 Multigrain Rotis (Jowar, Bajra & Wheat Blend)',
          '1 Cup Steamed Moong Dal (Minimal oil)',
          '1 Cup Palak-Methi (Spinach) Sabzi cooked in Extra Virgin Olive Oil',
          'Cucumber & Tomato Salad with Fresh Lemon Squeeze (Zero table salt)',
        ],
        clinicalNotes: 'High nitrate green leafy vegetables promote endothelial nitric oxide production.',
      },
      eveningSnack: {
        time: '05:00 PM',
        title: 'Light Evening Snack',
        menu: [
          '1 Cup Dry Roasted Makhana (Foxnuts) with Turmeric',
          '1 Cup Green Tea (Unsweetened)',
        ],
        clinicalNotes: 'Low-glycemic crunchy snack to prevent evening hunger spikes without oil.',
      },
      dinner: {
        time: '08:00 PM',
        title: 'Light Early Dinner (Complete before 08:30 PM)',
        menu: [
          'Warm Vegetable Lentil Khichdi OR 100g Grilled Paneer with Steamed Broccoli & French Beans',
          '1 Small Cup Skimmed Curd / Low-fat Yogurt',
        ],
        clinicalNotes: 'Light dinner allows gastrointestinal rest and prevents nocturnal reflux & BP surge.',
      },
    },
    foodsToEat: [
      { title: 'Garlic & Onions', desc: 'Natural allicin compound relaxes vascular smooth muscles.' },
      { title: 'Oats & Whole Millets', desc: 'Soluble fiber absorbs cholesterol in the digestive tract.' },
      { title: 'Extra Virgin Olive Oil', desc: 'High monounsaturated fatty acids (MUFA) to protect coronary endothelium.' },
      { title: 'Fresh Seasonal Berries & Citrus', desc: 'Potent polyphenols & antioxidants for arterial elasticity.' },
    ],
    foodsToAvoid: [
      { title: 'Commercial Pickles & Papads', desc: 'Contains massive hidden sodium that spikes arterial pressure.' },
      { title: 'Deep-Fried Snacks & Samosas', desc: 'Trans-fatty acids accelerate atheromatous plaque buildup.' },
      { title: 'Bakery Products & Pastries', desc: 'High refined carbs and palm oil degrade lipid profile.' },
      { title: 'Extra Table Salt Sprinkling', desc: 'Never add raw salt to cooked rice, salads, or curds.' },
    ],
    clinicalInstructions: [
      'Take morning blood pressure tablet strictly 30 minutes after breakfast.',
      'Maintain an evening walk of 30-40 minutes at comfortable conversation pace.',
      'Record your morning BP before eating and bring the diary to your next 10-day review.',
    ],
  },
  {
    id: 'diet-102',
    uhid: 'CS-2026-001042',
    patientName: 'Vikram Patel',
    patientPhone: '+91 98765 43211',
    doctorName: 'Dr. Ananya Gupta, MS, MCh (Ortho)',
    department: 'Orthopedics',
    dietTitle: 'Osteogenic Bone Healing & Cartilage Repair Protocol',
    prescribedDate: '2026-11-16',
    dailyCalories: '2,100 kcal / day',
    dailyProtein: '85 g / day',
    specialRestriction: 'High Calcium (>1,200mg) & Collagen Co-factors',
    hydrationTarget: '3.0 Liters Clean Water Daily',
    meals: {
      earlyMorning: {
        time: '06:30 AM',
        title: 'Morning Calcium & Vitality',
        menu: [
          '1 Glass Warm Milk with Golden Turmeric & 1 Pinch Black Pepper',
          '1 Teaspoon Crushed White Sesame Seeds (Til - Highest plant calcium source)',
        ],
        clinicalNotes: 'Curcumin combined with piperine suppresses post-surgical joint inflammation.',
      },
      breakfast: {
        time: '08:30 AM',
        title: 'High-Protein Muscle Repair Breakfast',
        menu: [
          'Option A: 2 Boiled Egg Whites + 2 Whole Wheat Toasts with Light Butter',
          'Option B: 150g Fresh Paneer Bhurji with Methi + 2 Soft Chapatis',
        ],
        clinicalNotes: 'Essential amino acids speed up collagen tendon synthesis around knee joint.',
      },
      midMorning: {
        time: '11:00 AM',
        title: 'Vitamin C & Collagen Synthesis Booster',
        menu: [
          '1 Sweet Orange OR 1 Guava (Very high Vitamin C content)',
          'Handful of Roasted Pumpkin Seeds (Zinc for tissue healing)',
        ],
        clinicalNotes: 'Vitamin C is the mandatory enzymatic co-factor for cross-linking collagen fibers.',
      },
      lunch: {
        time: '01:30 PM',
        title: 'Bone Mineralizing Lunch',
        menu: [
          'Brown Rice / Quinoa with High-Protein Sambar',
          'Drumstick (Moringa) Leaf & Vegetable Curry (Rich in bioavailable calcium)',
          '1 Cup Homemade Cow Milk Curd',
        ],
        clinicalNotes: 'Provides slow-burning carbohydrates and bioactive peptides for joint lubrication.',
      },
      eveningSnack: {
        time: '05:00 PM',
        title: 'Sprout & Recovery Bowl',
        menu: [
          '1 Cup Steamed Sprouted Green Moong with Lemon, Cucumber & Tomatoes',
          '1 Cup Herbal Bone-Health Tea',
        ],
        clinicalNotes: 'Sprouted enzymes maximize cellular nutrient bioavailability.',
      },
      dinner: {
        time: '08:00 PM',
        title: 'Nutritious Anti-Inflammatory Dinner',
        menu: [
          'Soft Vegetable Dalia / Broken Wheat Khichdi with Carrots, Peas & Beans',
          'Clear Vegetable Lentil Soup with ginger garnish',
        ],
        clinicalNotes: 'Easy on digestion to ensure deep non-REM restorative sleep for tissue repair.',
      },
    },
    foodsToEat: [
      { title: 'Dairy & Paneer', desc: 'Supplies calcium phosphate crystal building blocks for bone matrix.' },
      { title: 'Moringa & Drumstick', desc: 'Superior mineral density to accelerate periosteal healing.' },
      { title: 'Sesame & Chia Seeds', desc: 'Packed with magnesium, boron, and calcium.' },
      { title: 'Egg Whites & Tofu', desc: 'Prevents post-operative quadriceps muscle atrophy.' },
    ],
    foodsToAvoid: [
      { title: 'Carbonated Soft Drinks', desc: 'Phosphoric acid leaches calcium directly out of bone stores.' },
      { title: 'Processed Refined Sugar', desc: 'Triggers inflammatory cytokines that intensify joint pain.' },
      { title: 'Excessive Black Coffee', desc: 'Increases urinary calcium excretion.' },
      { title: 'Smoking & Alcohol', desc: 'Constricts micro-capillaries supplying the surgical knee capsule.' },
    ],
    clinicalInstructions: [
      'Take Calcium + Vitamin D3 tablet after lunch with plenty of water.',
      'Spend 15 minutes in early morning sunshine (07:30 AM) for natural Vitamin D activation.',
      'Perform gentle passive ankle flexion exercises after meals as advised by physiotherapist.',
    ],
  },
  {
    id: 'diet-103',
    uhid: 'CS-2026-001045',
    patientName: 'Kiran Kumar',
    patientPhone: '+91 83741 84541',
    doctorName: 'Dr. Priya Joshi, MD',
    department: 'General Medicine',
    dietTitle: 'Low-Glycemic Diabetic Metabolic & Cardiac Regimen',
    prescribedDate: '2026-11-14',
    dailyCalories: '1,650 kcal / day',
    dailyProtein: '70 g / day',
    specialRestriction: 'Low Carb (< 120g/day) & Sugar-Free',
    hydrationTarget: '2.8 Liters Daily',
    meals: {
      earlyMorning: {
        time: '06:30 AM',
        title: 'Blood Sugar Stabilizer',
        menu: ['1 Glass Warm Methi (Fenugreek) Seed Water', '4 Soaked Walnuts'],
        clinicalNotes: 'Galactomannan in fenugreek slows intestinal glucose absorption.',
      },
      breakfast: {
        time: '08:30 AM',
        title: 'Slow-Release Protein Breakfast',
        menu: ['2 Moong Dal Chillas (Pancakes) with Paneer filling + Tomato Mint Chutney'],
        clinicalNotes: 'Zero refined flour; eliminates post-prandial glycemic spikes.',
      },
      midMorning: {
        time: '11:00 AM',
        title: 'Nutrient Snack',
        menu: ['1 Cup Fresh Buttermilk (Chaas) with roasted cumin and ginger'],
        clinicalNotes: 'Natural probiotics support gut microbiome and insulin sensitivity.',
      },
      lunch: {
        time: '01:30 PM',
        title: 'High-Fiber Glycemic Lunch',
        menu: ['1 Cup Brown Rice OR 2 Jowar Rotis + 1 Big Bowl Bitter Gourd (Karela) or Methi Curry + Mixed Dal'],
        clinicalNotes: 'Charantin in karela has proven insulin-like properties.',
      },
      eveningSnack: {
        time: '05:00 PM',
        title: 'Evening Refreshment',
        menu: ['Roasted Chana (Bengal Gram) + Cinnamon Green Tea'],
        clinicalNotes: 'Protein-fiber duo maintains steady 5 PM glucose levels.',
      },
      dinner: {
        time: '08:00 PM',
        title: 'Light Dinner (Before 8:15 PM)',
        menu: ['Clear Vegetable Soup + 1 Multigrain Roti with Soya Chunk Curry & Cucumber Salad'],
        clinicalNotes: 'Prevents dawn phenomenon (early morning fasting hyperglycemia).',
      },
    },
    foodsToEat: [
      { title: 'Fenugreek & Cinnamon', desc: 'Improves peripheral tissue insulin receptor sensitivity.' },
      { title: 'Millets (Jowar, Bajra)', desc: 'Complex unrefined carbohydrates with slow digestive transit.' },
      { title: 'Bitter Gourd & Greens', desc: 'Assists cellular glucose uptake without increasing insulin load.' },
    ],
    foodsToAvoid: [
      { title: 'White Sugar, Jaggery & Honey', desc: 'Pure sucrose causing dangerous acute hyperglycemic spikes.' },
      { title: 'White Rice & Maida', desc: 'Extremely high glycemic index foods.' },
      { title: 'Potatoes, Yam & Sweet Corn', desc: 'Starchy root tubers that elevate HbA1c.' },
    ],
    clinicalInstructions: [
      'Take Metformin with dinner to avoid gastrointestinal upset.',
      'Walk 100 paces after each main meal.',
      'Check fasting blood sugar once a week.',
    ],
  },
];

export function getStoredDietPlans(): PatientDietPlan[] {
  if (typeof window === 'undefined') return INITIAL_DIET_PLANS;
  try {
    const raw = localStorage.getItem(DIET_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(DIET_STORAGE_KEY, JSON.stringify(INITIAL_DIET_PLANS));
      return INITIAL_DIET_PLANS;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse diet plans', e);
    return INITIAL_DIET_PLANS;
  }
}

export function saveDietPlans(plans: PatientDietPlan[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(DIET_STORAGE_KEY, JSON.stringify(plans));
  } catch (e) {
    console.error('Failed to save diet plans', e);
  }
}

export function getPatientDietPlan(uhid: string): PatientDietPlan | undefined {
  const all = getStoredDietPlans();
  const direct = all.find((d) => d.uhid.toLowerCase() === uhid.toLowerCase());
  if (direct) return direct;

  // Fallback to sample plan
  return all[0];
}
