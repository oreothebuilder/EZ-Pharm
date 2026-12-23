import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Eye } from 'lucide-react';
import { PORTFOLIO_WEBSITES, WebsiteShowcaseItem } from '../data/portfolioData';
import { KineticHeading } from './KineticText';

interface StackedDeckSectionProps {
  onSelectWebsite: (website: WebsiteShowcaseItem) => void;
}

export const StackedDeckSection: React.FC<StackedDeckSectionProps> = ({
  onSelectWebsite,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PORTFOLIO_WEBSITES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PORTFOLIO_WEBSITES.length) % PORTFOLIO_WEBSITES.length);
  };

  const activeWebsite = PORTFOLIO_WEBSITES[activeIndex];

  const openWebsiteInNewTab = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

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
              hubs. Flip through 5 example websites on the right—or ask us for a bespoke layout
              tailored to your brand.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                href={activeWebsite.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0E1015] text-white text-xs sm:text-sm font-bold shadow-md cursor-pointer"
              >
                <Eye className="w-4 h-4 text-teal-300" />
                Preview {activeWebsite.number}
              </motion.a>
              <button
                type="button"
                onClick={() => onSelectWebsite(activeWebsite)}
                className="px-4 py-3 rounded-full text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Request Similar Website →
              </button>
            </div>
          </div>

          {/* Right Interactive Stacked Card Deck */}
          <div className="lg:col-span-7 flex items-center justify-center gap-4 sm:gap-6">
            <div className="relative w-full max-w-[430px] h-[340px] sm:h-[380px]">
              {/* Stacked Deck */}
              <div className="relative w-full h-full">
                <AnimatePresence mode="popLayout">
                  {PORTFOLIO_WEBSITES.map((site, idx) => {
                    const offset =
                      (idx - activeIndex + PORTFOLIO_WEBSITES.length) % PORTFOLIO_WEBSITES.length;
                    const isFront = offset === 0;
                    if (offset > 3) return null;

                    return (
                      <motion.div
                        key={site.id}
                        onClick={() =>
                          isFront ? openWebsiteInNewTab(site.demoUrl) : setActiveIndex(idx)
                        }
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
                          src={site.previewImage}
                          alt={site.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                          <span className="px-3 py-1 rounded-full bg-white text-[#0E1015] text-xs font-extrabold font-mono-tabular">
                            {site.number}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur text-white text-[11px] font-semibold">
                            {site.city}
                          </span>
                        </div>
                        <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                          <div className="text-xs font-semibold text-teal-300">{site.category}</div>
                          <div className="font-display text-xl sm:text-2xl font-bold">
                            {site.brandExample}
                          </div>
                          <p className="text-xs text-slate-200 line-clamp-2">{site.description}</p>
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
                aria-label="Previous website example"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700 shadow-xs cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </motion.button>
              <div className="text-center text-[11px] font-mono-tabular font-bold text-slate-400">
                {activeIndex + 1}/{PORTFOLIO_WEBSITES.length}
              </div>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={handleNext}
                aria-label="Next website example"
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
