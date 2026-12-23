import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  Pill,
  ShieldCheck,
  Stethoscope,
  Thermometer,
} from 'lucide-react';
import { PharmacyInfo, PharmacyService } from '../types/pharmacy';
import { ActiveView } from './Navbar';

interface AboutPageProps {
  pharmacy: PharmacyInfo;
  onNavigateView: (view: ActiveView) => void;
}

const ServiceIcon: React.FC<{ icon: PharmacyService['icon'] }> = ({ icon }) => {
  switch (icon) {
    case 'shield':
      return <ShieldCheck className="w-7 h-7 text-[#0D9488]" />;
    case 'thermometer':
      return <Thermometer className="w-7 h-7 text-[#0D9488]" />;
    case 'heart':
      return <HeartPulse className="w-7 h-7 text-[#0D9488]" />;
    case 'stethoscope':
      return <Stethoscope className="w-7 h-7 text-[#0D9488]" />;
    case 'pill':
      return <Pill className="w-7 h-7 text-[#0D9488]" />;
    default:
      return <Clock className="w-7 h-7 text-[#0D9488]" />;
  }
};

export const AboutPage: React.FC<AboutPageProps> = ({ pharmacy, onNavigateView }) => {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const currentGallery = pharmacy.gallery[activeGalleryIdx] ?? pharmacy.gallery[0];

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#2DD4BF] text-xs font-semibold uppercase tracking-wider mb-4">
              About {pharmacy.name}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
              {pharmacy.aboutIntro}
            </h1>
            <p className="mt-5 text-slate-300 text-sm sm:text-base leading-relaxed">
              {pharmacy.aboutHistory}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Commitment + Store Address & Operating Hours */}
      <section className="py-14 sm:py-16 bg-[#F5F9FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              Our Mission
            </div>
            <h2 className="font-display text-xl font-bold text-[#0A2540] mt-2">
              Clinical Precision in Every Pack
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {pharmacy.missionStatement}
            </p>
          </div>

          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              Our Commitment
            </div>
            <h2 className="font-display text-xl font-bold text-[#0A2540] mt-2">
              Genuine Care &amp; Safety First
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {pharmacy.commitmentStatement}
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#0A2540] text-white rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
              Store Address &amp; Hours
            </div>
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-1" />
              <div>
                <div className="font-semibold">{pharmacy.addressLine1}</div>
                <div className="text-slate-300 text-xs">
                  {pharmacy.addressLine2}, {pharmacy.city} – {pharmacy.pincode}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm">
              <Clock className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-1" />
              <div>
                <div className="font-semibold">{pharmacy.weekdayHours}</div>
                <div className="text-slate-300 text-xs">{pharmacy.sundayHours}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pharmacy Photographs Showcase & Full Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D9488] mb-2">
                Inside Our Store
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2540]">
                Pharmacy Photographs &amp; Infrastructure
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {pharmacy.gallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveGalleryIdx(idx)}
                  className={`px-3.5 py-2 rounded-full font-mono-code text-xs font-bold transition-all cursor-pointer ${
                    idx === activeGalleryIdx
                      ? 'bg-[#0A2540] text-white'
                      : 'bg-[#F5F9FC] text-slate-600 border border-slate-200 hover:border-[#0D9488]'
                  }`}
                >
                  {item.number}
                </button>
              ))}
            </div>
          </div>

          {currentGallery && (
            <div className="bg-[#F5F9FC] rounded-[28px] p-5 sm:p-8 border border-slate-200 grid lg:grid-cols-12 gap-6 sm:gap-8 items-center mb-10">
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[4/3] bg-white border border-slate-200">
                <img
                  src={currentGallery.imageUrl}
                  alt={currentGallery.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#0A2540] text-xs font-semibold shadow-sm">
                  {currentGallery.tag}
                </span>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center justify-between text-xs font-mono-code text-slate-400">
                  <span>{currentGallery.contextLabel}</span>
                  <span className="font-bold text-[#0D9488]">
                    {currentGallery.number} / 0{pharmacy.gallery.length}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2540]">
                  {currentGallery.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {currentGallery.description}
                </p>
                <div className="pt-3 border-t border-slate-200 space-y-2.5">
                  {currentGallery.highlights.map((hl) => (
                    <div key={hl} className="flex items-start gap-2.5 text-sm text-[#0A2540]">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Photo Thumbnail Strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pharmacy.gallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveGalleryIdx(idx)}
                className={`text-left rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                  idx === activeGalleryIdx
                    ? 'border-[#0D9488] ring-2 ring-[#0D9488]/20'
                    : 'border-slate-200 hover:border-[#0D9488]/50'
                }`}
              >
                <div className="aspect-[16/10] bg-[#F5F9FC] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 bg-white">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                    {item.tag}
                  </div>
                  <div className="font-display font-bold text-sm text-[#0A2540] mt-0.5">
                    {item.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Offered Section */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 rounded-t-[40px] sm:rounded-t-[56px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
                Services Offered
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                Comprehensive pharmacy services tailored for families.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Every service is delivered at our counter with proper storage, careful checking,
                and warm pharmacist support.
              </p>
              <button
                type="button"
                onClick={() => onNavigateView('medicines')}
                className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white text-[#0A2540] hover:bg-[#2DD4BF] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Browse Medicine Inventory</span>
                <span className="w-7 h-7 rounded-full bg-[#0A2540] text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {pharmacy.services.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-white text-[#0A2540] rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0A2540] text-white font-mono-code text-xs font-bold">
                        {srv.number}
                      </span>
                      {srv.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#F5F9FC] border border-slate-200 text-[11px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-xl font-bold">{srv.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{srv.description}</p>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-[#EBF5FB] flex items-center justify-center shrink-0">
                    <ServiceIcon icon={srv.icon} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
