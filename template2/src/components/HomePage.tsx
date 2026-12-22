import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  Clock,
  FileCheck2,
  HeartPulse,
  MapPin,
  PhoneCall,
  QrCode,
  ShieldCheck,
  TrendingDown,
  UserCheck,
} from 'lucide-react';
import {
  LicenceInfo,
  MedicineRecord,
  PharmacistMember,
  PharmacyInfo,
} from '../types/pharmacy';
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
  const inStockCount = medicines.filter((m) => m.stockStatus === 'In Stock').length;
  const coldChainCount = medicines.filter((m) => m.coldChain).length;
  const spotlightMeds = medicines.slice(0, 4);

  const trustPillars = [
    {
      icon: ShieldCheck,
      title: 'Licensed Pharmacy',
      desc: `Form 20 (${licence.drugLicenceForm20}) & Form 21 verified`,
    },
    {
      icon: UserCheck,
      title: 'Registered Pharmacist',
      desc: `UPPC Reg: ${leadPharmacist?.registrationNumber ?? licence.registeredPharmacistRegNo}`,
    },
    {
      icon: BadgeCheck,
      title: 'Genuine Medicines',
      desc: 'Batch & expiry tracked directly from authorized C&F stockists',
    },
    {
      icon: TrendingDown,
      title: 'PTR / PTC / MRP Clarity',
      desc: 'Open procurement & patient pricing disclosure per UPFSDA',
    },
    {
      icon: QrCode,
      title: 'Weekly Audit & Counter QR',
      desc: `Stock reconciled weekly (Last: ${pharmacy.lastWeeklyUpdateDate})`,
    },
  ];

  return (
    <div>
      {/* 1. ASYMMETRIC CLINICAL HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F1F6F4] to-[#FAFBF9] pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-600/25 shadow-sm text-xs font-semibold text-emerald-900">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>UPFSDA Circular {licence.circularReference} Compliant</span>
                <span className="text-emerald-600">•</span>
                <span className="text-slate-600">{pharmacy.city}, UP</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#0F2922] leading-[1.07] tracking-tight">
                Your Trusted Partner in{' '}
                <span className="text-emerald-700">Transparent Healthcare.</span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                {pharmacy.shortDescription} Inspect weekly-verified stock, batch validity,
                pharmacist credentials, and full PTR, PTC, and MRP pricing before visiting our
                counter.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateView('medicines')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-sm font-semibold shadow-md transition-all cursor-pointer group"
                >
                  <span>Explore Medicines &amp; PTR/PTC</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateView('documents')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-emerald-50 text-[#0F2922] border border-emerald-950/15 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <QrCode className="w-4 h-4 text-emerald-700" />
                  <span>Licences &amp; Counter QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateView('contact')}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full text-emerald-800 hover:bg-emerald-100/70 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Contact Pharmacy</span>
                </button>
              </div>

              {/* Store Hours & Location Card */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white border border-emerald-950/10 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-bold text-[#0F2922]">Opening Hours</div>
                    <div className="text-slate-600 mt-0.5">{pharmacy.weekdayHours}</div>
                    <div className="text-emerald-700 font-medium mt-0.5">
                      {pharmacy.emergencyHoursNote}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-emerald-950/10 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-bold text-[#0F2922]">Licensed Premises</div>
                    <div className="text-slate-600 mt-0.5">
                      {pharmacy.addressLine2}, {pharmacy.city} – {pharmacy.pincode}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Visual + Live Transparency Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden border border-emerald-950/15 shadow-[0_24px_60px_-15px_rgba(15,41,34,0.16)] bg-white">
                <div className="aspect-[4/3] sm:aspect-[16/11] relative overflow-hidden">
                  <img
                    src={pharmacy.heroImageUrl}
                    alt={`${pharmacy.name} clinical dispensing counter`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091B16]/80 via-[#091B16]/15 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur text-[#0F2922] text-xs font-semibold shadow">
                      <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-700" />
                      Weekly Stock Updated: {pharmacy.lastWeeklyUpdateDate}
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-[#091B16]/85 backdrop-blur text-emerald-200 text-xs font-mono-tabular font-semibold">
                      2°C–8°C Cold-Chain Active
                    </span>
                  </div>

                  {/* Bottom Live Inventory Summary Strip */}
                  <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-2xl bg-white/95 backdrop-blur border border-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Verified SKUs
                      </div>
                      <div className="text-lg sm:text-xl font-extrabold font-mono-tabular text-[#0F2922]">
                        {medicines.length}
                      </div>
                      <div className="text-[10px] text-emerald-700 font-semibold">
                        {inStockCount} In Stock Now
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/95 backdrop-blur border border-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Cold-Chain
                      </div>
                      <div className="text-lg sm:text-xl font-extrabold font-mono-tabular text-[#0F2922]">
                        {coldChainCount}
                      </div>
                      <div className="text-[10px] text-sky-700 font-semibold">
                        Insulins &amp; Biologics
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/95 backdrop-blur border border-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Licences
                      </div>
                      <div className="text-lg sm:text-xl font-extrabold font-mono-tabular text-[#0F2922]">
                        {licence.documents.length}
                      </div>
                      <div className="text-[10px] text-emerald-700 font-semibold">
                        Publicly Viewable
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FIVE-PILLAR TRUST BAR */}
      <section className="bg-white py-8 border-b border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-4 rounded-2xl bg-[#FAFBF9] border border-emerald-950/10 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#0F2922]">
                      {pillar.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 leading-snug">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. UPFSDA PTR / PTC / MRP TRANSPARENCY SPOTLIGHT */}
      <section className="py-16 bg-[#FAFBF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
                <FileCheck2 className="w-3.5 h-3.5" />
                UPFSDA Hospital &amp; Retail Transparency Standard
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2922]">
                Live PTR, PTC &amp; MRP Pricing Disclosure
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                In accordance with UPFSDA Circular {licence.circularReference}, patients can
                inspect our procurement cost (<strong>PTR</strong>), patient selling price (
                <strong>PTC</strong>), and printed <strong>MRP</strong> alongside batch numbers
                before counter billing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('medicines')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              <span>Inspect Full {medicines.length}-Medicine Ledger</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3-Term Explainer */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="p-5 rounded-2xl bg-white border border-emerald-950/10">
              <div className="text-xs font-bold font-mono-tabular text-emerald-700 uppercase">
                PTR — Price to Retail
              </div>
              <div className="font-display font-bold text-lg text-[#0F2922] mt-1">
                Procurement Cost
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Price at which our pharmacy procures the medicine batch from an authorized
                distributor or manufacturer.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border-2 border-emerald-600/40">
              <div className="text-xs font-bold font-mono-tabular text-emerald-700 uppercase">
                PTC — Price to Consumer
              </div>
              <div className="font-display font-bold text-lg text-[#0F2922] mt-1">
                Actual Patient Billing Price
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                The transparent price billed to the patient at our counter—frequently lower than
                printed MRP for high-value critical care &amp; chronic therapy.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-emerald-950/10">
              <div className="text-xs font-bold font-mono-tabular text-slate-600 uppercase">
                MRP — Maximum Retail Price
              </div>
              <div className="font-display font-bold text-lg text-[#0F2922] mt-1">
                Printed Packaging Ceiling
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Statutory maximum retail price printed on the strip/vial under NPPA &amp; DPCO
                2013 regulations.
              </p>
            </div>
          </div>

          {/* 4 Live Medicine Spotlight Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {spotlightMeds.map((med) => {
              const saving = Math.max(0, med.mrp - med.ptc);
              return (
                <button
                  key={med.id}
                  type="button"
                  onClick={() => onSelectMedicine(med)}
                  className="text-left p-5 rounded-2xl bg-white border border-emerald-950/10 hover:border-emerald-600/50 hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#F1F6F4] text-[#0F2922] text-[10px] font-bold">
                        {med.schedule}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          med.stockStatus === 'In Stock'
                            ? 'bg-emerald-100 text-emerald-800'
                            : med.stockStatus === 'Low Stock'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {med.stockStatus}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0F2922] group-hover:text-emerald-700 transition-colors">
                      {med.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{med.genericName}</p>
                    <div className="text-[11px] font-mono-tabular text-slate-500 mt-2">
                      Batch {med.batchNumber} • Exp {med.expiryDate}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold">PTR</div>
                      <div className="text-xs font-bold font-mono-tabular text-slate-700">
                        ₹{med.ptr.toFixed(0)}
                      </div>
                    </div>
                    <div className="rounded-lg bg-emerald-50 py-0.5">
                      <div className="text-[10px] text-emerald-700 font-bold">PTC</div>
                      <div className="text-xs font-extrabold font-mono-tabular text-emerald-700">
                        ₹{med.ptc.toFixed(0)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold">MRP</div>
                      <div className="text-xs font-bold font-mono-tabular text-slate-500 line-through">
                        ₹{med.mrp.toFixed(0)}
                      </div>
                    </div>
                  </div>
                  {saving > 0 && (
                    <div className="mt-2 text-[11px] text-center font-semibold text-emerald-700">
                      Patient saves ₹{saving.toFixed(0)} below MRP
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. REGISTERED PHARMACIST & COUNTER QR PREVIEW */}
      {leadPharmacist && (
        <section className="py-16 bg-white border-t border-emerald-950/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 rounded-3xl bg-[#0F2922] text-white p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center">
                <img
                  src={leadPharmacist.photoUrl}
                  alt={leadPharmacist.fullName}
                  className="w-36 h-44 sm:w-44 sm:h-52 object-cover rounded-2xl border-2 border-emerald-400/40 shrink-0"
                />
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-semibold">
                    <UserCheck className="w-3.5 h-3.5" />
                    Appointed Registered Pharmacist
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">
                    {leadPharmacist.fullName}
                  </h2>
                  <div className="text-xs sm:text-sm text-emerald-200 font-medium">
                    {leadPharmacist.qualifications} • {leadPharmacist.experienceYears}+ Yrs Exp
                  </div>
                  <div className="inline-block px-3 py-1.5 rounded-xl bg-white/10 font-mono-tabular text-xs text-emerald-100">
                    Reg No: {leadPharmacist.registrationNumber} ({leadPharmacist.stateCouncil})
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                    {leadPharmacist.bio}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateView('pharmacist')}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 hover:text-white cursor-pointer pt-1"
                  >
                    View Full Pharmacist Team &amp; Shifts <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Regulatory & QR Summary Card */}
              <div className="lg:col-span-5 rounded-3xl bg-[#F1F6F4] border border-emerald-950/10 p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                    <HeartPulse className="w-4 h-4" />
                    Public Verification Vault
                  </span>
                  <span className="text-xs font-mono-tabular px-2.5 py-1 rounded-full bg-white border border-emerald-950/10 text-[#0F2922]">
                    {licence.validUpto}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#0F2922]">
                  Drug Licences &amp; Scannable Counter QR
                </h3>

                <div className="space-y-2 text-xs bg-white p-4 rounded-2xl border border-emerald-950/10">
                  <div className="flex justify-between gap-2 py-1 border-b border-slate-100">
                    <span className="text-slate-500">Form 20 (Retail):</span>
                    <span className="font-mono-tabular font-bold text-[#0F2922]">
                      {licence.drugLicenceForm20}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 py-1 border-b border-slate-100">
                    <span className="text-slate-500">Form 21 (Biologicals):</span>
                    <span className="font-mono-tabular font-bold text-[#0F2922]">
                      {licence.drugLicenceForm21}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 py-1">
                    <span className="text-slate-500">Licence Holder:</span>
                    <span className="font-semibold text-[#0F2922] text-right">
                      {licence.licenceHolderName}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigateView('documents')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <QrCode className="w-4 h-4" />
                    Open Licences &amp; Counter QR
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateView('about')}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white border border-emerald-950/15 hover:bg-emerald-50 text-[#0F2922] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    About Facility
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. PATIENT & REGULATORY FAQ */}
      <ReviewsAndFaq />
    </div>
  );
};
