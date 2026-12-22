import React from 'react';
import { ArrowRight, Building2, CheckCircle2, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { PharmacyInfo } from '../types/pharmacy';
import { TiltCard3D } from './Motion3D';
import { ActiveView } from './Navbar';

interface AboutPageProps {
  pharmacy: PharmacyInfo;
  onNavigateView: (view: ActiveView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ pharmacy, onNavigateView }) => {
  return (
    <div className="bg-[#F8FAFC] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              Serving {pharmacy.city}, {pharmacy.state} Since {pharmacy.establishedYear}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1120] leading-tight">
              {pharmacy.name}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">{pharmacy.aboutIntro}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{pharmacy.aboutHistory}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                ['Experience', pharmacy.stats.yearsExperience],
                ['Formulations', pharmacy.stats.formulationsCount],
                ['Patients Served', pharmacy.stats.patientsServed],
                ['Authenticity', pharmacy.stats.authenticityRate],
              ].map(([label, value]) => (
                <TiltCard3D key={label} intensity={8} className="rounded-2xl">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
                    <div className="font-display text-2xl font-bold text-indigo-600">{value}</div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-0.5">{label}</div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <TiltCard3D intensity={6} className="rounded-3xl">
              <div className="p-6 rounded-3xl bg-[#0B1120] text-white space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Our Mission
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {pharmacy.missionStatement}
                </p>
              </div>
            </TiltCard3D>
            <TiltCard3D intensity={6} className="rounded-3xl">
              <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                  <ShieldCheck className="w-4 h-4" />
                  Clinical Commitment
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pharmacy.commitmentStatement}
                </p>
              </div>
            </TiltCard3D>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
                Services &amp; Regulatory Standards
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Precision dispensing and digital transparency for Varanasi families.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('medicines')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1120] hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
            >
              Explore Stock Directory <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {pharmacy.services.map((srv) => (
              <TiltCard3D key={srv.id} intensity={7} className="rounded-3xl h-full">
                <div className="h-full p-6 rounded-3xl bg-white border border-slate-200 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono-tabular font-bold text-indigo-600">
                      {srv.number}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B1120]">{srv.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{srv.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {srv.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0B1120] text-[10px] font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
            Pharmacy Facility Gallery
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {pharmacy.gallery.map((item) => (
              <TiltCard3D key={item.id} intensity={5} className="rounded-3xl">
                <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {item.tag}
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#0B1120]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 grid md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <div className="font-display font-bold text-[#0B1120]">Premises Address</div>
              <div className="text-slate-600">
                {pharmacy.addressLine1}, {pharmacy.addressLine2}, {pharmacy.city}, {pharmacy.state}{' '}
                – {pharmacy.pincode}
              </div>
              <div className="text-xs text-indigo-600 font-medium">{pharmacy.landmark}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <div className="font-display font-bold text-[#0B1120]">Operating Hours</div>
              <div className="text-slate-600">{pharmacy.weekdayHours}</div>
              <div className="text-slate-600">{pharmacy.sundayHours}</div>
              <div className="text-xs text-indigo-600 font-medium">
                {pharmacy.emergencyHoursNote}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
