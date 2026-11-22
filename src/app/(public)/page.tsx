import Link from 'next/link';
import {
  HeartPulse,
  Calendar,
  ShieldCheck,
  Stethoscope,
  Activity,
  Award,
  Clock,
  Phone,
  BedDouble,
  FlaskConical,
  Microscope,
  ArrowRight,
  CheckCircle2,
  Users,
  Sparkles,
  MapPin,
  Ambulance,
  BadgeCheck,
  Navigation,
  Building2,
  Baby,
  ChevronRight,
} from 'lucide-react';
import { BRAND } from '@/lib/constants';
import { DOCTORS_DIRECTORY } from '@/lib/doctor-service';
import type { Doctor } from '@/lib/types';

export default function PublicHomePage() {
  return (
    <div className="space-y-20 pb-20">
      {/* 1. HERO SECTION: International World-Class Healthcare Experience */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#E8F5EC] via-[#F4F9F6] to-white border-b border-brand-border py-6 sm:py-8 lg:py-10">
        {/* Subtle decorative background ambient glow circles */}
        <div className="absolute top-0 right-1/4 -mt-12 -mr-12 w-96 h-96 rounded-full bg-emerald-200/40 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 -mb-12 w-80 h-80 rounded-full bg-emerald-300/30 blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column (6 cols): Hospital Vision, Headline & Trust Badges */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-emerald-800 border border-emerald-200 shadow-2xs">
                <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                <span>NABH Accredited 150-Bed Multispeciality Hospital</span>
                <span className="text-emerald-400">&bull;</span>
                <span className="text-emerald-700">{BRAND.city}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
                Compassionate Healing. <br />
                <span className="bg-gradient-to-r from-[#105B3E] via-[#167D55] to-[#0A3D29] bg-clip-text text-transparent">
                  World-Class Clinical Science.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed font-medium">
                <strong className="text-slate-900 font-bold">{BRAND.name}</strong> is Gannavaram&apos;s premier multi-speciality tertiary care institution, bringing senior cardiologists, orthopedic surgeons, modular ICUs, and 24x7 trauma care to Krishna District residents and IT corridor professionals.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] px-6 py-3.5 text-xs sm:text-sm font-bold text-white hover:from-[#0d4c33] hover:to-[#136846] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book OPD Consultation</span>
                </Link>

                <a
                  href={`tel:${BRAND.phone}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-300 hover:border-emerald-600 px-5 py-3.5 text-xs sm:text-sm font-bold text-slate-900 hover:bg-emerald-50 transition-all shadow-2xs group"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                  </span>
                  <Phone className="h-4 w-4 text-red-600 group-hover:scale-110 transition-transform" />
                  <span className="font-mono">{BRAND.phone}</span>
                </a>

                <Link
                  href="/patient/login"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-300 hover:bg-amber-100 px-4 py-3.5 text-xs sm:text-sm font-bold text-amber-950 transition-all shadow-2xs"
                >
                  <Users className="h-4 w-4 text-amber-700" />
                  <span>Patient Portal</span>
                </Link>
              </div>

              {/* Quick Trust Stat Badges (Fluid 2-col on mobile, 4-col on tablet/desktop) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-slate-200 text-center sm:text-left">
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">150+</p>
                  <p className="text-[11px] text-slate-500 font-medium">Beds &amp; Critical Care</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight">24/7</p>
                  <p className="text-[11px] text-slate-500 font-medium">Trauma &amp; Casualty</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">45+</p>
                  <p className="text-[11px] text-slate-500 font-medium">Specialists</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight">35+</p>
                  <p className="text-[11px] text-slate-500 font-medium">Cashless TPAs</p>
                </div>
              </div>
            </div>

            {/* Right Column (6 cols): International Clinical Hero Photo & Floating Trust Cards */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border-2 border-white shadow-2xl bg-white aspect-[4/3] sm:aspect-[16/11]">
                {/* Real High-Resolution Doctor & Patient Clinical Photo */}
                <img
                  src="/images/hero-doctor-patient.jpg"
                  alt="Doctor consulting with patient at Vara Multi Speciality Hospital"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />

                {/* Subtle gradient vignette at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />

                {/* Top Right Floating Gold Accreditation Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-2.5 px-3.5 shadow-lg border border-amber-200/90 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-300">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800">NABH Accredited</span>
                    <span className="text-xs font-black text-slate-900">Hospital Standards</span>
                  </div>
                </div>

                {/* Bottom Left Floating Doctor Trust Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-slate-200/80 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 shrink-0 font-bold">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-xs text-slate-900">Dr. Suresh Mehta &amp; Clinical Faculty</span>
                      <BadgeCheck className="h-3.5 w-3.5 text-blue-600 inline" />
                    </div>
                    <p className="text-[10px] text-slate-600 mt-0.2 font-medium">
                      Senior Interventional Cardiology, Ortho &amp; Surgery
                    </p>
                    <span className="inline-block text-[9px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded mt-0.5">
                      Daily OPD Consultations 09:00 AM - 08:00 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Horizontal OPD Quick-Consultation Bar (Mayo/Cleveland Clinic Style) */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-lg space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-700" />
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider font-mono">
                  EXPRESS CONSULTATION DESK &bull; INSTANT OPD APPOINTMENT
                </span>
              </div>
              <span className="text-[11px] text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 self-start sm:self-auto">
                No Pre-payment Required &bull; Pay at Hospital Desk
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-5">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  1. Clinical Speciality / Department
                </label>
                <select
                  aria-label="Clinical Speciality / Department"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-2.5 text-xs text-slate-800 font-medium focus:border-emerald-600 outline-none"
                >
                  <option>Cardiology &amp; Cardiac Care (CCU)</option>
                  <option>General Medicine &amp; Diabetology Clinic</option>
                  <option>Orthopedics, Joint Replacement &amp; Spine</option>
                  <option>Pediatrics &amp; Neonatology (NICU)</option>
                  <option>Obstetrics &amp; Gynecology</option>
                  <option>General &amp; Laparoscopic Surgery</option>
                  <option>Ayurvedic &amp; Panchakarma Specialty</option>
                </select>
              </div>

              <div className="sm:col-span-4">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  2. Preferred Date of Visit
                </label>
                <input
                  aria-label="Preferred Date of Visit"
                  type="date"
                  defaultValue="2026-11-19"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-2 text-xs font-mono text-slate-800 focus:border-emerald-600 outline-none"
                />
              </div>

              <div className="sm:col-span-3 pt-4 sm:pt-4">
                <Link
                  href="/book-appointment"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] hover:from-[#0D4C33] hover:to-[#126846] py-2.5 px-4 text-xs font-bold text-white transition-all shadow-sm hover:shadow-md cursor-pointer text-center"
                >
                  <span>Check Available Doctors</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT HOSPITAL SPOTLIGHT: Gannavaram & Krishna District Tertiary Care */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-[#F4F9F6] via-white to-[#EAF5EF] p-8 sm:p-12 shadow-lg space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column (6 cols): Hospital Heritage & Vision */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 text-emerald-900 px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                <Building2 className="h-3.5 w-3.5 text-emerald-700" />
                <span>ABOUT VARA MULTI SPECIALITY HOSPITAL</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Healthcare Excellence Rooted in Empathy &bull;{' '}
                <span className="text-emerald-800 italic font-serif">&ldquo;Every Life is a Varam&rdquo;</span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                Established as Gannavaram&apos;s foremost multi-speciality tertiary care institution, <strong className="text-slate-900 font-bold">{BRAND.name}</strong> bridges the vital healthcare divide between rural Krishna District communities and the fast-growing Vijayawada Airport IT corridor.
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                With 150 inpatient beds, a 16-bed advanced critical care ICU, 4 modular laminar-flow surgical suites, and round-the-clock emergency casualty, we ensure world-class medical science is always accessible, ethical, and affordable.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white px-5 py-3 shadow-sm transition-all"
                >
                  <span>Read Full Hospital Story</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <div className="flex items-center gap-2 text-slate-700">
                  <Award className="h-4 w-4 text-amber-500" />
                  <span>NABH Quality Certified &bull; ISO 9001:2015</span>
                </div>
              </div>
            </div>

            {/* Right Column (6 cols): 4 Core Hospital Pillars */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2 hover:border-emerald-300 transition-all">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 font-bold">
                  <BedDouble className="h-5 w-5" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">150 Beds &amp; 16-Bed ICU</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Equipped with Dräger invasive ventilators, multi-para monitors, and central oxygen delivery.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2 hover:border-emerald-300 transition-all">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 font-bold">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">45+ Senior Clinicians</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Full-time certified super-specialists in Cardiology, Ortho, Surgery, Gynecology, Pediatrics &amp; Dental.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2 hover:border-emerald-300 transition-all">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 font-bold">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">Aarogyasri &amp; 35+ TPAs</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Cashless government healthcare scheme access along with all leading health insurance providers.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2 hover:border-emerald-300 transition-all">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-700 font-bold">
                  <Ambulance className="h-5 w-5" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">24/7 Trauma on NH-16</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Immediate trauma resuscitation bay, acute stroke triage, and GPS ambulance response team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLINICAL SPECIALITIES: Centers of Excellence */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Centers of Excellence
          </span>
          <h2 className="text-3xl font-extrabold text-brand-text tracking-tight mt-2">
            Comprehensive Multispeciality Medical Care
          </h2>
          <p className="text-sm text-brand-text-secondary leading-relaxed">
            Equipped with modern medical infrastructure, digital radiodiagnosis, Dräger ventilators, and dedicated ICU & CCU monitoring in Gannavaram.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            {
              title: 'Cardiology & CCU',
              desc: 'Cath Lab, 2D Echocardiography, cardiac biomarkers, intensive coronary care & pacemaker support.',
              icon: HeartPulse,
              dept: 'cardiology',
            },
            {
              title: 'Orthopedics & Spine',
              desc: 'Joint replacement, trauma fracture care, arthroscopy, and minimally invasive spinal surgery.',
              icon: Activity,
              dept: 'orthopedics',
            },
            {
              title: 'General Medicine & Diab.',
              desc: 'Comprehensive diabetes management, hypertension, infectious disease clinics & geriatric medicine.',
              icon: Stethoscope,
              dept: 'general-medicine',
            },
            {
              title: 'Critical Care (ICU/NICU)',
              desc: '16-bed advanced ICU with Dräger invasive ventilators, arterial lines & 24x7 resident intensivists.',
              icon: BedDouble,
              dept: 'critical-care',
            },
            {
              title: 'Pediatrics & Child Care',
              desc: 'Neonatal ICU, developmental screening, immunization schedules, and pediatric emergency medicine.',
              icon: Award,
              dept: 'pediatrics',
            },
            {
              title: 'Obstetrics & Gynecology',
              desc: 'High-risk maternity care, painless deliveries, laparoscopic gynecology, and infertility evaluation.',
              icon: ShieldCheck,
              dept: 'gynecology',
            },
            {
              title: 'Dental & Oral Surgery',
              desc: 'Painless laser root canal, titanium dental implants, smile makeovers and maxillofacial care.',
              icon: Sparkles,
              dept: 'dental',
            },
            {
              title: 'Emergency & Trauma Care',
              desc: '24x7 trauma bay, acute stroke protocol, toxicology management & dedicated ambulance fleet.',
              icon: Ambulance,
              dept: 'emergency',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs hover:shadow-lg transition-all group hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-base text-brand-text mt-4">{item.title}</h3>
              <p className="text-xs text-brand-text-secondary mt-2 leading-relaxed">{item.desc}</p>
              <Link
                href="/departments"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950"
              >
                Learn More <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SENIOR CONSULTANTS SHOWCASE (REFERENCE IMAGE AESTHETICS) */}
      <section className="bg-white border-y border-slate-200 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Distinguished Medical Faculty
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Specialist Clinicians &bull; Distinct Department Heros
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Each specialty anchored by distinguished consultants with tailored care protocols and dedicated clinical suites.
              </p>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#105B3E] to-[#167D55] text-white px-5 py-2.5 text-xs font-bold shadow-sm hover:shadow-md transition-all"
            >
              <span>Explore All Doctors with Department Heros</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'Dr. Suresh Mehta',
                dept: 'Cardiology & CCU',
                qualification: 'MBBS, MD, DM (Cardio), FACC',
                exp: '18+ Years',
                fee: 900,
                photo: '/images/doctor_cardio_cutout.png',
                tagColor: 'bg-rose-50 text-rose-800 border-rose-200',
                btnColor: 'bg-rose-600 hover:bg-rose-700 text-white',
                cardAccent: 'bg-gradient-to-br from-rose-500 to-rose-700',
                icon: HeartPulse,
                focus: 'PTCA Angioplasty & 2D Echo',
              },
              {
                name: 'Dr. Swathi Reddy',
                dept: 'Gynecology & Maternity',
                qualification: 'MBBS, MS (OBG), DNB',
                exp: '14+ Years',
                fee: 750,
                photo: '/images/doctor_female_cutout.png',
                tagColor: 'bg-pink-50 text-pink-800 border-pink-200',
                btnColor: 'bg-pink-600 hover:bg-pink-700 text-white',
                cardAccent: 'bg-gradient-to-br from-pink-500 to-rose-600',
                icon: Baby,
                focus: 'Painless Delivery & Laparoscopy',
              },
              {
                name: 'Dr. K. Sneha',
                dept: 'Dental & Smile Studio',
                qualification: 'BDS, MDS (Maxillofacial)',
                exp: '11+ Years',
                fee: 500,
                photo: '/images/doctor_dental_cutout.png',
                tagColor: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
                btnColor: 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white',
                cardAccent: 'bg-gradient-to-br from-fuchsia-600 to-pink-600',
                icon: Sparkles,
                focus: 'Root Canal & Ceramic Crowns',
              },
              {
                name: 'Dr. Priya Joshi',
                dept: 'General Medicine & Diab.',
                qualification: 'MBBS, MD (General Medicine)',
                exp: '16+ Years',
                fee: 650,
                photo: '/images/doctor_surgeon_cutout.png',
                tagColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                btnColor: 'bg-emerald-700 hover:bg-emerald-800 text-white',
                cardAccent: 'bg-gradient-to-br from-emerald-600 to-teal-800',
                icon: Stethoscope,
                focus: 'Diabetes & Acute Fever Triage',
              },
            ].map((doc, idx) => {
              const DocIcon = doc.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group space-y-4"
                >
                  <div className="space-y-3">
                    {/* Image with curved container matching Reference */}
                    <div className={`relative rounded-2xl p-3 pt-6 overflow-hidden aspect-[4/3] ${doc.cardAccent} shadow-md`}>
                      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/20 blur-md pointer-events-none" />
                      <div className="relative z-10 flex items-center justify-center h-full">
                        <img
                          src={doc.photo}
                          alt={doc.name}
                          className="h-full w-auto max-h-[170px] object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute top-2.5 right-2.5 z-20 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-800 shadow-xs flex items-center gap-1">
                        <DocIcon className="h-3 w-3 text-emerald-600" />
                        <span>{doc.dept.split(' &')[0]}</span>
                      </div>
                    </div>

                    <div>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${doc.tagColor}`}>
                        {doc.focus}
                      </span>
                      <h3 className="font-extrabold text-base text-slate-900 mt-1.5 group-hover:text-emerald-800 transition-colors">
                        {doc.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {doc.qualification} &bull; <strong>{doc.exp}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold uppercase text-slate-400 block">Consultation</span>
                      <span className="font-mono text-xs font-black text-slate-900">₹{doc.fee}</span>
                    </div>

                    <Link
                      href={`/doctors#${doc.name.toLowerCase().includes('suresh') ? 'dept-cardio' : doc.name.toLowerCase().includes('swathi') ? 'dept-gynae' : doc.name.toLowerCase().includes('sneha') ? 'dept-dental' : 'dept-medicine'}`}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs ${doc.btnColor}`}
                    >
                      <span>View Hero &bull; Book</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOSPITAL LOCATION & 24X7 AMBULANCE CALLOUT (Gannavaram) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#105B3E] via-[#167D55] to-[#0A3D29] text-white p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-emerald-100 border border-white/20">
                <MapPin className="h-3.5 w-3.5 text-emerald-300" />
                Gannavaram • Near Vijayawada Airport
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Need Immediate Emergency Help or Ambulance?
              </h2>
              <p className="text-sm text-emerald-100 max-w-2xl leading-relaxed">
                Our emergency trauma resuscitation team is active 24 hours a day, 365 days a year. Call our direct Gannavaram hospital helpline anytime.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`tel:${BRAND.phone}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-black text-emerald-950 hover:bg-emerald-50 transition-all shadow-md font-mono"
                >
                  <Phone className="h-5 w-5 text-red-600 animate-pulse" />
                  Call: {BRAND.phone}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-800/80 hover:bg-emerald-800 border border-emerald-400/40 px-6 py-3.5 text-sm font-bold text-white transition-all"
                >
                  <Navigation className="h-4 w-4 text-emerald-200" />
                  Get Driving Directions
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/10 rounded-2xl p-6 border border-white/15 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white text-emerald-800 flex items-center justify-center shrink-0">
                  <BadgeCheck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">NABH Standards</h4>
                  <p className="text-[11px] text-emerald-200">Quality and Safety Verified</p>
                </div>
              </div>
              <ul className="text-xs text-emerald-100 space-y-2 pt-2 border-t border-white/15">
                <li>✓ 24x7 In-House Pathology Lab</li>
                <li>✓ Digital Radiodiagnosis & Ultrasound</li>
                <li>✓ Cashless Mediclaim Desk for 35+ TPAs</li>
                <li>✓ Ample Parking & Wheelchair Accessibility</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
