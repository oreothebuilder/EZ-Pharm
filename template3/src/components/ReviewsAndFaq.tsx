import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How does Kashi Vitalis comply with UPFSDA Circular FSDA/OC/2026-27/3208?',
    a: 'We publicly display our Form 20 & 21 drug licences, UPPC-registered pharmacist credentials and photographs, licensed Varanasi premises address, weekly reconciled medicine stock with batch/expiry, PTR/PTC/MRP pricing, and a counter QR code.',
  },
  {
    q: 'Can prescription medicines be purchased directly through this website?',
    a: 'No. In strict compliance with Indian pharmacy regulations, this portal is an availability, batch, and pricing directory only. Schedule H & H1 medicines are dispensed solely in person after a registered pharmacist verifies your valid prescription.',
  },
  {
    q: 'What is the difference between PTR, PTC, and MRP?',
    a: 'PTR (Price to Retail) is our procurement rate from authorized distributors; PTC (Price to Consumer) is the final price billed to patients; MRP is the printed packaging ceiling under DPCO 2013.',
  },
  {
    q: 'How are cold-chain insulins and biologics kept potent?',
    a: 'All Form 21 cold-chain items are stored in dual-sensor 2°C–8°C medical refrigerators with continuous power backup and issued with insulated travel cooling pouches.',
  },
];

export const ReviewsAndFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              Transparency &amp; Safety FAQ
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
              Built for Trust, Clarity &amp; Clinical Precision
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Learn how our weekly stock verification, PTR/PTC disclosure, and pharmacist
              counselling protect patients across Varanasi.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-[#0B1120]">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    >
                      <ChevronDown className="w-4 h-4 text-indigo-600 shrink-0" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
