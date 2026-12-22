import React, { useState } from 'react';
import { ArrowRight, Plus, Quote, Star } from 'lucide-react';
import { PharmacyInfo } from '../types/pharmacy';

interface ReviewsAndFaqProps {
  pharmacy: PharmacyInfo;
  onContactClick: () => void;
}

export const ReviewsAndFaq: React.FC<ReviewsAndFaqProps> = ({ pharmacy, onContactClick }) => {
  const [selectedFaqIndex, setSelectedFaqIndex] = useState(0);
  const activeFaq = pharmacy.faqs[selectedFaqIndex] ?? pharmacy.faqs[0];

  return (
    <div>
      {/* Patient & Physician Reviews Section (Inspired by "Trusted by Those We Serve") */}
      <section className="py-16 sm:py-20 bg-[#F5F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D9488] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                Community Trust
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A2540]">
                Trusted by Those We Serve
              </h2>
            </div>

            <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-white border border-slate-200 shadow-sm">
              <span className="px-2.5 py-1 rounded-full bg-[#0A2540] text-white font-display font-bold text-sm">
                4.9
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Rated across 450+ neighbourhood families
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pharmacy.reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:border-[#0D9488]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-7 h-7 text-[#0D9488]/30" />
                    <div className="flex items-center gap-1 text-xs font-bold text-[#0A2540]">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {rev.rating.toFixed(1)}
                    </div>
                  </div>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-display font-bold text-sm text-[#0A2540]">
                      {rev.author}
                    </div>
                    <div className="text-xs text-slate-500">{rev.subtitle}</div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {rev.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-[#F5F9FC] border border-slate-200 text-[11px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Split FAQ Section (Directly inspired by video 00:44–00:47) */}
      <section className="py-16 sm:py-24 bg-[#0A2540] text-white rounded-t-[40px] sm:rounded-t-[56px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                Frequently Asked Questions
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold">
                Answers to common questions
              </h2>
            </div>
            <p className="text-slate-300 text-sm max-w-sm">
              Clear guidance on prescription verification, live stock checks, cold-chain care, and
              MRP transparency.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Question Pills */}
            <div className="lg:col-span-6 space-y-3">
              {pharmacy.faqs.map((faq, idx) => {
                const isActive = idx === selectedFaqIndex;
                return (
                  <button
                    key={faq.id}
                    type="button"
                    onClick={() => setSelectedFaqIndex(idx)}
                    className={`w-full text-left px-5 py-4 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0A2540] border-white shadow-lg'
                        : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono-code text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                          isActive
                            ? 'bg-[#0A2540] text-white'
                            : 'bg-white/10 text-[#2DD4BF]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base font-semibold leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                        isActive
                          ? 'bg-[#0D9488] text-white rotate-45'
                          : 'bg-white/10 text-white'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Answer Card */}
            {activeFaq && (
              <div className="lg:col-span-6 bg-white text-[#0A2540] rounded-3xl p-7 sm:p-10 flex flex-col justify-between shadow-2xl">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-full border border-slate-200 bg-[#F5F9FC] text-xs font-semibold text-[#0D9488]">
                      Pharmacist Guidance
                    </span>
                    <span className="font-mono-code text-xs font-bold text-slate-400">
                      0{selectedFaqIndex + 1} / 0{pharmacy.faqs.length}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2540] leading-snug">
                    {activeFaq.question}
                  </h3>
                  <p className="mt-5 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {activeFaq.answer}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-sm font-medium text-slate-500">Still have a question?</span>
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Ask Our Pharmacist</span>
                    <span className="w-7 h-7 rounded-full bg-white text-[#0A2540] flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
