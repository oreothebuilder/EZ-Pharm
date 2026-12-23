import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Clock,
  FileCheck2,
  HeartPulse,
  MapPin,
  PackageSearch,
  PhoneCall,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PharmacistMember, PharmacyInfo } from '../types/pharmacy';
import { ActiveView } from './Navbar';
import { ReviewsAndFaq } from './ReviewsAndFaq';

interface HomePageProps {
  pharmacy: PharmacyInfo;
  leadPharmacist?: PharmacistMember;
  medicineCount: number;
  documentCount: number;
  onNavigateView: (view: ActiveView) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  pharmacy,
  leadPharmacist,
  medicineCount,
  documentCount,
  onNavigateView,
}) => {
  const trustIndicators = [
    {
      icon: ShieldCheck,
      title: 'Licensed Pharmacy',
      desc: 'Form 20 & 21 licensed retail pharmacy serving Bengaluru',
    },
    {
      icon: UserCheck,
      title: 'Registered Pharmacist',
      desc: 'Qualified KSPC-registered pharmacist always on duty',
    },
    {
      icon: BadgeCheck,
      title: 'Genuine Medicines',
      desc: '100% authentic stock from authorized C&F stockists',
    },
    {
      icon: PhoneCall,
      title: 'Customer Assistance',
      desc: 'Dedicated counter guidance, call & WhatsApp support',
    },
    {
      icon: HeartPulse,
      title: 'Reliable Healthcare Services',
      desc: '2°C–8°C cold-chain care & chronic refill support',
    },
  ];

  return (
    <div>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="bg-white pt-6 pb-12 sm:pt-10 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col items-center"
          >
            <div className="w-full max-w-4xl rounded-[28px] overflow-hidden border border-slate-200/80 shadow-[0_24px_60px_-15px_rgba(10,37,64,0.12)] bg-[#F5F9FC] relative aspect-[16/9] sm:aspect-[21/10]">
              <img
                src={pharmacy.heroImageUrl}
                alt={`${pharmacy.name} modern dispensing counter and medicine shelves`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/45 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur text-[#0A2540] text-xs font-semibold shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Open Today • {pharmacy.weekdayHours.replace('Mon – Sat: ', '')}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A2540]/90 backdrop-blur text-white text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  {pharmacy.city} — {pharmacy.pincode}
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <span className="px-3.5 py-1.5 rounded-full bg-[#F5F9FC] border border-slate-200 text-xs font-semibold text-[#0A2540]">
                Licensed Pharmacy • Form 20 &amp; 21
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#F5F9FC] border border-slate-200 text-xs font-semibold text-[#0D9488]">
                Established {pharmacy.establishedYear}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#F5F9FC] border border-slate-200 text-xs font-semibold text-[#0A2540]">
                2°C–8°C Cold-Chain Certified
              </span>
            </div>
          </motion.div>

          {/* Headline + Dual CTAs */}
          <div className="mt-8 sm:mt-10 grid lg:grid-cols-12 gap-6 lg:gap-10 items-end border-b border-slate-200 pb-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0A2540] leading-[1.06] tracking-tight">
                Your Trusted Partner in{' '}
                <span className="text-[#0D9488]">Better Healthcare.</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="lg:col-span-5 space-y-5"
            >
              <p className="text-slate-600 text-base leading-relaxed">
                Providing 100% genuine medicines, temperature-controlled biologics, and reliable
                healthcare essentials backed by a registered pharmacist in {pharmacy.city}.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateView('medicines')}
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-sm font-semibold transition-all shadow-md hover:shadow-lg cursor-pointer group"
                >
                  <span>Explore Medicines</span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#0A2540] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateView('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 bg-white hover:bg-[#F5F9FC] hover:border-[#0D9488] text-[#0A2540] text-sm font-semibold transition-all cursor-pointer"
                >
                  Contact Pharmacy
                </button>
              </div>
            </motion.div>
          </div>

          {/* Opening Hours & Location Strip */}
          <div className="mt-6 grid sm:grid-cols-3 gap-4 bg-[#F5F9FC] rounded-2xl p-4 sm:p-5 border border-slate-200/80">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#0D9488]" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0A2540]">
                  Opening Hours
                </div>
                <div className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {pharmacy.weekdayHours}
                </div>
                <div className="text-xs text-slate-500">{pharmacy.sundayHours}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#0D9488]" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0A2540]">
                  Store Location
                </div>
                <div className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {pharmacy.addressLine1}, {pharmacy.addressLine2}
                </div>
                <div className="text-xs text-slate-500">
                  {pharmacy.city}, {pharmacy.state} – {pharmacy.pincode}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <PhoneCall className="w-4 h-4 text-[#0D9488]" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0A2540]">
                  Counter Desk
                </div>
                <a
                  href={pharmacy.phoneHref}
                  className="text-xs sm:text-sm font-semibold text-[#0D9488] hover:underline mt-0.5 block"
                >
                  {pharmacy.phone}
                </a>
                <div className="text-xs text-slate-500">{pharmacy.emergencyHoursNote}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section className="py-10 bg-[#F5F9FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {trustIndicators.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_2px_10px_rgba(10,37,64,0.03)] hover:border-[#0D9488]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EBF5FB] text-[#0D9488] flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display font-bold text-sm text-[#0A2540]">{item.title}</h2>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DEDICATED PAGES DIRECTORY HUB (Pitch-ready Multi-Page Entry) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D9488] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                Pharmacy Resources
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2540]">
                Everything you need, right at your fingertips
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('about')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0D9488] hover:text-[#0A2540] cursor-pointer shrink-0"
            >
              Read About Our Store &amp; Photo Gallery <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Separate Medicine Inventory Page */}
            <div className="rounded-3xl border border-slate-200 bg-[#F5F9FC] p-7 flex flex-col justify-between hover:border-[#0D9488]/50 hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#0A2540] text-white flex items-center justify-center mb-5">
                  <PackageSearch className="w-6 h-6 text-[#2DD4BF]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  {medicineCount} Formulations Listed
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0A2540] mt-1">
                  Medicine Stock &amp; Inventory
                </h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Search real-time stock status by medicine name, brand, or generic molecule. View
                  MRP, reference PTR/PTC, and counter prescription requirements.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateView('medicines')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0A2540] hover:text-[#0D9488] cursor-pointer"
              >
                Open Inventory Directory <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Card 2: Registered Pharmacist Page */}
            <div className="rounded-3xl border border-slate-200 bg-[#F5F9FC] p-7 flex flex-col justify-between hover:border-[#0D9488]/50 hover:shadow-md transition-all">
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  {leadPharmacist ? (
                    <img
                      src={leadPharmacist.photoUrl}
                      alt={leadPharmacist.name}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-300"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center">
                      <UserCheck className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                      State Council Registered
                    </div>
                    <div className="font-mono-code text-xs font-bold text-[#0A2540]">
                      {leadPharmacist?.registrationNumber}
                    </div>
                  </div>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0A2540]">
                  Our Registered Pharmacists
                </h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Meet our caring, qualified pharmacists who double-check prescriptions, answer
                  dosage questions, and guide your family with patience.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateView('pharmacist')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0A2540] hover:text-[#0D9488] cursor-pointer"
              >
                Meet Our Pharmacists <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Card 3: Separate Documents & Licences Page */}
            <div className="rounded-3xl border border-slate-200 bg-[#F5F9FC] p-7 flex flex-col justify-between hover:border-[#0D9488]/50 hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center mb-5">
                  <FileCheck2 className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  {documentCount} Pharmacy Credentials
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0A2540] mt-1">
                  Licence &amp; Pharmacist Details
                </h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  View our Form 20 &amp; Form 21 drug licences, pharmacist registration
                  certificates, FSSAI &amp; GST details anytime for your peace of mind.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateView('documents')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0A2540] hover:text-[#0D9488] cursor-pointer"
              >
                View Licences &amp; Certificates <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL ABOUT PREVIEW + TRUST CREDENTIALS BENTO */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 rounded-t-[40px] sm:rounded-t-[56px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center pb-14 border-b border-white/15">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
                <Award className="w-4 h-4" />
                Trusted Credentials
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                {pharmacy.aboutIntro}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {pharmacy.missionStatement}
              </p>
              <button
                type="button"
                onClick={() => onNavigateView('about')}
                className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white text-[#0A2540] hover:bg-[#2DD4BF] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Explore Store Gallery &amp; Services</span>
                <span className="w-7 h-7 rounded-full bg-[#0A2540] text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="bg-white text-[#0A2540] rounded-3xl p-6">
                <div className="font-display text-4xl font-extrabold">
                  {pharmacy.stats.yearsExperience}
                </div>
                <div className="text-sm font-bold mt-1">Years Serving {pharmacy.city}</div>
                <p className="text-xs text-slate-500 mt-1">
                  Established {pharmacy.establishedYear}
                </p>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-3xl p-6">
                <div className="font-display text-4xl font-extrabold text-[#2DD4BF]">
                  {pharmacy.stats.formulationsCount}
                </div>
                <div className="text-sm font-bold mt-1">Formulations Stocked</div>
                <p className="text-xs text-slate-300 mt-1">Rx, OTC, cold-chain &amp; devices</p>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-3xl p-6">
                <div className="font-display text-4xl font-extrabold">
                  {pharmacy.stats.patientsServed}
                </div>
                <div className="text-sm font-bold mt-1">Families Assisted</div>
                <p className="text-xs text-slate-300 mt-1">Personal dosage counselling</p>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-3xl p-6">
                <div className="font-display text-4xl font-extrabold text-[#2DD4BF]">
                  {pharmacy.stats.authenticityRate}
                </div>
                <div className="text-sm font-bold mt-1">Authorized Stockists</div>
                <p className="text-xs text-slate-300 mt-1">Batch-verified GST procurement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PATIENT REVIEWS & INTERACTIVE FAQ */}
      <ReviewsAndFaq pharmacy={pharmacy} onContactClick={() => onNavigateView('contact')} />
    </div>
  );
};
