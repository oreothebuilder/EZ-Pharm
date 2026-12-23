import React from 'react';
import { ClipboardCheck, ShieldCheck, Stethoscope } from 'lucide-react';
import { PharmacistMember } from '../types/pharmacy';
import { ActiveView } from './Navbar';
import { PharmacistSection } from './PharmacistSection';

interface PharmacistPageProps {
  pharmacists: PharmacistMember[];
  onNavigateView: (view: ActiveView) => void;
}

export const PharmacistPage: React.FC<PharmacistPageProps> = ({
  pharmacists,
  onNavigateView,
}) => {
  return (
    <div className="bg-[#0A2540]">
      <PharmacistSection pharmacists={pharmacists} />

      {/* Counter Verification & Patient Counselling Standards */}
      <section className="bg-white rounded-t-[40px] sm:rounded-t-[56px] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488] mb-2">
              Dispensing Protocol
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0A2540]">
              How Our Registered Pharmacists Assist You
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: ClipboardCheck,
                title: 'Prescription Accuracy Check',
                desc: 'Carefully checking prescriber details, molecule strengths, dosage duration, and prescription requirements before dispensing.',
              },
              {
                icon: Stethoscope,
                title: 'Drug Interaction Screening',
                desc: 'Reviewing ongoing chronic medications (cardiac, thyroid, diabetes) to flag duplicate ingredients or food interactions.',
              },
              {
                icon: ShieldCheck,
                title: 'Clear Dosage Counselling',
                desc: 'Explaining before/after-meal timing, inhaler technique, and insulin cold-chain storage in clear, simple language.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-3xl bg-[#F5F9FC] border border-slate-200 space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#0D9488]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0A2540]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigateView('documents')}
              className="px-6 py-3 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              View Licence &amp; Pharmacist Certificates
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('contact')}
              className="px-6 py-3 rounded-full border border-slate-300 text-[#0A2540] hover:border-[#0D9488] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Contact Our Pharmacist Desk
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
