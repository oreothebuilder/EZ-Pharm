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
    <div className="bg-[#F4F7FB] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-3xl bg-[#0F172A] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/30 text-blue-200 text-xs font-semibold">
              <UserCheck className="w-3.5 h-3.5" />
              24×7 Uttar Pradesh Pharmacy Council Roster
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              24×7 Registered Pharmacists
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Day and night shift registered UPPC pharmacists ensuring continuous prescription
              validation and ICU formulary oversight around the clock.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateView('documents')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            View Registration Certificates
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {pharmacists.map((member) => (
            <article
              key={member.id}
              className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs flex flex-col sm:flex-row"
            >
              <div className="sm:w-56 shrink-0 bg-slate-100 relative">
                <img
                  src={member.photoUrl}
                  alt={member.fullName}
                  className="w-full h-72 sm:h-full object-cover"
                />
                {member.isLead && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F172A] text-blue-300 text-[10px] font-bold uppercase tracking-wider">
                    Lead Pharmacist
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                      {member.fullName}
                    </h2>
                    <div className="text-xs font-semibold text-blue-600 mt-0.5">
                      {member.roleTitle}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#F4F7FB] border border-slate-200 space-y-1 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">UPPC Reg No.:</span>
                      <span className="font-mono-tabular font-bold text-[#0F172A]">
                        {member.registrationNumber}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Council:</span>
                      <span className="font-medium text-right">{member.stateCouncil}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>
                        {member.qualifications} ({member.experienceYears}+ Years)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-semibold text-[#0F172A]">{member.shiftTiming}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {member.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-semibold"
                    >
                      <Stethoscope className="w-3 h-3" />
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
