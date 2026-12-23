import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  PhoneCall,
  QrCode,
  Search,
  ShieldCheck,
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
  const [heroLookup, setHeroLookup] = useState('');

  const quickResults = useMemo(() => {
    const q = heroLookup.trim().toLowerCase();
    if (!q) return medicines.slice(0, 4);
    return medicines
      .filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.brandName.toLowerCase().includes(q) ||
          m.genericName.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [heroLookup, medicines]);

  const storePromises: Array<{
    badge: string;
    title: string;
    detail: string;
    target: ActiveView;
  }> = [
    {
      badge: 'Verified',
      title: 'Genuine Licensed Store',
      detail: `Form 20 (${licence.drugLicenceForm20}) & Form 21`,
      target: 'documents',
    },
    {
      badge: 'On Duty',
      title: 'Personal Pharmacist Care',
      detail: `${leadPharmacist?.fullName ?? licence.registeredPharmacistName} • ${leadPharmacist?.registrationNumber ?? licence.registeredPharmacistRegNo}`,
      target: 'pharmacist',
    },
    {
      badge: 'Civil Lines',
      title: 'Convenient Counter Access',
      detail: `${pharmacy.addressLine1}, ${pharmacy.city} – ${pharmacy.pincode}`,
      target: 'contact',
    },
    {
      badge: 'Updated Weekly',
      title: 'Reliable Medicine Stock',
      detail: `${medicines.length} SKUs • Updated ${pharmacy.lastWeeklyUpdateDate}`,
      target: 'medicines',
    },
    {
      badge: 'Open to All',
      title: 'Honest Pricing & Counter QR',
      detail: 'Clear MRP, PTR & PTC prices plus quick counter QR',
      target: 'documents',
    },
  ];

  const trustIndicators = [
    { icon: ShieldCheck, title: 'Licensed Pharmacy', desc: 'Valid Form 20 & 21 Drug Licences' },
    { icon: UserCheck, title: 'Registered Pharmacist', desc: '28+ Yrs UPPC Lead on Duty' },
    { icon: BadgeCheck, title: 'Genuine Medicines', desc: '100% Authorized C&F Sourcing' },
    { icon: PhoneCall, title: 'Customer Assistance', desc: 'Call, WhatsApp & Counter Help' },
    { icon: FileCheck2, title: 'Clear Everyday Pricing', desc: 'Open PTR, PTC & MRP Records' },
  ];

  return (
    <div>
      {/* 1. EDITORIAL HERITAGE HERO WITH LIVE LOOKUP WIDGET */}
      <section className="bg-[#FAF8F4] pt-8 pb-14 sm:pt-12 sm:pb-18 border-b border-stone-300/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Editorial Masthead */}
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-lg bg-[#F1EDE4] border border-stone-300 text-xs font-semibold text-[#182426] max-w-full">
                <span className="text-amber-800 font-bold">
                  Since {pharmacy.establishedYear}
                </span>
                <span className="text-stone-400">•</span>
                <span>{pharmacy.city}, Uttar Pradesh</span>
                <span className="text-stone-400">•</span>
                <span className="text-[#0F766E] font-bold">
                  Family-Run Pharmacy
                </span>
              </div>

              <h1 className="font-serif-editorial text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#182426] leading-[1.08] break-words">
                Your Trusted Partner in{' '}
                <span className="text-[#0F766E] italic font-semibold">
                  Better Healthcare.
                </span>
              </h1>

              <p className="text-stone-600 text-sm sm:text-lg leading-relaxed max-w-xl">
                {pharmacy.shortDescription} Check live medicine availability, batch &amp; expiry,
                and clear PTR, PTC, and MRP pricing before visiting our Civil Lines counter.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateView('medicines')}
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg bg-[#182426] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Explore A–Z Medicines</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateView('contact')}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-lg bg-white border border-stone-300 hover:bg-[#F1EDE4] text-[#182426] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>Contact Pharmacy</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateView('documents')}
                  className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-lg text-amber-900 hover:bg-amber-50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <QrCode className="w-4 h-4 shrink-0" />
                  <span>Licences &amp; QR</span>
                </button>
              </div>

              {/* Photo Banner */}
              <div className="rounded-2xl overflow-hidden border border-stone-300 bg-white shadow-sm">
                <div className="aspect-[16/10] sm:aspect-[16/8] relative">
                  <img
                    src={pharmacy.heroImageUrl}
                    alt={`${pharmacy.name} storefront and counter`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#182426]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
                    <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded bg-white/95 text-[#182426] font-semibold max-w-full">
                      <Clock className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                      <span className="truncate">{pharmacy.weekdayHours}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded bg-[#182426]/90 text-amber-200 font-medium max-w-full">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Civil Lines, Prayagraj – {pharmacy.pincode}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Quick Medicine & PTR/PTC Lookup Card */}
            <div className="lg:col-span-5 min-w-0 rounded-2xl bg-white border border-stone-300 p-4 sm:p-6 shadow-md space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    Instant Counter Check
                  </div>
                  <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#182426]">
                    Live Stock &amp; PTR/PTC Lookup
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono-tabular px-2.5 py-1 rounded bg-teal-50 text-[#0F766E] font-bold shrink-0">
                  <CalendarCheck2 className="w-3.5 h-3.5" />
                  {pharmacy.lastWeeklyUpdateDate}
                </span>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={heroLookup}
                  onChange={(e) => setHeroLookup(e.target.value)}
                  placeholder="Type Atorva, Lantus, Telmisartan..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-sm focus:bg-white focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['Atorva', 'Lantus', 'Azithral', 'Crocin'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setHeroLookup(chip)}
                    className="px-2.5 py-1 rounded bg-[#F1EDE4] hover:bg-teal-50 text-[11px] font-semibold text-[#182426] cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
                {heroLookup && (
                  <button
                    type="button"
                    onClick={() => setHeroLookup('')}
                    className="px-2.5 py-1 rounded text-[11px] font-semibold text-amber-800 underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl overflow-hidden">
                {quickResults.length === 0 ? (
                  <div className="p-4 text-xs text-stone-500 text-center">
                    No quick matches. Try the full A–Z Ledger.
                  </div>
                ) : (
                  quickResults.map((med) => (
                    <button
                      key={med.id}
                      type="button"
                      onClick={() => onSelectMedicine(med)}
                      className="w-full p-3.5 text-left hover:bg-[#FAF8F4] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-[#182426] truncate">
                          {med.name}
                        </div>
                        <div className="text-[11px] text-stone-500 truncate">
                          {med.genericName} • Batch {med.batchNumber}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold font-mono-tabular text-[#0F766E]">
                          PTC ₹{med.ptc.toFixed(0)}
                        </div>
                        <div className="text-[10px] text-stone-500 font-mono-tabular">
                          PTR ₹{med.ptr.toFixed(0)} • {med.stockStatus}
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigateView('medicines')}
                className="w-full py-2.5 rounded-lg bg-[#F1EDE4] hover:bg-stone-200 text-[#182426] text-xs font-bold transition-colors cursor-pointer"
              >
                Open Full A–Z Medicine Ledger ({medicines.length} SKUs) →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIVE TRUST PILLARS */}
      <section className="py-8 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {trustIndicators.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.title}
                  className="p-4 rounded-xl bg-[#FAF8F4] border border-stone-200 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-200 text-[#0F766E] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-serif-editorial font-bold text-sm text-[#182426]">
                      {t.title}
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">{t.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PHARMACY VALUES & PROMISES */}
      <section className="py-16 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Why Families Trust Us
              </div>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#182426] mt-1">
                Our Promise to Every Prayagraj Family
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('documents')}
              className="self-start md:self-end w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#182426] text-white text-xs font-semibold cursor-pointer shrink-0"
            >
              View Licences &amp; Printable QR <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {storePromises.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigateView(item.target)}
                className="min-w-0 text-left p-5 rounded-xl bg-white border border-stone-300 hover:border-[#0F766E] transition-colors space-y-2 cursor-pointer"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {item.badge}
                </div>
                <div className="font-serif-editorial font-bold text-base text-[#182426] break-words">
                  {item.title}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed break-words">{item.detail}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REGISTERED PHARMACIST SPOTLIGHT */}
      {leadPharmacist && (
        <section className="py-16 bg-white border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#182426] text-[#FAF8F4] p-5 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 min-w-0 flex justify-center">
                <img
                  src={leadPharmacist.photoUrl}
                  alt={leadPharmacist.fullName}
                  className="w-full max-w-[224px] aspect-[4/5] object-cover rounded-xl border-2 border-amber-400/50"
                />
              </div>
              <div className="lg:col-span-8 min-w-0 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-amber-200 text-xs font-semibold">
                  <UserCheck className="w-3.5 h-3.5" />
                  Appointed Registered Pharmacist • {leadPharmacist.stateCouncil}
                </div>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold">
                  {leadPharmacist.fullName}
                </h2>
                <div className="flex flex-wrap gap-3 text-xs font-mono-tabular">
                  <span className="px-3 py-1 rounded bg-teal-900/80 border border-teal-600 text-teal-200">
                    Reg No: {leadPharmacist.registrationNumber}
                  </span>
                  <span className="px-3 py-1 rounded bg-white/10 text-stone-200">
                    {leadPharmacist.qualifications} • {leadPharmacist.experienceYears}+ Years Exp.
                  </span>
                </div>
                <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
                  {leadPharmacist.bio}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateView('pharmacist')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-teal-600 text-white text-xs font-semibold cursor-pointer"
                >
                  View Full Pharmacist Credentials &amp; Shifts <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <ReviewsAndFaq />
    </div>
  );
};
