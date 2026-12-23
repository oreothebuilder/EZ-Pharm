import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How do I know if my medicine is currently in stock?',
    a: 'You can search our online medicine directory by brand name, generic salt, or category, or call or WhatsApp our counter desk. Stock availability, batch numbers, and expiry dates are updated weekly.',
  },
  {
    q: 'What do PTR, PTC, and MRP mean on a medicine card?',
    a: 'MRP is the maximum retail price printed on the pack, PTC is our patient billing price at the counter, and PTR is the wholesale procurement rate from our distributor. The difference between PTR and PTC covers cold-chain refrigeration, qualified pharmacists, store operations, and applicable taxes.',
  },
  {
    q: 'Can I buy Schedule H or Schedule H1 medicines online here?',
    a: 'No. Prescription medicines are dispensed in person at our Gomti Nagar counter only after one of our registered pharmacists verifies a valid doctor’s prescription.',
  },
  {
    q: 'How often are stock counts and expiry dates checked?',
    a: 'Our pharmacists check physical shelves, batch numbers, and expiry dates every Sunday against our billing records and post the latest update date in our Stock Update History.',
  },
];

export const ReviewsAndFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-white border-t border-emerald-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              Patient FAQ
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2922] leading-tight">
              Helpful Answers Before You Visit
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Quick details on checking medicine availability, understanding our pricing labels,
              cold-chain care, and prescription pickup at Gomti MedCare.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-emerald-950/10 bg-[#FAFBF9] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-[#0F2922]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-emerald-700 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-emerald-950/5 pt-3">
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
