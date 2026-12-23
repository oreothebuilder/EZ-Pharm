import React from 'react';
import { Award, Clock, ShieldCheck, Stethoscope, UserCheck } from 'lucide-react';
import { PharmacistMember } from '../types/pharmacy';
import { TiltCard3D } from './Motion3D';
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
    <div className="bg-[#F8FAFC] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#0B1120] via-slate-900 to-indigo-950 text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-200 text-xs font-semibold">
              <UserCheck className="w-3.5 h-3.5" />
              Uttar Pradesh Pharmacy Council Registered
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              Our Registered Pharmacists
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every prescription dispensed at Kashi Vitalis is checked and guided personally by our
              qualified, UPPC-registered pharmacists.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateView('documents')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            Licences &amp; Counter Details
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {pharmacists.map((member) => (
            <TiltCard3D key={member.id} intensity={6} className="rounded-3xl h-full">
              <article className="h-full rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col sm:flex-row">
                <div className="sm:w-56 shrink-0 bg-slate-100 relative">
                  <img
                    src={member.photoUrl}
                    alt={member.fullName}
                    className="w-full h-72 sm:h-full object-cover"
                  />
                  {member.isLead && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1120] text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
                      Chief Pharmacist
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                        {member.fullName}
                      </h2>
                      <div className="text-xs font-semibold text-indigo-600 mt-0.5">
                        {member.roleTitle}
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">UPPC Reg No.:</span>
                        <span className="font-mono-tabular font-bold text-[#0B1120]">
                          {member.registrationNumber}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Council:</span>
                        <span className="font-medium text-[#0B1120] text-right">
                          {member.stateCouncil}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-indigo-600 shrink-0" />
                        <span>
                          {member.qualifications} ({member.experienceYears}+ Years)
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
                        <span>{member.shiftTiming}</span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {member.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-semibold"
                      >
                        <Stethoscope className="w-3 h-3" />
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </TiltCard3D>
          ))}
        </div>
      </div>
    </div>
  );
};
