import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'Are critical care ICU injectables and biologics available 24×7?',
    a: 'Yes. Both our Sector 62 retail counter and ICU formulary desk operate 24 hours a day, 365 days a year with registered UPPC pharmacists on both day and night shifts.',
  },
  {
    q: 'Why are PTR, PTC, and MRP shown for every medicine?',
    a: 'Under UPFSDA Circular FSDA/OC/2026-27/3208, hospital-attached and critical care pharmacies disclose procurement rates (PTR), patient selling prices (PTC), and MRP caps to ensure transparent healthcare billing.',
  },
  {
    q: 'Can I purchase Schedule H or Schedule H1 injectables online?',
    a: 'No. This portal is strictly an availability, batch, and pricing transparency directory. All prescription drugs are dispensed only at our licensed counter after verifying a valid physician prescription.',
  },
  {
    q: 'How do you protect temperature-sensitive vials like Albumin and Insulins?',
    a: 'All Form 21 cold-chain items are kept in DG-backed 2°C–8°C medical refrigerators with hourly digital temperature logs and insulated travel chill-packs.',
  },
];

export const ReviewsAndFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              24×7 Care &amp; UPFSDA FAQ
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight">
              Critical Care Reliability Meets Open Pricing
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Essential answers for ICU caregivers and Sector 62 families regarding 24×7
              availability, cold-chain integrity, and PTR/PTC disclosure.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200 bg-[#F4F7FB] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-blue-600 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
