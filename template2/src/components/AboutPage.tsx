import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { PharmacyInfo } from '../types/pharmacy';
import { ActiveView } from './Navbar';

interface AboutPageProps {
  pharmacy: PharmacyInfo;
  onNavigateView: (view: ActiveView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ pharmacy, onNavigateView }) => {
  return (
    <div className="bg-[#FAFBF9] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Intro & Stats */}
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              Serving {pharmacy.city}, {pharmacy.state} Since {pharmacy.establishedYear}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0F2922] leading-tight">
              {pharmacy.name}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">{pharmacy.aboutIntro}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{pharmacy.aboutHistory}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                ['Experience', pharmacy.stats.yearsExperience],
                ['Formulations', pharmacy.stats.formulationsCount],
                ['Patients Served', pharmacy.stats.patientsServed],
                ['Batch Authenticity', pharmacy.stats.authenticityRate],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="p-4 rounded-2xl bg-white border border-emerald-950/10 text-center"
                >
                  <div className="font-display text-2xl font-extrabold text-emerald-700">
                    {value}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-[#0F2922] text-white space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Our Mission
              </div>
              <p className="text-sm text-emerald-50/90 leading-relaxed">
                {pharmacy.missionStatement}
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-emerald-950/10 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <ShieldCheck className="w-4 h-4" />
                Regulatory Commitment
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {pharmacy.commitmentStatement}
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2922]">
                Clinical &amp; Dispensing Services
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Built for both walk-in families and hospital ward patients in Lucknow.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('medicines')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              View Live Stock Directory <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {pharmacy.services.map((srv) => (
              <div
                key={srv.id}
                className="p-6 rounded-3xl bg-white border border-emerald-950/10 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="text-xs font-mono-tabular font-bold text-emerald-700">
                    {srv.number}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0F2922]">{srv.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{srv.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {srv.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-[#F1F6F4] text-[#0F2922] text-[10px] font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Facility Photo Gallery */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2922]">
              Inside Our Pharmacy Facility
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Temperature-controlled storage, FEFO shelf discipline, and dedicated cold-chain
              monitoring.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {pharmacy.gallery.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl bg-white border border-emerald-950/10 overflow-hidden shadow-sm"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {item.tag}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#0F2922]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Address & Hours Strip */}
        <section className="rounded-3xl bg-white border border-emerald-950/10 p-6 sm:p-8 grid md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <div className="font-display font-bold text-[#0F2922]">Store Address</div>
              <div className="text-slate-600">
                {pharmacy.addressLine1}, {pharmacy.addressLine2}, {pharmacy.city}, {pharmacy.state}{' '}
                – {pharmacy.pincode}
              </div>
              <div className="text-xs text-emerald-700 font-medium">{pharmacy.landmark}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <div className="font-display font-bold text-[#0F2922]">Operating Hours</div>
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
