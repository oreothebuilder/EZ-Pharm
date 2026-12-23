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
    <div className="bg-[#F4F7FB] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              24×7 Operations in {pharmacy.city}, {pharmacy.state} Since {pharmacy.establishedYear}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0F172A]">
              {pharmacy.name}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">{pharmacy.aboutIntro}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{pharmacy.aboutHistory}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                ['24×7 Years', pharmacy.stats.yearsExperience],
                ['Formulations', pharmacy.stats.formulationsCount],
                ['Patients Served', pharmacy.stats.patientsServed],
                ['Authenticity', pharmacy.stats.authenticityRate],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="p-4 rounded-2xl bg-white border border-slate-200 text-center"
                >
                  <div className="font-display text-2xl font-extrabold text-blue-600">{value}</div>
                  <div className="text-[11px] font-semibold text-slate-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-[#0F172A] text-white space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-300">
                Our Mission
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{pharmacy.missionStatement}</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
                <ShieldCheck className="w-4 h-4" />
                24×7 Clinical Commitment
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {pharmacy.commitmentStatement}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Critical Care &amp; Retail Capabilities
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Round-the-clock emergency dispensing, 2°C–8°C biologics cold-chain, and clear pricing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('medicines')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold cursor-pointer"
            >
              Inspect 24×7 Formulary <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {pharmacy.services.map((srv) => (
              <div
                key={srv.id}
                className="p-6 rounded-3xl bg-white border border-slate-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="text-xs font-mono-tabular font-bold text-blue-600">
                    {srv.number}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0F172A]">{srv.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{srv.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {srv.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-[#F4F7FB] text-[#0F172A] text-[10px] font-semibold"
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
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Facility &amp; Cold-Chain Infrastructure
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {pharmacy.gallery.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {item.tag}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#0F172A]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 grid md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <div className="font-display font-bold text-[#0F172A]">Store Address</div>
              <div className="text-slate-600">
                {pharmacy.addressLine1}, {pharmacy.addressLine2}, {pharmacy.city}, {pharmacy.state}{' '}
                – {pharmacy.pincode}
              </div>
              <div className="text-xs text-blue-600 font-medium">{pharmacy.landmark}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <div className="font-display font-bold text-[#0F172A]">24×7 Operating Hours</div>
              <div className="text-slate-600">{pharmacy.weekdayHours}</div>
              <div className="text-slate-600">{pharmacy.sundayHours}</div>
              <div className="text-xs text-emerald-700 font-medium">
                {pharmacy.emergencyHoursNote}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
