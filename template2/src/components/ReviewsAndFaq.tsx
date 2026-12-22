import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'Why does Gomti MedCare display PTR, PTC, and MRP on every medicine?',
    a: 'Under UPFSDA Circular FSDA/OC/2026-27/3208 (effective 1 November 2026), retail and hospital-attached pharmacies publish transparent operational details and procurement-to-patient pricing (PTR and PTC) alongside printed MRP so patients have full visibility before billing.',
  },
  {
    q: 'Does PTR minus PTC represent the pharmacy’s net profit?',
    a: 'No. PTR (Price to Retail) is the purchase price from the distributor, and PTC (Price to Consumer) is the selling price. The difference covers cold-chain refrigeration, qualified pharmacist salaries, GST/compliance costs, premises maintenance, and expiry write-offs.',
  },
  {
    q: 'Can I buy Schedule H or Schedule H1 medicines online from this website?',
    a: 'No. In compliance with Indian Drugs & Cosmetics Rules, this website functions strictly as a public availability, regulatory licence, and price transparency directory. Prescription medicines are dispensed only at our counter after a registered pharmacist verifies your valid prescription.',
  },
  {
    q: 'How often is the medicine stock and batch list updated?',
    a: 'Physical inventory, batch numbers, and expiry dates are reconciled against our billing system every Sunday and published in the Weekly Stock Audit Log.',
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
              Patient &amp; Regulatory FAQ
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2922] leading-tight">
              Understanding UPFSDA Transparency &amp; Dispensing
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Clear answers on how we verify prescriptions, reconcile weekly inventory, and publish
              procurement (PTR) and consumer (PTC) pricing for patients in Lucknow.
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
