import React from 'react';
import { ArrowRight, Building2, CheckCircle2, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { PharmacyInfo } from '../types/pharmacy';
import { ActiveView } from './Navbar';

interface AboutPageProps {
  pharmacy: PharmacyInfo;
  onNavigateView: (view: ActiveView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ pharmacy, onNavigateView }) => {
  return (
    <div className="bg-[#FAF8F4] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-100 text-amber-900 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              Serving {pharmacy.city}, {pharmacy.state} Since {pharmacy.establishedYear}
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#182426]">
              {pharmacy.name}
            </h1>
            <p className="text-base text-stone-700 leading-relaxed">{pharmacy.aboutIntro}</p>
            <p className="text-sm text-stone-600 leading-relaxed">{pharmacy.aboutHistory}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                ['Legacy', pharmacy.stats.yearsExperience],
                ['Formulations', pharmacy.stats.formulationsCount],
                ['Patients Served', pharmacy.stats.patientsServed],
                ['Authenticity', pharmacy.stats.authenticityRate],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="p-4 rounded-xl bg-white border border-stone-300 text-center"
                >
                  <div className="font-serif-editorial text-2xl font-bold text-[#0F766E]">
                    {value}
                  </div>
                  <div className="text-[11px] font-semibold text-stone-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-[#182426] text-[#FAF8F4] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Our Mission
              </div>
              <p className="text-sm text-stone-300 leading-relaxed">{pharmacy.missionStatement}</p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-stone-300 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                <ShieldCheck className="w-4 h-4" />
                Quality &amp; Ethics
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                {pharmacy.commitmentStatement}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#182426]">
                Pharmacy Services
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                Reliable prescription review, cold-chain care, and senior family support.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('medicines')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#182426] text-white text-xs font-semibold cursor-pointer"
            >
              View A–Z Ledger <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {pharmacy.services.map((srv) => (
              <div
                key={srv.id}
                className="p-6 rounded-xl bg-white border border-stone-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="text-xs font-mono-tabular font-bold text-amber-800">
                    {srv.number}
                  </div>
                  <h3 className="font-serif-editorial font-bold text-lg text-[#182426]">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{srv.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {srv.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded bg-[#F1EDE4] text-[#182426] text-[10px] font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#182426]">
            Inside Our Civil Lines Store
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {pharmacy.gallery.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-stone-300 overflow-hidden shadow-sm"
              >
                <div className="aspect-[16/10] bg-stone-100 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {item.tag}
                  </span>
                  <h3 className="font-serif-editorial font-bold text-lg text-[#182426]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white border border-stone-300 p-6 sm:p-8 grid md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <div className="font-serif-editorial font-bold text-[#182426]">Store Address</div>
              <div className="text-stone-600">
                {pharmacy.addressLine1}, {pharmacy.addressLine2}, {pharmacy.city}, {pharmacy.state}{' '}
                – {pharmacy.pincode}
              </div>
              <div className="text-xs text-amber-800 font-medium">{pharmacy.landmark}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <div className="font-serif-editorial font-bold text-[#182426]">Operating Hours</div>
              <div className="text-stone-600">{pharmacy.weekdayHours}</div>
              <div className="text-stone-600">{pharmacy.sundayHours}</div>
              <div className="text-xs text-[#0F766E] font-medium">
                {pharmacy.emergencyHoursNote}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
