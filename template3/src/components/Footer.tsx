import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileCheck2,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { LicenceInfo, PharmacistMember, PharmacyInfo } from '../types/pharmacy';
import { ActiveView } from './Navbar';

interface FooterProps {
  pharmacy: PharmacyInfo;
  licence: LicenceInfo;
  leadPharmacist?: PharmacistMember;
  onNavigateView: (view: ActiveView) => void;
}

export const Footer: React.FC<FooterProps> = ({
  pharmacy,
  licence,
  leadPharmacist,
  onNavigateView,
}) => {
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#0B1120] text-slate-200 border-t border-indigo-500/20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-lg text-white">{pharmacy.name}</div>
                <div className="text-xs text-cyan-300">
                  {pharmacy.pharmacyType} • {pharmacy.city}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">{pharmacy.shortDescription}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-cyan-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>UPFSDA Circular {licence.circularReference}</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {(
                [
                  ['home', 'Home'],
                  ['medicines', 'Medicines & Stock'],
                  ['pharmacist', 'Our Pharmacist'],
                  ['documents', 'Licences & QR'],
                  ['about', 'About Us'],
                  ['contact', 'Contact'],
                ] as Array<[ActiveView, string]>
              ).map(([view, label]) => (
                <li key={view}>
                  <button
                    type="button"
                    onClick={() => onNavigateView(view)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Regulatory Disclosures
            </h3>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
                  Drug Licences (Till {licence.validUpto})
                </div>
                <div className="font-mono-tabular">Form 20: {licence.drugLicenceForm20}</div>
                <div className="font-mono-tabular">Form 21: {licence.drugLicenceForm21}</div>
                <div>Holder: {licence.licenceHolderName}</div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Registered Pharmacist
                </div>
                <div>{leadPharmacist?.fullName ?? licence.registeredPharmacistName}</div>
                <div className="font-mono-tabular text-cyan-300">
                  Reg No: {leadPharmacist?.registrationNumber ?? licence.registeredPharmacistRegNo}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Premises &amp; Contact
            </h3>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {pharmacy.addressLine1}, {pharmacy.addressLine2}, {pharmacy.city},{' '}
                  {pharmacy.state} – {pharmacy.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={pharmacy.phoneHref} className="hover:text-white">
                  {pharmacy.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={`mailto:${pharmacy.email}`} className="hover:text-white">
                  {pharmacy.email}
                </a>
              </div>
              <div className="text-[11px] text-slate-400 pt-1">
                {pharmacy.weekdayHours}
                <br />
                {pharmacy.sundayHours}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {pharmacy.name}. Public Medicine Availability &amp;
            UPFSDA Transparency Portal.
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-white cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {policyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPolicyModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#0B1120] rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h3 className="font-display font-bold text-lg">
                  {policyModal === 'privacy' ? 'Privacy Policy' : 'Terms & Regulatory Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setPolicyModal(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
                {policyModal === 'privacy' ? (
                  <>
                    <p>
                      {pharmacy.name} publishes this portal as a transparent medicine availability
                      and regulatory disclosure directory aligned with UPFSDA Circular{' '}
                      {licence.circularReference}.
                    </p>
                    <p>
                      General enquiry details submitted on the Contact page are used solely to
                      assist your availability or pharmacist counselling request.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Schedule H and Schedule H1 formulations are not sold online and are dispensed
                      exclusively at the licensed pharmacy counter against a valid prescription from
                      a Registered Medical Practitioner.
                    </p>
                    <p>
                      PTR, PTC, and MRP figures are reconciled weekly alongside physical shelf
                      batches and expiry dates.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
