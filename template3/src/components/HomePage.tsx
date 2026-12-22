import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  Clock,
  FileCheck2,
  MapPin,
  PhoneCall,
  QrCode,
  RotateCw,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  UserCheck,
} from 'lucide-react';
import {
  LicenceInfo,
  MedicineRecord,
  PharmacistMember,
  PharmacyInfo,
} from '../types/pharmacy';
import { FlipCard3D, FloatingPharmacyOrb3D, TiltCard3D } from './Motion3D';
import { ActiveView } from './Navbar';
import { ReviewsAndFaq } from './ReviewsAndFaq';

interface HomePageProps {
  pharmacy: PharmacyInfo;
  licence: LicenceInfo;
  leadPharmacist?: PharmacistMember;
  medicines: MedicineRecord[];
  onNavigateView: (view: ActiveView) => void;
  onSelectMedicine: (medicine: MedicineRecord) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  pharmacy,
  licence,
  leadPharmacist,
  medicines,
  onNavigateView,
  onSelectMedicine,
}) => {
  const [cardFlipped, setCardFlipped] = useState(false);

  const inStockCount = medicines.filter((m) => m.stockStatus === 'In Stock').length;
  const coldChainCount = medicines.filter((m) => m.coldChain).length;
  const spotlightMeds = medicines.slice(0, 4);

  const trustPillars = [
    {
      icon: ShieldCheck,
      title: 'Licensed Pharmacy',
      desc: `Form 20 (${licence.drugLicenceForm20}) & Form 21 active`,
    },
    {
      icon: UserCheck,
      title: 'Registered Pharmacist',
      desc: `UPPC Reg: ${leadPharmacist?.registrationNumber ?? licence.registeredPharmacistRegNo}`,
    },
    {
      icon: BadgeCheck,
      title: 'Genuine Medicines',
      desc: 'Batch-verified stock from authorized C&F stockists',
    },
    {
      icon: TrendingDown,
      title: 'PTR / PTC / MRP Clarity',
      desc: 'Open procurement & patient pricing disclosure',
    },
    {
      icon: QrCode,
      title: 'Weekly Audit & 3D QR',
      desc: `Audited weekly (${pharmacy.lastWeeklyUpdateDate})`,
    },
  ];

  return (
    <div>
      {/* 1. 3D IMMERSIVE MIDNIGHT HERO */}
      <section className="relative overflow-hidden bg-[#0B1120] text-white pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Ambient radial lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-indigo-600/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-0 w-[480px] h-[480px] rounded-full bg-cyan-500/20 blur-[120px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold text-cyan-200">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                  <span>UPFSDA {licence.circularReference} • {pharmacy.city}</span>
                </div>
                <FloatingPharmacyOrb3D className="hidden sm:block !w-14 !h-14" />
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight">
                Your Trusted Partner in{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                  Better Healthcare.
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                {pharmacy.shortDescription} Explore live batch availability, registered pharmacist
                oversight, and full PTR, PTC, and MRP price transparency.
              </p>

              {/* Magnetic Spring CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onNavigateView('medicines')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 cursor-pointer group"
                >
                  <span>Explore Medicines</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onNavigateView('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold backdrop-blur-md transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-cyan-300" />
                  <span>Contact Pharmacy</span>
                </motion.button>
              </div>

              {/* Store Hours & Location */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3">
                  <Clock className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-semibold text-white">Opening Hours</div>
                    <div className="text-slate-300 mt-0.5">{pharmacy.weekdayHours}</div>
                    <div className="text-cyan-300 font-medium mt-0.5">{pharmacy.sundayHours}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-semibold text-white">Licensed Premises</div>
                    <div className="text-slate-300 mt-0.5">
                      {pharmacy.addressLine2}, {pharmacy.city} – {pharmacy.pincode}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right 3D Tilting Showcase Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <TiltCard3D intensity={9} className="rounded-3xl">
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-[0_30px_80px_-20px_rgba(14,165,233,0.35)]">
                  <div className="aspect-[4/3] sm:aspect-[16/11] relative overflow-hidden">
                    <img
                      src={pharmacy.heroImageUrl}
                      alt={`${pharmacy.name} modern clinical pharmacy`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/25 to-transparent" />

                    {/* Top Floating Status */}
                    <div
                      className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2"
                      style={{ transform: 'translateZ(24px)' }}
                    >
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1120]/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-emerald-300">
                        <CalendarCheck2 className="w-3.5 h-3.5" />
                        Stock Audited: {pharmacy.lastWeeklyUpdateDate}
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-indigo-600/85 backdrop-blur-md text-xs font-mono-tabular font-semibold text-white">
                        2°C–8°C Active
                      </span>
                    </div>

                    {/* Bottom Telemetry Glass Strip */}
                    <div
                      className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2.5"
                      style={{ transform: 'translateZ(30px)' }}
                    >
                      <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
                        <div className="text-[10px] uppercase tracking-wider text-cyan-200 font-semibold">
                          Directory SKUs
                        </div>
                        <div className="text-xl font-bold font-mono-tabular text-white">
                          {medicines.length}
                        </div>
                        <div className="text-[10px] text-emerald-300 font-semibold">
                          {inStockCount} In Stock
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
                        <div className="text-[10px] uppercase tracking-wider text-cyan-200 font-semibold">
                          Cold-Chain
                        </div>
                        <div className="text-xl font-bold font-mono-tabular text-white">
                          {coldChainCount}
                        </div>
                        <div className="text-[10px] text-cyan-300 font-semibold">
                          Insulin &amp; Biologics
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
                        <div className="text-[10px] uppercase tracking-wider text-cyan-200 font-semibold">
                          Authenticity
                        </div>
                        <div className="text-xl font-bold font-mono-tabular text-white">100%</div>
                        <div className="text-[10px] text-indigo-200 font-semibold">
                          C&amp;F Verified
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FIVE TRUST PILLARS WITH 3D MICRO-TILT */}
      <section className="py-10 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {trustPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                >
                  <TiltCard3D intensity={7} className="rounded-2xl h-full">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 h-full flex items-start gap-3 hover:border-indigo-300 transition-colors">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-display font-bold text-sm text-[#0B1120]">
                          {pillar.title}
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-snug">{pillar.desc}</p>
                      </div>
                    </div>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PTR / PTC / MRP 3D SPOTLIGHT CARDS */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
                <FileCheck2 className="w-3.5 h-3.5" />
                UPFSDA Price Transparency Showcase
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120]">
                Interactive PTR, PTC &amp; MRP Directory Preview
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Hover or tap any medicine card below to inspect batch validity, stock level, and
                transparent procurement-to-patient pricing.
              </p>
            </div>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => onNavigateView('medicines')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0B1120] hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              <span>Open Full {medicines.length}-Medicine Inventory</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {spotlightMeds.map((med, idx) => {
              const saving = Math.max(0, med.mrp - med.ptc);
              return (
                <motion.div
                  key={med.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <TiltCard3D intensity={10} className="rounded-3xl h-full">
                    <button
                      type="button"
                      onClick={() => onSelectMedicine(med)}
                      className="w-full h-full text-left p-5 rounded-3xl bg-white border border-slate-200 hover:border-indigo-400 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0B1120] text-[10px] font-bold">
                            {med.schedule}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                              med.stockStatus === 'In Stock'
                                ? 'bg-emerald-100 text-emerald-700'
                                : med.stockStatus === 'Low Stock'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {med.stockStatus}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base text-[#0B1120]">
                          {med.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {med.genericName}
                        </p>
                        <div className="text-[11px] font-mono-tabular text-slate-500 mt-2">
                          Batch {med.batchNumber} • Exp {med.expiryDate}
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-slate-100">
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div>
                            <div className="text-[10px] text-slate-400 font-semibold">PTR</div>
                            <div className="text-xs font-bold font-mono-tabular text-slate-700">
                              ₹{med.ptr.toFixed(0)}
                            </div>
                          </div>
                          <div className="rounded-xl bg-indigo-50 py-1">
                            <div className="text-[10px] text-indigo-700 font-bold">PTC</div>
                            <div className="text-xs font-extrabold font-mono-tabular text-indigo-700">
                              ₹{med.ptc.toFixed(0)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-slate-400 font-semibold">MRP</div>
                            <div className="text-xs font-bold font-mono-tabular text-slate-400 line-through">
                              ₹{med.mrp.toFixed(0)}
                            </div>
                          </div>
                        </div>
                        {saving > 0 && (
                          <div className="mt-2 text-[11px] text-center font-semibold text-emerald-600">
                            ₹{saving.toFixed(0)} below MRP
                          </div>
                        )}
                      </div>
                    </button>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. REGISTERED PHARMACIST + INTERACTIVE 3D FLIP LICENCE/QR CARD */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {leadPharmacist && (
              <div className="lg:col-span-7">
                <TiltCard3D intensity={6} className="rounded-3xl h-full">
                  <div className="h-full rounded-3xl bg-gradient-to-br from-[#0B1120] via-slate-900 to-indigo-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center border border-white/10 shadow-xl">
                    <div className="relative shrink-0" style={{ transform: 'translateZ(20px)' }}>
                      <img
                        src={leadPharmacist.photoUrl}
                        alt={leadPharmacist.fullName}
                        className="w-40 h-48 sm:w-44 sm:h-56 object-cover rounded-2xl border-2 border-cyan-400/40 shadow-lg"
                      />
                      <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-500 text-[#0B1120] text-[10px] font-bold font-mono-tabular whitespace-nowrap shadow">
                        {leadPharmacist.registrationNumber}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-cyan-200 text-xs font-semibold">
                        <UserCheck className="w-3.5 h-3.5" />
                        Appointed Registered Pharmacist
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold">
                        {leadPharmacist.fullName}
                      </h2>
                      <div className="text-xs sm:text-sm text-cyan-300 font-medium">
                        {leadPharmacist.qualifications} • {leadPharmacist.experienceYears}+ Years
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {leadPharmacist.bio}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigateView('pharmacist')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white cursor-pointer pt-1"
                      >
                        Meet Full Pharmacist Team <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            )}

            {/* 3D Flippable Licence <-> Counter QR Card */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              <FlipCard3D
                flipped={cardFlipped}
                className="h-[340px] sm:h-[360px]"
                front={
                  <div className="h-full rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-600 text-white p-6 sm:p-7 flex flex-col justify-between shadow-xl border border-white/20">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        UPFSDA Digital Licence
                      </span>
                      <button
                        type="button"
                        onClick={() => setCardFlipped(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0B1120] text-xs font-bold shadow cursor-pointer hover:bg-cyan-50"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                        Flip for QR
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs text-cyan-100 uppercase tracking-wider font-semibold">
                        {pharmacy.name}
                      </div>
                      <div className="font-mono-tabular text-lg font-bold">
                        Form 20: {licence.drugLicenceForm20}
                      </div>
                      <div className="font-mono-tabular text-lg font-bold">
                        Form 21: {licence.drugLicenceForm21}
                      </div>
                      <div className="text-xs text-indigo-100 pt-1">
                        Holder: {licence.licenceHolderName}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-3 border-t border-white/20">
                      <span>Valid Till: {licence.validUpto}</span>
                      <button
                        type="button"
                        onClick={() => onNavigateView('documents')}
                        className="underline font-semibold cursor-pointer"
                      >
                        Open Vault →
                      </button>
                    </div>
                  </div>
                }
                back={
                  <div className="h-full rounded-3xl bg-white text-[#0B1120] p-6 sm:p-7 flex flex-col justify-between shadow-xl border-2 border-indigo-600">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
                        <QrCode className="w-3.5 h-3.5" />
                        Counter Public QR
                      </span>
                      <button
                        type="button"
                        onClick={() => setCardFlipped(false)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1120] text-white text-xs font-bold cursor-pointer"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                        Flip Back
                      </button>
                    </div>

                    <div className="flex flex-col items-center justify-center my-auto">
                      <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
                        <QRCodeSVG
                          value={pharmacy.publicPortalUrl}
                          size={140}
                          fgColor="#0B1120"
                          bgColor="#FFFFFF"
                        />
                      </div>
                      <div className="text-[11px] font-mono-tabular text-slate-500 mt-2">
                        {pharmacy.publicPortalUrl}
                      </div>
                    </div>

                    <div className="text-center text-xs font-semibold text-indigo-700">
                      <button
                        type="button"
                        onClick={() => onNavigateView('documents')}
                        className="hover:underline cursor-pointer"
                      >
                        Print Full Counter Placard &amp; Download Docs →
                      </button>
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      <ReviewsAndFaq />
    </div>
  );
};
