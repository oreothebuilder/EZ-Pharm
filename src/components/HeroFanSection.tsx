import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, Sparkles } from 'lucide-react';
import { PORTFOLIO_TEMPLATES, TemplateShowcaseItem } from '../data/portfolioData';
import { KineticHeading } from './KineticText';

interface HeroFanSectionProps {
  onPreviewTemplate: (template: TemplateShowcaseItem) => void;
}

const FAN_TRANSFORMS = [
  { rotate: -13, x: -30, y: 22 },
  { rotate: -6, x: -12, y: 6 },
  { rotate: 0, x: 0, y: -6 },
  { rotate: 6, x: 12, y: 6 },
  { rotate: 13, x: 30, y: 22 },
];

export const HeroFanSection: React.FC<HeroFanSectionProps> = ({ onPreviewTemplate }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="studio-canvas relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Micro Tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/90 border border-slate-200/80 text-xs font-semibold text-slate-700 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>UPFSDA Circular FSDA/OC/2026-27/3208 • Effective 1 Nov 2026</span>
        </motion.div>

        {/* Kinetic Word-by-Word Hero Headline */}
        <KineticHeading
          as="h1"
          className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-[#0E1015] leading-[1.03] tracking-tight max-w-4xl mx-auto"
          lines={[
            { text: 'Mandatory pharmacy websites,' },
            { text: 'crafted as masterpieces.', className: 'text-slate-500' },
          ]}
        />

        {/* Fanned 5-Card Arc + Floating @Handle Pills */}
        <div className="relative mt-12 sm:mt-14 mb-10 flex items-center justify-center min-h-[250px] sm:min-h-[300px]">
          {/* Floating Left @Handle Bubble */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: [-6, -2, -6],
              y: [0, -7, 0],
            }}
            transition={{
              opacity: { delay: 0.45, duration: 0.35 },
              scale: { delay: 0.45, type: 'spring', stiffness: 300, damping: 18 },
              rotate: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold shadow-lg shadow-blue-600/25 absolute left-[12%] md:left-[18%] -top-3 z-30 pointer-events-none"
          >
            @upfsda-2026
          </motion.div>

          {/* Floating Right @Handle Bubble */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: [6, 2, 6],
              y: [0, -8, 0],
            }}
            transition={{
              opacity: { delay: 0.55, duration: 0.35 },
              scale: { delay: 0.55, type: 'spring', stiffness: 300, damping: 18 },
              rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-400 text-[#0E1015] text-xs font-bold shadow-lg shadow-emerald-400/25 absolute right-[12%] md:right-[18%] -top-1 z-30 pointer-events-none"
          >
            @counter-qr
          </motion.div>

          {/* 5 Fanned Template Cards */}
          <div className="flex items-center justify-center -space-x-10 sm:-space-x-12 md:-space-x-8 px-4">
            {PORTFOLIO_TEMPLATES.map((tpl, idx) => {
              const base = FAN_TRANSFORMS[idx];
              const isHovered = hoveredIdx === idx;
              return (
                <motion.button
                  key={tpl.id}
                  type="button"
                  onClick={() => onPreviewTemplate(tpl)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  initial={{ opacity: 0, y: 60, scale: 0.85, rotate: 0 }}
                  animate={{
                    opacity: 1,
                    y: isHovered ? -22 : base.y,
                    x: base.x,
                    rotate: isHovered ? 0 : base.rotate,
                    scale: isHovered ? 1.09 : 1,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 20,
                    delay: hoveredIdx === null ? idx * 0.07 : 0,
                  }}
                  style={{ zIndex: isHovered ? 40 : 10 + idx }}
                  className="relative w-32 h-40 sm:w-44 sm:h-52 md:w-48 md:h-56 rounded-[24px] overflow-hidden border-[3px] border-white shadow-[0_20px_50px_rgba(14,16,21,0.18)] bg-slate-900 text-left cursor-pointer group shrink-0"
                >
                  <img
                    src={tpl.previewImage}
                    alt={tpl.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full bg-white/95 text-[#0E1015] text-[10px] font-extrabold font-mono-tabular">
                      T0{idx + 1}
                    </span>
                    <span className="w-6 h-6 rounded-full bg-black/50 backdrop-blur text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-3 h-3" />
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[10px] font-semibold text-teal-300 truncate">
                      {tpl.category}
                    </div>
                    <div className="font-display font-bold text-xs sm:text-sm leading-tight mt-0.5 line-clamp-2">
                      {tpl.brandExample}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed"
        >
          Every UP retail &amp; hospital pharmacy now needs a public website showing drug
          licences, registered pharmacist details, weekly stock, and PTR/PTC pricing. Launch yours
          from 5 live templates.
        </motion.p>

        {/* Dual Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.45 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            href="#get-started"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E1015] text-white text-xs sm:text-sm font-bold shadow-lg shadow-black/15"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-300" />
            <span>Launch Your Website</span>
          </motion.a>
          <motion.a
            whileHover={{ x: 2 }}
            href="#notification"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0E1015]"
          >
            <span>Read Govt. Notification</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
