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
    <div className="bg-[#FAFBF9] min-h-[80vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="rounded-3xl bg-[#0F2922] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-semibold">
              <UserCheck className="w-3.5 h-3.5" />
              Uttar Pradesh Pharmacy Council Verified
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
              Registered Pharmacists on Duty
            </h1>
            <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
              Every prescription at Gomti MedCare is reviewed, dispensed, and counselled by
              full-time registered pharmacists whose UPPC registration credentials and duty shifts
              are listed below so you always know who is caring for your prescription.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateView('documents')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            View Registration Certificates
          </button>
        </div>

        {/* Pharmacist Profiles */}
        <div className="grid lg:grid-cols-2 gap-8">
          {pharmacists.map((member) => (
            <article
              key={member.id}
              className="rounded-3xl bg-white border border-emerald-950/10 overflow-hidden shadow-sm flex flex-col sm:flex-row"
            >
              <div className="sm:w-56 shrink-0 bg-[#F1F6F4] relative">
                <img
                  src={member.photoUrl}
                  alt={member.fullName}
                  className="w-full h-72 sm:h-full object-cover"
                />
                {member.isLead && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F2922] text-emerald-200 text-[10px] font-bold uppercase tracking-wider">
                    Lead In-Charge
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0F2922]">
                      {member.fullName}
                    </h2>
                    <div className="text-xs font-semibold text-emerald-700 mt-0.5">
                      {member.roleTitle}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10 space-y-1 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Registration No.:</span>
                      <span className="font-mono-tabular font-bold text-[#0F2922]">
                        {member.registrationNumber}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Council:</span>
                      <span className="font-medium text-[#0F2922] text-right">
                        {member.stateCouncil}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>
                        <strong>Credentials:</strong> {member.qualifications} (
                        {member.experienceYears}+ Years)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>
                        <strong>Counter Shift:</strong> {member.shiftTiming}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {member.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-semibold"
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
