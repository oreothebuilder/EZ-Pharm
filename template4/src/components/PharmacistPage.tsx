import React from 'react';
import { Award, Clock, ShieldCheck, Stethoscope, UserCheck } from 'lucide-react';
import { PharmacistMember } from '../types/pharmacy';
import { ActiveView } from './Navbar';

interface PharmacistPageProps {
  pharmacists: PharmacistMember[];
  onNavigateView: (view: ActiveView) => void;
}

export const PharmacistPage: React.FC<PharmacistPageProps> = ({
  pharmacists,
  onNavigateView,
}) => {
  return (
    <div className="bg-[#FAF8F4] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-2xl bg-[#182426] text-[#FAF8F4] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-amber-200 text-xs font-semibold">
              <UserCheck className="w-3.5 h-3.5" />
              Uttar Pradesh Pharmacy Council Registered
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold">
              Our Registered Pharmacists
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              Verified UPPC credentials, photographs, and duty hours of the qualified pharmacists
              supervising every prescription at Prayag Sangam Medical.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateView('documents')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] hover:bg-teal-600 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            Inspect Registration Certificates
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {pharmacists.map((member) => (
            <article
              key={member.id}
              className="rounded-2xl bg-white border border-stone-300 overflow-hidden shadow-sm flex flex-col sm:flex-row"
            >
              <div className="sm:w-56 shrink-0 bg-[#F1EDE4] relative">
                <img
                  src={member.photoUrl}
                  alt={member.fullName}
                  className="w-full h-72 sm:h-full object-cover"
                />
                {member.isLead && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#182426] text-amber-200 text-[10px] font-bold uppercase tracking-wider">
                    Lead Pharmacist
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div>
                    <h2 className="font-serif-editorial text-2xl font-bold text-[#182426]">
                      {member.fullName}
                    </h2>
                    <div className="text-xs font-semibold text-[#0F766E] mt-0.5">
                      {member.roleTitle}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FAF8F4] border border-stone-200 space-y-1 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-stone-500">Registration No.:</span>
                      <span className="font-mono-tabular font-bold text-[#182426]">
                        {member.registrationNumber}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-stone-500">Council:</span>
                      <span className="font-medium text-right">{member.stateCouncil}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-stone-600">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>
                        {member.qualifications} ({member.experienceYears}+ Years)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>{member.shiftTiming}</span>
                    </div>
                  </div>

                  <p className="text-sm text-stone-600 leading-relaxed">{member.bio}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {member.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F1EDE4] text-[#182426] text-[11px] font-semibold"
                    >
                      <Stethoscope className="w-3 h-3 text-[#0F766E]" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
