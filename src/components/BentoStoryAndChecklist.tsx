import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import {
  BILLING_SOFTWARE_POINTS,
  COMPLIANCE_CHECKLIST,
  PRICING_TERMS,
} from '../data/portfolioData';
import { KineticHeading } from './KineticText';

interface BentoStoryAndChecklistProps {
  checkedIds: string[];
  onToggleCheck: (id: string) => void;
}

export const BentoStoryAndChecklist: React.FC<BentoStoryAndChecklistProps> = ({
  checkedIds,
  onToggleCheck,
}) => {
  const readinessPercent = Math.round((checkedIds.length / COMPLIANCE_CHECKLIST.length) * 100);

  return (
    <section id="pricing-rules" className="py-20 sm:py-28 bg-[#FAFBFD] border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Centered Kinetic Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
            HOSPITAL PHARMACIES &amp; COMPLIANCE
          </div>
          <KineticHeading
            as="h2"
            className="font-display text-4xl sm:text-5xl font-extrabold text-[#0E1015] leading-[1.06]"
            lines={[
              { text: 'Every medicine price' },
              { text: 'tells a story.', className: 'text-slate-400' },
            ]}
          />
        </div>

        {/* 4-Card Asymmetric Bento Grid (matching 00:24-00:27) */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: PTR, PTC & MRP Worked Example */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-6 rounded-[28px] bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold">
                  @hospital-ptr-ptc
                </span>
                <span className="text-xs font-semibold text-slate-400">DPCO 2013 &amp; NPPA</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1015]">
                PTR, PTC &amp; MRP Disclosure
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Hospital pharmacies &amp; stores serving in-patients must publish manufacturer,
                brand, generic name, procurement rate (PTR), and patient price (PTC).
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {PRICING_TERMS.map((p) => (
                <div
                  key={p.term}
                  className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1"
                >
                  <div className="font-mono-tabular font-extrabold text-sm text-blue-600">
                    {p.term} • {p.example}
                  </div>
                  <div className="font-bold text-xs text-[#0E1015]">{p.fullForm}</div>
                  <p className="text-[11px] text-slate-500 leading-snug">{p.meaning}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 text-white text-xs flex flex-wrap items-center justify-between gap-2">
              <span>
                Example: PTR <strong>₹200</strong> → PTC <strong>₹250</strong> (Diff:{' '}
                <strong className="text-amber-300">₹50</strong>)
              </span>
              <span className="text-slate-400">
                Not net profit — operating costs &amp; taxes apply.
              </span>
            </div>
          </motion.div>

          {/* Card 2: Vibrant Electric Cobalt Card (Why UPFSDA Acted) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-6 rounded-[28px] bg-gradient-to-br from-[#2338FF] via-[#2B44FF] to-[#4F46E5] text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
                Does This Mean Prices Automatically Drop?
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                Transparency First — Existing NPPA &amp; DPCO 2013 Rules Continue
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Publishing PTR and PTC does not force pharmacies to sell at procurement cost.
                Instead, it gives patients clear visibility into procurement vs selling price—so
                pricing isn’t hidden until regulatory inspections.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white/10 border border-white/20">
                <div className="font-display text-3xl font-extrabold">214</div>
                <div className="text-xs text-blue-100 mt-1">
                  Hospital pharmacies inspected across Uttar Pradesh
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/10 border border-white/20">
                <div className="font-display text-3xl font-extrabold text-amber-300">~67×</div>
                <div className="text-xs text-blue-100 mt-1">
                  Polymyxin-B: ₹74.09 procurement vs ₹4,980.94 MRP
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Billing Software vs Public Website (Vibrant Accent Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5 rounded-[28px] bg-gradient-to-br from-[#D9F99D] via-[#ECFCCB] to-white border border-lime-300 p-6 sm:p-8 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1015] text-lime-300 text-xs font-bold">
                <QrCode className="w-3.5 h-3.5" />
                Billing Software vs. Public Website
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#0E1015]">
                Software Organizes Records — Your Website Publishes Them
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Billing software tracks batches, expiry dates, barcode billing, drug licences on
                invoices, and Schedule H/H1 logs—but it does <strong>not</strong> replace the
                public website mandate.
              </p>
            </div>

            <ul className="space-y-2 text-xs text-[#0E1015] font-medium">
              {BILLING_SOFTWARE_POINTS.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 4: Dark Interactive 10-Point Compliance Checklist */}
          <motion.div
            id="checklist"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 rounded-[28px] bg-[#0E1015] text-white p-6 sm:p-8 shadow-xl space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
                  <ClipboardCheck className="w-4 h-4" />
                  Interactive Self-Audit
                </div>
                <h3 className="font-display text-2xl font-extrabold mt-1">
                  10-Point Pharmacy Compliance Checklist
                </h3>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/15 text-right">
                <div className="font-mono-tabular font-extrabold text-xl text-emerald-400">
                  {readinessPercent}%
                </div>
                <div className="text-[10px] text-slate-300">
                  {checkedIds.length}/10 Verified
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5">
              {COMPLIANCE_CHECKLIST.map((c) => {
                const checked = checkedIds.includes(c.id);
                return (
                  <label
                    key={c.id}
                    className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors text-xs ${
                      checked
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-white'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleCheck(c.id)}
                      className="mt-0.5 accent-emerald-400 cursor-pointer"
                    />
                    <div>
                      <span className="font-bold text-white">{c.item}:</span> {c.verify}
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="pt-1 flex items-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0" />
              <span>
                Tip: Maintain a dated log of every weekly stock update to keep physical inventory
                and your public website 100% consistent.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
