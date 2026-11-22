'use client';

import React, { useState } from 'react';
import {
  FileText,
  Printer,
  Share2,
  Download,
  Calendar,
  CheckCircle2,
  Sparkles,
  HeartPulse,
  Send,
  Eye,
  Layers,
  Clock,
  Phone,
  MessageSquare,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';

interface ClinicalPamphlet {
  id: string;
  category: 'Occasion' | 'Festival' | 'Clinical Treatment' | 'Wellness Camp';
  title: string;
  headline: string;
  subheadline: string;
  heroOffer: string;
  themeColor: string;
  bulletPoints: string[];
  clinicalOutcomes: string[];
  lifestyleAdvice: string;
  doctorInCharge: string;
  appointmentFee: string;
  whatsappMessage: string;
}

const PAMPHLETS: ClinicalPamphlet[] = [
  {
    id: 'pamphlet-1',
    category: 'Clinical Treatment',
    title: 'Anorectal Specialty / Ksharasutra Care',
    headline: 'Permanent Relief from Piles, Fistula & Fissure without Major Surgery',
    subheadline: 'Advanced Classical Minimal-Invasive Ayurvedic Care with Zero Incontinence Risk',
    heroOffer: 'Comprehensive Proctology Consultation + Digital Anoscopy Package @ ₹499 (Standard ₹1,200)',
    themeColor: '#881337', // Deep rose/maroon header like in screenshot
    bulletPoints: [
      'Graded Ksharasutra Therapy: Para-surgical healing for complex high anal fistulae.',
      'Minimal post-operative pain, no prolonged hospital stay (day-care procedure).',
      'Significantly reduced recurrence rate compared to conventional open surgery.',
      'Holistic digestive tract correction to prevent chronic constipation and strain.',
    ],
    clinicalOutcomes: [
      'Over 98% cure rate documented in complex recurrent fistula-in-ano.',
      'Preservation of anal sphincter tone with zero risk of fecal incontinence.',
      'Patient ambulates normally within 24–48 hours post-procedure.',
    ],
    lifestyleAdvice: 'High-fiber diet, Triphala Guggulu support, warm sitz bath protocol, and regulated hydration.',
    doctorInCharge: 'Dr. Suresh Mehta (MS, Senior Surgeon)',
    appointmentFee: '₹499 Package',
    whatsappMessage: 'Hello VARA HOSPITAL, I would like to book an appointment for the Piles & Fistula Special Consultation.',
  },
  {
    id: 'pamphlet-2',
    category: 'Wellness Camp',
    title: 'Joint Pain & Osteoarthritis Relief',
    headline: 'Walk Pain-Free. Nourish Cartilage & Strengthen Bones.',
    subheadline: 'Targeted Janu Basti, Patra Pinda Sweda & Cartilage Rejuvenation Therapy',
    heroOffer: 'Joint Mobility Assessment + 3-Day Herbal Oil Basti Session Package @ ₹1,499 (Save 40%)',
    themeColor: '#105B3E', // Forest green
    bulletPoints: [
      'Medicated warm herbal oil pooling (Janu Basti) to relieve knee joint stiffness.',
      'Reduces synovial inflammation and promotes joint lubrication naturally.',
      'Prevents premature total knee replacement through regenerative tissue therapy.',
      'Customized therapeutic exercises supervised by senior physiotherapists.',
    ],
    clinicalOutcomes: [
      'Marked reduction in WOMAC pain scores within 7 treatment sessions.',
      'Improved joint flexion, stair-climbing ease, and morning stiffness clearance.',
    ],
    lifestyleAdvice: 'Calcium and Asthishrinkhala dietary supplementation, warm water baths, avoiding cold exposure.',
    doctorInCharge: 'Dr. Ananya Gupta (Orthopedic Specialist)',
    appointmentFee: '₹1,499 Package',
    whatsappMessage: 'Hello VARA HOSPITAL, please schedule a Knee Joint Pain & Mobility consultation.',
  },
  {
    id: 'pamphlet-3',
    category: 'Clinical Treatment',
    title: 'Dermatology & Skin Disorders',
    headline: 'Clear, Calmed Skin through Classical Raktamokshana & Detox',
    subheadline: 'Long-term healing for Psoriasis, Eczema, Chronic Urticaria & Acne',
    heroOffer: 'Skin Dosha Analysis + Blood Purification Protocol Review @ ₹399',
    themeColor: '#701A75', // Purple
    bulletPoints: [
      'Classical bloodletting (Siravyadha / Jalaukavacharana leech therapy) for localized toxins.',
      'Internal herbal Rasayanas to address autoimmune triggers and liver stagnation.',
      'Steroid-free botanical formulations with zero organ toxicity.',
      'Deep cellular nourishment restoring skin barrier integrity.',
    ],
    clinicalOutcomes: [
      'Visible scaling reduction and itching relief within 2–3 weeks.',
      'Prolonged disease remission and minimized seasonal flare-ups.',
    ],
    lifestyleAdvice: 'Strict avoidance of incompatible foods (Viruddha Ahara), fermented items, and refined sugar.',
    doctorInCharge: 'Dr. Rajesh Kumar (Senior Consultant)',
    appointmentFee: '₹399 Consultation',
    whatsappMessage: 'Hello VARA HOSPITAL, I want to consult for Skin & Psoriasis Detox treatment.',
  },
  {
    id: 'pamphlet-4',
    category: 'Festival',
    title: 'National Ayurveda & Health Day',
    headline: 'Rediscover the Science of Life this National Health Day',
    subheadline: 'Comprehensive Whole-Body Dinacharya & Preventive Health Check',
    heroOffer: 'Annual Family Health Checkup + Doctor Consultation @ ₹799 for 2 Persons',
    themeColor: '#B45309', // Amber / Gold
    bulletPoints: [
      'Prakriti assessment (Vata, Pitta, Kapha constitutional body-type analysis).',
      'Blood sugar, lipid profile, and blood pressure screening.',
      'Personalized seasonal dietetics (Ritucharya) guide booklet.',
      'Doctor-guided stress management and pranayama recommendations.',
    ],
    clinicalOutcomes: [
      'Early detection of metabolic syndrome and subclinical hypertension.',
      'Actionable daily routine roadmap to prevent chronic lifestyle illness.',
    ],
    lifestyleAdvice: 'Early morning waking (Brahma Muhurta), oil pulling (Gandusha), and mindful hydration.',
    doctorInCharge: 'Chief Medical Officer',
    appointmentFee: '₹799 (Family Package)',
    whatsappMessage: 'Hello VARA HOSPITAL, I would like to book the National Health Day Family Wellness Checkup.',
  },
];

export default function MarketingPamphletsPage() {
  const [selectedPamphlet, setSelectedPamphlet] = useState<ClinicalPamphlet>(PAMPHLETS[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showShareModal, setShowShareModal] = useState<boolean>(false);

  const filtered = PAMPHLETS.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory
  );

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `*${BRAND.name}*\n${selectedPamphlet.headline}\n\n*Special Offer:* ${selectedPamphlet.heroOffer}\n\nBook consultation via WhatsApp: https://wa.me/9104023456789?text=${encodeURIComponent(
        selectedPamphlet.whatsappMessage
      )}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Banner Header matching the screenshot toolbar */}
      <div className="rounded-xl border border-brand-border bg-white p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-bold text-brand-primary">
              Hospital Pamphlet Studio
            </span>
            <span className="text-xs text-brand-text-secondary">
              Clinical Flyers, Camp Handouts & Festival Posters
            </span>
          </div>
          <h1 className="text-2xl font-black text-brand-text tracking-tight mt-1">
            Ayurvedic & Clinical Pamphlets Generator
          </h1>
          <p className="text-xs text-brand-text-secondary">
            Generate printable, high-resolution patient awareness brochures with hospital branding, doctor details, and 1-click WhatsApp distribution.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-primary-dark transition-colors shadow-2xs"
          >
            <Printer className="h-4 w-4" /> Print / Export Flyer
          </button>
          <button
            onClick={handleWhatsAppShare}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors shadow-2xs"
          >
            <MessageSquare className="h-4 w-4" /> Send to WhatsApp
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {['All', 'Clinical Treatment', 'Wellness Camp', 'Festival'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-1.5 font-semibold transition-all shadow-2xs ${
              selectedCategory === cat
                ? 'bg-brand-primary text-white'
                : 'bg-white border border-brand-border text-brand-text hover:bg-brand-light'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Split Grid: Pamphlet Selector + Live Print Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: List of templates (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="rounded-xl border border-brand-border bg-white p-4 shadow-xs">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Available Brochure Templates ({filtered.length})
            </h2>

            <div className="space-y-2.5">
              {filtered.map((item) => {
                const isSelected = selectedPamphlet.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedPamphlet(item)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-brand-primary bg-brand-light/40 shadow-xs'
                        : 'border-brand-border bg-white hover:bg-brand-bg/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="rounded px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider"
                        style={{ backgroundColor: item.themeColor }}
                      >
                        {item.category}
                      </span>
                      <span className="text-[10px] font-mono font-semibold text-brand-primary">
                        {item.appointmentFee}
                      </span>
                    </div>
                    <h3 className="font-bold text-xs text-brand-text mt-2 leading-snug">
                      {item.headline}
                    </h3>
                    <p className="text-[11px] text-brand-text-secondary mt-1 line-clamp-2">
                      {item.subheadline}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: High-fidelity Printable Flyer Document (8 cols) */}
        <div className="lg:col-span-8">
          <div
            id="printable-flyer"
            className="rounded-2xl border-2 border-slate-300 bg-white shadow-xl overflow-hidden print:border-none print:shadow-none"
          >
            {/* Flyer Header Banner */}
            <div
              className="px-8 py-7 text-white relative overflow-hidden"
              style={{ backgroundColor: selectedPamphlet.themeColor }}
            >
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-14 rounded-xl bg-white p-1 shadow-md shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={BRAND.logoPath}
                      alt="VARA HOSPITAL Logo"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-black tracking-tight text-white uppercase">
                      {BRAND.name}
                    </h2>
                    <p className="text-xs text-white/90 font-medium italic">
                      &ldquo;{BRAND.tagline}&rdquo; &bull; Multispeciality Hospital & Research Center
                    </p>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm border border-white/20">
                    NABH Accredited Center
                  </span>
                  <p className="text-[11px] text-white/80 mt-1">Helpline: +91 040 2345 6789</p>
                </div>
              </div>
            </div>

            {/* Flyer Content Area */}
            <div className="p-8 space-y-6">
              {/* Main Headline & Badge */}
              <div className="border-b border-brand-border pb-4 space-y-2">
                <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary uppercase tracking-wider">
                  Special Clinical Focus Program
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-brand-text tracking-tight leading-tight">
                  {selectedPamphlet.headline}
                </h1>
                <p className="text-sm font-semibold text-brand-text-secondary leading-snug">
                  {selectedPamphlet.subheadline}
                </p>
              </div>

              {/* Hero Promotional Box */}
              <div
                className="rounded-xl p-4 text-xs font-bold text-white flex items-center justify-between shadow-xs"
                style={{ backgroundColor: selectedPamphlet.themeColor }}
              >
                <span>SPECIAL CONSULTATION & DIAGNOSTIC PRIVILEGE:</span>
                <span className="text-sm font-black font-mono tracking-wide underline">
                  {selectedPamphlet.heroOffer}
                </span>
              </div>

              {/* 2-Column Clinical Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                {/* Column 1: Key Health Benefits */}
                <div className="rounded-xl border border-brand-border bg-brand-bg/40 p-4 space-y-2.5">
                  <h4 className="font-bold text-sm text-brand-text flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                    Key Health Benefits & Outcomes
                  </h4>
                  <ul className="space-y-2 text-brand-text-secondary">
                    {selectedPamphlet.bulletPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-primary shrink-0 mt-1.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Documented Clinical Success */}
                <div className="rounded-xl border border-brand-border bg-brand-bg/40 p-4 space-y-2.5">
                  <h4 className="font-bold text-sm text-brand-text flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-600" />
                    Specialized Therapeutic Expertise
                  </h4>
                  <ul className="space-y-2 text-brand-text-secondary">
                    {selectedPamphlet.clinicalOutcomes.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Lifestyle / Diet Guidance */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-900 space-y-1">
                <strong className="block font-bold">Clinical Advice & Dietary Protocol:</strong>
                <p className="text-emerald-800">{selectedPamphlet.lifestyleAdvice}</p>
              </div>

              {/* Footer Stamp & Contact Strip */}
              <div className="border-t border-brand-border pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-text-secondary gap-3">
                <div>
                  <p>
                    Supervising Consultant:{' '}
                    <strong className="text-brand-text">{selectedPamphlet.doctorInCharge}</strong>
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Hospital Location: {BRAND.city}, {BRAND.state} &bull; {BRAND.website}
                  </p>
                </div>

                <div className="text-right">
                  <span className="font-bold text-sm text-brand-primary block">
                    Appointments: +91 040 2345 6789
                  </span>
                  <span className="text-[10px] text-slate-500">
                    OPD Hours: 08:00 AM – 08:00 PM (Monday to Saturday)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
