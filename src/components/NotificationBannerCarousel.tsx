import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  INSPECTION_FINDINGS,
  NOTIFICATION_KEY_TAKEAWAYS,
} from '../data/portfolioData';
import { KineticHeading } from './KineticText';

const AUTHORITY_LOGOS = [
  'UPFSDA • FSDA/OC/2026-27/3208',
  'DPCO 2013 • NPPA',
  'Form 20 & Form 21 Retail',
  'UP State Pharmacy Council',
  'Schedule H & H1 Compliance',
  '2°C–8°C Cold-Chain',
  'Weekly Stock Audit',
  'Counter QR Mandatory',
];

export const NotificationBannerCarousel: React.FC = () => {
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      tag: 'OFFICIAL CIRCULAR SUMMARY • 1 NOVEMBER 2026',
      handle: '@upfsda-circular',
      bg: 'from-[#F96132] via-[#F2542D] to-[#DF3E26]',
      title: 'UP FSDA Pharmacy Notification 2026',
      subtitle:
        'Issued by UPFSDA Commissioner Roshan Jacob (Ref: FSDA/OC/2026-27/3208) making public websites mandatory for retail & hospital pharmacies in Uttar Pradesh.',
    },
    {
      tag: 'WHY UPFSDA INTRODUCED THIS DIRECTION',
      handle: '@indian-express',
      bg: 'from-[#1E3A8A] via-[#2563EB] to-[#0EA5E9]',
      title: '214 Hospital Pharmacies Inspected',
      subtitle:
        'An investigation reported by The Indian Express found 36 of 130 examined medicines carried MRPs >10× procurement rates—including a Polymyxin-B injection bought at ₹74.09 with an MRP of ₹4,980.94 (~67×).',
    },
  ];

  const active = slides[slide];

  return (
    <section id="notification" className="py-20 sm:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              GOVERNMENT NOTIFICATION • FSDA/OC/2026-27/3208
            </div>
            <KineticHeading
              as="h2"
              className="font-display text-4xl sm:text-5xl font-extrabold text-[#0E1015] leading-[1.06]"
              lines={[{ text: 'Gateway to UPFSDA' }, { text: 'compliance.' }]}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSlide(0)}
              className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                slide === 0
                  ? 'bg-[#0E1015] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Key Takeaways Table
            </button>
            <button
              type="button"
              onClick={() => setSlide(1)}
              className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                slide === 1
                  ? 'bg-[#0E1015] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Inspection Findings
            </button>
          </div>
        </div>

        {/* Vibrant Rounded Editorial Banner Card */}
        <div className="relative">
          {/* Floating @handle tag */}
          <motion.div
            animate={{ y: [0, -5, 0], rotate: [-4, 2, -4] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#0E1015] text-white text-xs font-bold shadow-xl absolute -top-3 right-12 z-20"
          >
            {active.handle}
          </motion.div>

          <div
            className={`rounded-[32px] bg-gradient-to-br ${active.bg} text-white p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_-20px_rgba(14,16,21,0.28)] relative overflow-hidden transition-colors duration-500`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-bold tracking-wide">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    {active.tag}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                    {active.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    {active.subtitle}
                  </p>

                  <div className="pt-2 flex items-center gap-3">
                    <a
                      href="#get-started"
                      className="px-5 py-2.5 rounded-full bg-white text-[#0E1015] hover:bg-slate-100 text-xs font-extrabold shadow-md transition-colors"
                    >
                      Make My Store Compliant
                    </a>
                    <div className="flex items-center gap-2 ml-auto lg:ml-2">
                      <button
                        type="button"
                        onClick={() => setSlide((s) => (s === 0 ? 1 : 0))}
                        aria-label="Previous slide"
                        className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlide((s) => (s === 0 ? 1 : 0))}
                        aria-label="Next slide"
                        className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Dynamic Content: Table or Inspection Metrics */}
                <div className="lg:col-span-7">
                  {slide === 0 ? (
                    <div className="rounded-2xl bg-white/95 text-[#0E1015] p-4 sm:p-5 shadow-xl overflow-hidden">
                      <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                        {NOTIFICATION_KEY_TAKEAWAYS.map((row) => (
                          <div
                            key={row.particular}
                            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80"
                          >
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              {row.particular}
                            </div>
                            <div className="font-semibold text-[#0E1015] mt-0.5 leading-snug">
                              {row.details}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-start gap-2 text-[11px] text-slate-500">
                        <Info className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                        <span>
                          Note: Details based on published reporting of UPFSDA directions.
                          Verify original circular with your drug licensing authority.
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      {INSPECTION_FINDINGS.map((f) => (
                        <div
                          key={f.label}
                          className="p-5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 space-y-1.5"
                        >
                          <div className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                            {f.metric}
                          </div>
                          <div className="text-xs sm:text-sm text-blue-50 leading-snug">
                            {f.label}
                          </div>
                        </div>
                      ))}
                      <div className="sm:col-span-2 p-4 rounded-2xl bg-black/25 border border-white/15 flex items-start gap-2.5 text-xs text-white/90">
                        <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                        <span>
                          Source: <em>The Indian Express</em> — UP hospitals sold medicines at up
                          to 67 times the purchase price. UPFSDA launched public websites so pricing
                          &amp; stock visibility stays open year-round.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Clean Monochrome Authority & Standard Marquee Strip */}
        <div className="pt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-display font-bold text-xl text-[#0E1015]">
                Aligned with <span className="text-slate-400">regulatory standards.</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Designed around UPFSDA, DPCO 2013, NPPA, and State Pharmacy Council rules.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              All 5 Disclosures Included
            </span>
          </div>

          <div className="overflow-hidden border-y border-slate-100 py-4 relative">
            <div className="animate-marquee flex items-center gap-10">
              {[...AUTHORITY_LOGOS, ...AUTHORITY_LOGOS].map((label, i) => (
                <div
                  key={`${label}-${i}`}
                  className="text-sm sm:text-base font-display font-bold text-slate-400 hover:text-[#0E1015] transition-colors whitespace-nowrap px-2"
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
