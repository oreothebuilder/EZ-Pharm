import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Eye } from 'lucide-react';
import { PORTFOLIO_TEMPLATES, TemplateShowcaseItem } from '../data/portfolioData';
import { KineticHeading } from './KineticText';

interface StackedDeckSectionProps {
  onPreviewTemplate: (template: TemplateShowcaseItem) => void;
  onSelectTemplate: (template: TemplateShowcaseItem) => void;
}

export const StackedDeckSection: React.FC<StackedDeckSectionProps> = ({
  onPreviewTemplate,
  onSelectTemplate,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PORTFOLIO_TEMPLATES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PORTFOLIO_TEMPLATES.length) % PORTFOLIO_TEMPLATES.length);
  };

  const activeTemplate = PORTFOLIO_TEMPLATES[activeIndex];

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              UPFSDA COMPLIANT PORTFOLIO
            </div>

            <KineticHeading
              as="h2"
              className="font-display text-4xl sm:text-5xl font-extrabold text-[#0E1015] leading-[1.06]"
              lines={[
                { text: 'Showcase, Comply,' },
                { text: '& launch your store', className: 'text-rose-500' },
                { text: 'in 48 hours.' },
              ]}
            />

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
              Built for retail medical stores, hospital-attached pharmacies, and 24×7 critical care
              hubs. Flip through our 5 live website editions on the right.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onPreviewTemplate(activeTemplate)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0E1015] text-white text-xs sm:text-sm font-bold shadow-md cursor-pointer"
              >
                <Eye className="w-4 h-4 text-teal-300" />
                Preview {activeTemplate.number}
              </motion.button>
              <button
                type="button"
                onClick={() => onSelectTemplate(activeTemplate)}
                className="px-4 py-3 rounded-full text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Choose This Template →
              </button>
            </div>
          </div>

          {/* Right Interactive Stacked Card Deck + Floating Tags */}
          <div className="lg:col-span-7 flex items-center justify-center gap-4 sm:gap-6">
            <div className="relative w-full max-w-[430px] h-[340px] sm:h-[380px]">
              {/* Floating Tag Top */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-3, 1, -3] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 left-12 z-30 px-3.5 py-1.5 rounded-full bg-orange-600 text-white text-xs font-bold shadow-lg pointer-events-none"
              >
                @hospital-ptr
              </motion.div>

              {/* Floating Tag Right */}
              <motion.div
                animate={{ y: [0, 6, 0], rotate: [3, -2, 3] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-16 -right-3 sm:-right-6 z-30 px-3.5 py-1.5 rounded-full bg-emerald-400 text-[#0E1015] text-xs font-bold shadow-lg pointer-events-none"
              >
                @weekly-stock
              </motion.div>

              {/* Stacked Deck */}
              <div className="relative w-full h-full">
                <AnimatePresence mode="popLayout">
                  {PORTFOLIO_TEMPLATES.map((tpl, idx) => {
                    const offset =
                      (idx - activeIndex + PORTFOLIO_TEMPLATES.length) % PORTFOLIO_TEMPLATES.length;
                    const isFront = offset === 0;
                    if (offset > 3) return null;

                    return (
                      <motion.div
                        key={tpl.id}
                        onClick={() => (isFront ? onPreviewTemplate(tpl) : setActiveIndex(idx))}
                        initial={{ scale: 0.88, y: 40, opacity: 0 }}
                        animate={{
                          scale: 1 - offset * 0.055,
                          y: offset * 18,
                          x: offset * 10,
                          rotate: offset === 0 ? 0 : offset % 2 === 1 ? -3 : 3,
                          opacity: 1 - offset * 0.16,
                          zIndex: 20 - offset,
                        }}
                        exit={{
                          y: -80,
                          opacity: 0,
                          scale: 0.9,
                          transition: { duration: 0.25 },
                        }}
                        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                        className="absolute inset-0 rounded-[28px] overflow-hidden border-[4px] border-white shadow-[0_24px_60px_rgba(14,16,21,0.18)] bg-slate-900 cursor-pointer"
                      >
                        <img
                          src={tpl.previewImage}
                          alt={tpl.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                          <span className="px-3 py-1 rounded-full bg-white text-[#0E1015] text-xs font-extrabold font-mono-tabular">
                            {tpl.number}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur text-white text-[11px] font-semibold">
                            {tpl.city}
                          </span>
                        </div>
                        <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                          <div className="text-xs font-semibold text-teal-300">{tpl.category}</div>
                          <div className="font-display text-xl sm:text-2xl font-bold">
                            {tpl.brandExample}
                          </div>
                          <p className="text-xs text-slate-200 line-clamp-2">{tpl.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Up / Down Deck Controls */}
            <div className="flex flex-col gap-2 shrink-0">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={handlePrev}
                aria-label="Previous template card"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700 shadow-xs cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </motion.button>
              <div className="text-center text-[11px] font-mono-tabular font-bold text-slate-400">
                {activeIndex + 1}/{PORTFOLIO_TEMPLATES.length}
              </div>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={handleNext}
                aria-label="Next template card"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700 shadow-xs cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
