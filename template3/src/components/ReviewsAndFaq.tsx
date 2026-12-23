import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'Where can I check Kashi Vitalis Pharmacy’s licences and pharmacist details?',
    a: 'Our active Form 20 & 21 drug licences, UPPC-registered pharmacist credentials and photos, Sigra premises address, and printable counter QR code are all available on our Licences & Counter Details page.',
  },
  {
    q: 'Can prescription medicines be ordered online here?',
    a: 'This website helps you check live stock, batch details, and pricing before you visit. Schedule H & H1 medicines are always dispensed in person at our counter after a registered pharmacist checks your valid prescription.',
  },
  {
    q: 'What do PTR, PTC, and MRP mean on a medicine card?',
    a: 'PTR (Price to Retail) is our purchase rate from authorized distributors; PTC (Price to Consumer) is the price billed at our counter; MRP is the maximum retail price printed on the pack.',
  },
  {
    q: 'How are cold-chain insulins and biologics kept potent?',
    a: 'All insulins and biologics are stored in dual-sensor 2°C–8°C medical refrigerators with continuous power backup and issued with insulated travel cooling pouches.',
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
              Helpful Answers
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1120] leading-tight">
              Good to Know Before You Visit
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Quick answers about checking stock, reading our medicine pricing, cold-chain care, and
              visiting our Varanasi counter.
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
