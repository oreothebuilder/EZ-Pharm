import React, { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  Clock,
  FileCheck2,
  MapPin,
  PhoneCall,
  QrCode,
  ShieldCheck,
  Snowflake,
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
  const [explorerTab, setExplorerTab] = useState<
    'All' | 'ICU & Critical Injectables' | 'Cold-Chain Biologics' | 'Cardiac & Emergency'
  >('All');

  const inStockCount = medicines.filter((m) => m.stockStatus === 'In Stock').length;
  const lowStockCount = medicines.filter((m) => m.stockStatus === 'Low Stock').length;
  const coldChainCount = medicines.filter((m) => m.coldChain).length;

  const explorerMeds = useMemo(() => {
    if (explorerTab === 'All') return medicines.slice(0, 6);
    return medicines.filter((m) => m.category === explorerTab).slice(0, 6);
  }, [explorerTab, medicines]);

  const trustPillars = [
    { icon: ShieldCheck, title: 'Licensed Pharmacy', desc: `Form 20 (${licence.drugLicenceForm20}) & 21` },
    { icon: UserCheck, title: 'Registered Pharmacist', desc: '24×7 Day & Night UPPC Roster' },
    { icon: BadgeCheck, title: 'Genuine Medicines', desc: '100% Authorized C&F Sourcing' },
    { icon: Activity, title: '24×7 Critical Support', desc: 'Zero-Downtime ICU & Retail Desk' },
    { icon: Snowflake, title: '2°C–8°C Cold-Chain', desc: 'DG-Backed Biologics & Insulins' },
  ];

  return (
    <div>
      {/* 1. CLINICAL BENTO HERO */}
      <section className="py-8 sm:py-12 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Top Row: 7-col Hero + 5-col Visual */}
          <div className="grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 flex flex-col justify-between space-y-6 shadow-xs">
              <div className="space-y-5">
                <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Open 24×7 • Sector 62, Noida</span>
                  <span className="text-blue-400">•</span>
                  <span>UPFSDA {licence.circularReference}</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.06]">
                  Your Trusted Partner in{' '}
                  <span className="text-blue-600">24×7 Better Healthcare.</span>
                </h1>

                <p className="text-slate-600 text-base leading-relaxed max-w-xl">
                  {pharmacy.shortDescription} Check real-time formulary stock, batch numbers,
                  and open PTR, PTC, and MRP pricing before visiting our counter.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigateView('medicines')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm cursor-pointer"
                  >
                    <span>Explore Medicines &amp; PTR/PTC</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateView('contact')}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-200 text-[#0F172A] text-sm font-semibold cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-blue-600" />
                    <span>Contact 24×7 Desk</span>
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0F172A]">{pharmacy.weekdayHours}</div>
                    <div className="text-slate-500">{pharmacy.emergencyHoursNote}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0F172A]">{pharmacy.addressLine2}</div>
                    <div className="text-slate-500">
                      {pharmacy.city}, {pharmacy.state} – {pharmacy.pincode}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-slate-200 bg-[#0F172A] relative min-h-[320px] shadow-sm">
              <img
                src={pharmacy.heroImageUrl}
                alt={`${pharmacy.name} sterile vials and ICU storage`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/25 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex flex-wrap justify-between gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-white/95 text-[#0F172A] font-bold">
                  2°C–8°C Cold-Chain Verified
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-600 text-white font-mono-tabular font-semibold">
                  Audited: {pharmacy.lastWeeklyUpdateDate}
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                  NH-24 Medical Corridor • Noida
                </div>
                <div className="font-display text-xl font-bold">
                  ICU Injectables, Biologics &amp; Daily Retail
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bento Row: Pharmacist + Licence/QR + Stock Health */}
          <div className="grid md:grid-cols-3 gap-5">
            {/* Bento 1: Pharmacist */}
            {leadPharmacist && (
              <button
                type="button"
                onClick={() => onNavigateView('pharmacist')}
                className="text-left rounded-3xl bg-white border border-slate-200 hover:border-blue-400 p-5 flex items-center gap-4 transition-all cursor-pointer shadow-xs"
              >
                <img
                  src={leadPharmacist.photoUrl}
                  alt={leadPharmacist.fullName}
                  className="w-18 h-22 rounded-2xl object-cover shrink-0 border border-slate-200"
                />
                <div className="min-w-0 space-y-1">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    <UserCheck className="w-3 h-3" />
                    Registered Pharmacist
                  </span>
                  <div className="font-display font-bold text-base text-[#0F172A] truncate">
                    {leadPharmacist.fullName}
                  </div>
                  <div className="text-xs font-mono-tabular text-slate-600">
                    {leadPharmacist.registrationNumber}
                  </div>
                  <div className="text-[11px] text-emerald-700 font-semibold">
                    24×7 Pharmacist Roster →
                  </div>
                </div>
              </button>
            )}

            {/* Bento 2: Licence + Mini QR */}
            <button
              type="button"
              onClick={() => onNavigateView('documents')}
              className="text-left rounded-3xl bg-[#0F172A] text-white hover:bg-[#16223D] p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer shadow-xs"
            >
              <div className="space-y-1.5 min-w-0">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-300">
                  <FileCheck2 className="w-3 h-3" />
                  Drug Licences &amp; QR
                </span>
                <div className="font-mono-tabular text-xs font-bold truncate">
                  Form 20: {licence.drugLicenceForm20}
                </div>
                <div className="font-mono-tabular text-xs font-bold truncate">
                  Form 21: {licence.drugLicenceForm21}
                </div>
                <div className="text-[11px] text-blue-300 font-semibold pt-0.5">
                  Open Printable QR Placard →
                </div>
              </div>
              <div className="p-2 rounded-xl bg-white shrink-0">
                <QRCodeSVG
                  value={pharmacy.publicPortalUrl}
                  size={64}
                  fgColor="#0F172A"
                  bgColor="#FFFFFF"
                />
              </div>
            </button>

            {/* Bento 3: Live Formulary Health */}
            <button
              type="button"
              onClick={() => onNavigateView('medicines')}
              className="text-left rounded-3xl bg-white border border-slate-200 hover:border-blue-400 p-5 flex flex-col justify-between transition-all cursor-pointer shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  <CalendarCheck2 className="w-3.5 h-3.5" />
                  Weekly Formulary Status
                </span>
                <span className="text-[11px] font-mono-tabular text-slate-500">
                  {pharmacy.lastWeeklyUpdateDate}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 my-3 text-center">
                <div className="p-2 rounded-xl bg-emerald-50">
                  <div className="font-mono-tabular font-extrabold text-lg text-emerald-700">
                    {inStockCount}
                  </div>
                  <div className="text-[10px] font-semibold text-emerald-800">In Stock</div>
                </div>
                <div className="p-2 rounded-xl bg-amber-50">
                  <div className="font-mono-tabular font-extrabold text-lg text-amber-700">
                    {lowStockCount}
                  </div>
                  <div className="text-[10px] font-semibold text-amber-800">Low Stock</div>
                </div>
                <div className="p-2 rounded-xl bg-blue-50">
                  <div className="font-mono-tabular font-extrabold text-lg text-blue-700">
                    {coldChainCount}
                  </div>
                  <div className="text-[10px] font-semibold text-blue-800">2°C–8°C</div>
                </div>
              </div>
              <div className="text-[11px] font-semibold text-blue-600">
                Inspect Full {medicines.length}-SKU PTR/PTC Ledger →
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="py-8 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#0F172A]">
                      {pillar.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CRITICAL CARE & RETAIL PTR / PTC EXPLORER */}
      <section className="py-16 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
                <QrCode className="w-3.5 h-3.5" />
                UPFSDA Hospital &amp; Retail Pricing Transparency
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
                Live PTR, PTC &amp; MRP Formulary Explorer
              </h2>
              <p className="text-sm text-slate-600">
                Compare procurement cost (PTR), patient selling price (PTC), and MRP across
                high-value ICU injectables, biologics, and cardiac therapies.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('medicines')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F172A] hover:bg-blue-600 text-white text-xs font-semibold cursor-pointer shrink-0"
            >
              View All {medicines.length} Formulations <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                'All',
                'ICU & Critical Injectables',
                'Cold-Chain Biologics',
                'Cardiac & Emergency',
              ] as const
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setExplorerTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  explorerTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-blue-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {explorerMeds.map((med) => {
              const saving = Math.max(0, med.mrp - med.ptc);
              return (
                <button
                  key={med.id}
                  type="button"
                  onClick={() => onSelectMedicine(med)}
                  className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#F4F7FB] text-[10px] font-bold text-[#0F172A]">
                        {med.schedule}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          med.stockStatus === 'In Stock'
                            ? 'bg-emerald-100 text-emerald-700'
                            : med.stockStatus === 'Low Stock'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {med.stockStatus} ({med.availableUnits})
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0F172A]">{med.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{med.genericName}</p>
                    <div className="text-[11px] font-mono-tabular text-slate-500 mt-2">
                      Batch {med.batchNumber} • Exp {med.expiryDate}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-[10px] text-slate-400 font-semibold">PTR</div>
                        <div className="text-xs font-bold font-mono-tabular text-slate-700">
                          ₹{med.ptr.toFixed(0)}
                        </div>
                      </div>
                      <div className="rounded-lg bg-blue-50 py-0.5">
                        <div className="text-[10px] text-blue-700 font-bold">PTC</div>
                        <div className="text-xs font-extrabold font-mono-tabular text-blue-700">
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
                      <div className="mt-2 text-[11px] text-center font-semibold text-emerald-700">
                        Saves ₹{saving.toFixed(0)} below MRP
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <ReviewsAndFaq />
    </div>
  );
};
