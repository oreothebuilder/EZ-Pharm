import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'Why does Prayag Sangam Medical share drug licences, stock, and prices online?',
    a: 'We believe families should know exactly who they are trusting with their medicines. Sharing our drug licences, registered pharmacist details, shelf availability, and PTR/PTC/MRP prices helps you check before visiting our Civil Lines counter.',
  },
  {
    q: 'Can I place an online order for Schedule H or H1 prescription medicines?',
    a: 'No. This website is a convenient availability and pricing guide for our local store. Prescription medicines are dispensed at our Civil Lines counter only after a valid doctor’s prescription is verified by our pharmacist.',
  },
  {
    q: 'How frequently is the A–Z medicine inventory verified?',
    a: 'Our pharmacists reconcile shelf quantities, batch numbers, and expiry dates every Sunday against purchase invoices and billing records.',
  },
  {
    q: 'Do you provide cold-chain packaging for insulins?',
    a: 'Yes. All Form 21 insulins are stored at 2°C–8°C with power backup and issued with complimentary insulated gel-pack sleeves for patient transit.',
  },
];

export const ReviewsAndFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              Patient &amp; Store FAQ
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#182426] leading-tight">
              Three Decades of Trust, Open to Every Family
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Answers to common patient questions about weekly stock verification, PTR/PTC
              pricing, and counter prescription review.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-stone-200 bg-[#FAF8F4] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-serif-editorial font-bold text-sm sm:text-base text-[#182426]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0F766E] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-stone-600 leading-relaxed border-t border-stone-200/70 pt-3">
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
