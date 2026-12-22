import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  CalendarCheck2,
  FileCheck2,
  Pill,
  QrCode,
  ShieldCheck,
  Snowflake,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { MANDATORY_DISCLOSURES, PORTFOLIO_TEMPLATES, TemplateShowcaseItem } from '../data/portfolioData';
import { KineticHeading } from './KineticText';

interface DisclosuresAndVisionSectionProps {
  onPreviewTemplate: (template: TemplateShowcaseItem) => void;
}

export const DisclosuresAndVisionSection: React.FC<DisclosuresAndVisionSectionProps> = ({
  onPreviewTemplate,
}) => {
  const [activeFolderTab, setActiveFolderTab] = useState<'hospital' | 'retail'>('hospital');
  const [hoveredDisc, setHoveredDisc] = useState<number | null>(null);

  const floatingIcons = [
    FileCheck2,
    UserCheck,
    Building2,
    CalendarCheck2,
    QrCode,
    Pill,
    Snowflake,
    Stethoscope,
  ];

  const folderCards =
    activeFolderTab === 'hospital'
      ? PORTFOLIO_TEMPLATES.slice(1, 5)
      : PORTFOLIO_TEMPLATES.slice(0, 4);

  return (
    <>
      {/* SECTION A: KINETIC STATEMENT + 5 FANNED MANDATORY DISCLOSURES */}
      <section id="disclosures" className="py-20 sm:py-28 bg-[#FAFBFD] border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              5 MANDATORY PUBLIC DISCLOSURES
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0E1015] leading-[1.15]">
              Whether you’re a{' '}
              <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-2xl sm:text-4xl align-middle mx-1">
                retail chemist
              </span>{' '}
              publishing weekly stock, or a{' '}
              <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-blue-100 text-blue-800 text-2xl sm:text-4xl align-middle mx-1">
                hospital pharmacy
              </span>{' '}
              disclosing PTR &amp; PTC — your website must publish 5 essentials.
            </h2>
          </div>

          {/* Fanned 5 Disclosure Cards */}
          <div className="relative pt-4 pb-6 flex flex-wrap lg:flex-nowrap items-center justify-center gap-4 lg:-space-x-4">
            {MANDATORY_DISCLOSURES.map((disc, idx) => {
              const rotations = [-7, -3.5, 0, 3.5, 7];
              const isHov = hoveredDisc === idx;
              const cardColors = [
                'bg-[#0E1015] text-white',
                'bg-blue-600 text-white',
                'bg-emerald-600 text-white',
                'bg-amber-400 text-[#0E1015]',
                'bg-white text-[#0E1015] border-2 border-slate-200',
              ];
              return (
                <motion.div
                  key={disc.number}
                  onMouseEnter={() => setHoveredDisc(idx)}
                  onMouseLeave={() => setHoveredDisc(null)}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  animate={{
                    rotate: isHov ? 0 : rotations[idx],
                    y: isHov ? -16 : idx === 2 ? -8 : 0,
                    scale: isHov ? 1.06 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                  style={{ zIndex: isHov ? 30 : 10 + idx }}
                  className={`w-full sm:w-56 lg:w-56 min-h-[245px] rounded-[24px] p-5 text-left flex flex-col justify-between shadow-[0_20px_50px_rgba(14,16,21,0.14)] cursor-default ${cardColors[idx]}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-extrabold opacity-80">
                      {disc.number}
                    </span>
                    <ShieldCheck className="w-4 h-4 opacity-80" />
                  </div>
                  <div className="space-y-2 mt-4">
                    <h3 className="font-display font-bold text-base leading-snug">
                      {disc.title}
                    </h3>
                    <p className="text-xs opacity-85 leading-relaxed">{disc.summary}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION B: SPLIT "OUR VISION" FLOATING ICON CLUSTER + TABBED FOLDER SHOWCASE */}
      <section className="py-20 sm:py-28 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left: Copy + Floating Circular Icon Cluster */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <KineticHeading
                  as="h2"
                  className="font-display text-4xl sm:text-5xl font-extrabold text-[#0E1015] leading-[1.06]"
                  lines={[
                    { text: 'Our design' },
                    { text: 'for any pharmacy', className: 'text-slate-400' },
                    { text: 'format.' },
                  ]}
                />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
                  Whether you run a single neighbourhood store, a hospital in-patient dispensary, or
                  a 24×7 trauma pharmacy, every module adapts cleanly to your workflow.
                </p>
              </div>

              {/* Floating Organic Icon Cluster (matching 00:18 in video) */}
              <div className="flex flex-wrap gap-3 max-w-xs">
                {floatingIcons.map((Icon, i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, i % 2 === 0 ? -5 : 5, 0] }}
                    transition={{
                      duration: 3.2 + (i % 3) * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-[#0E1015] hover:border-teal-500 hover:text-teal-600 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Dark-Rimmed Tabbed Folder Showcase (matching 00:18-00:19) */}
            <div className="lg:col-span-7">
              <div className="rounded-[28px] bg-[#0E1015] p-2 sm:p-3 shadow-2xl">
                {/* Folder Tab Header */}
                <div className="flex items-center justify-between px-4 py-2.5 text-white">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveFolderTab('hospital')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                        activeFolderTab === 'hospital'
                          ? 'bg-white text-[#0E1015]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Hospital &amp; PTR/PTC
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveFolderTab('retail')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                        activeFolderTab === 'retail'
                          ? 'bg-white text-[#0E1015]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Retail Pharmacy
                    </button>
                  </div>
                  <span className="text-[11px] font-mono-tabular text-teal-300 hidden sm:inline">
                    Click card to preview live
                  </span>
                </div>

                {/* White Inner Folder Grid */}
                <div className="rounded-[22px] bg-[#F8FAFC] p-4 sm:p-5 grid grid-cols-2 gap-3.5">
                  {folderCards.map((tpl) => (
                    <motion.button
                      key={tpl.id}
                      whileHover={{ y: -4, scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => onPreviewTemplate(tpl)}
                      className="rounded-2xl bg-white border border-slate-200 overflow-hidden text-left shadow-xs hover:shadow-lg transition-shadow cursor-pointer group"
                    >
                      <div className="aspect-[16/10] bg-slate-900 overflow-hidden relative">
                        <img
                          src={tpl.previewImage}
                          alt={tpl.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-[#0E1015] text-[10px] font-extrabold font-mono-tabular">
                          {tpl.number}
                        </span>
                      </div>
                      <div className="p-3">
                        <div className="font-display font-bold text-xs sm:text-sm text-[#0E1015] truncate">
                          {tpl.brandExample}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{tpl.category}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
