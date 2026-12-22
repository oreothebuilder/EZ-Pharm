import React, { useState } from 'react';
import { Award, BadgeCheck, GraduationCap, Plus, ShieldCheck, X } from 'lucide-react';
import { PharmacistMember } from '../types/pharmacy';

interface PharmacistSectionProps {
  pharmacists: PharmacistMember[];
}

export const PharmacistSection: React.FC<PharmacistSectionProps> = ({ pharmacists }) => {
  const [expandedId, setExpandedId] = useState<string | null>(pharmacists[0]?.id ?? null);

  return (
    <section id="pharmacist" className="bg-[#0A2540] text-white pb-20 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pt-12 border-t border-white/15">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
              Registered Pharmacist Details
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold">
              Qualified Care Behind Every Prescription
            </h2>
          </div>
          <p className="text-slate-300 text-sm max-w-md leading-relaxed">
            Every medicine dispensed at our counter is overseen by a State Pharmacy Council
            registered pharmacist committed to dosage safety and clear patient guidance.
          </p>
        </div>

        {/* Prominent Lead Pharmacist Spotlight + Team Cards (Video-inspired portrait cards) */}
        <div className="grid xl:grid-cols-12 gap-6">
          {pharmacists.map((member, index) => {
            const isExpanded = expandedId === member.id;
            return (
              <div
                key={member.id}
                className={`${
                  member.isLead ? 'xl:col-span-7' : 'xl:col-span-5'
                } bg-white text-[#0A2540] rounded-[28px] overflow-hidden shadow-xl border border-white/20 flex flex-col sm:flex-row`}
              >
                {/* Portrait */}
                <div className="sm:w-52 xl:w-56 shrink-0 relative bg-[#EBF5FB] aspect-[4/4] sm:aspect-auto">
                  <img
                    src={member.photoUrl}
                    alt={`${member.name} — ${member.role}`}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#0A2540] font-mono-code text-xs font-bold shadow-sm">
                    0{index + 1} / 0{pharmacists.length}
                  </span>
                  {member.isLead && (
                    <span className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-xl bg-[#0A2540]/90 backdrop-blur text-white text-[11px] font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                      Chief Registered Pharmacist
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="p-6 flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A2540]">
                          {member.name}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-[#0D9488] mt-0.5">
                          {member.role}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : member.id)}
                        aria-label={isExpanded ? 'Collapse introduction' : 'Expand introduction'}
                        className="w-8 h-8 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                      >
                        {isExpanded ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Registration Number Badge */}
                    <div className="mt-4 p-3 rounded-2xl bg-[#F5F9FC] border border-slate-200/80 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 font-medium">Registration No.</span>
                        <span className="font-mono-code font-bold text-[#0A2540] bg-white px-2 py-0.5 rounded-md border border-slate-200">
                          {member.registrationNumber}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        <BadgeCheck className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                        <span>{member.registrationCouncil}</span>
                      </div>
                    </div>

                    {/* Credentials */}
                    <div className="mt-3 flex items-start gap-2 text-xs text-slate-700">
                      <GraduationCap className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                      <span className="font-medium">{member.credentials}</span>
                    </div>

                    {/* Introduction */}
                    <p
                      className={`mt-3 text-sm text-slate-600 leading-relaxed ${
                        isExpanded ? '' : 'line-clamp-3'
                      }`}
                    >
                      {member.introduction}
                    </p>
                  </div>

                  {/* Specializations */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                      <Award className="w-3 h-3" />
                      {member.experienceYears}+ Years Exp.
                    </span>
                    {member.specializations.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 rounded-full bg-[#F5F9FC] border border-slate-200 text-[11px] font-medium text-slate-600"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
