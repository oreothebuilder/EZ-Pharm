import React, { useState } from 'react';
import {
  Building2,
  FileCheck2,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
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
    <footer className="bg-[#091B16] text-emerald-50 border-t border-emerald-900/60 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-lg text-white">
                  {pharmacy.name}
                </div>
                <div className="text-xs text-emerald-300">
                  {pharmacy.pharmacyType} • {pharmacy.city}
                </div>
              </div>
            </div>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              {pharmacy.shortDescription}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/90 border border-emerald-800 text-xs text-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>UPFSDA Circular {licence.circularReference} Compliant</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Directory Links
            </h3>
            <ul className="space-y-2 text-sm text-emerald-100/80">
              {(
                [
                  ['home', 'Home'],
                  ['medicines', 'Stock & PTR/PTC'],
                  ['pharmacist', 'Our Pharmacist'],
                  ['documents', 'Licences & QR'],
                  ['about', 'About Pharmacy'],
                  ['contact', 'Contact & Map'],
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

          {/* Regulatory & Pharmacist */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Statutory Disclosures
            </h3>
            <div className="space-y-2.5 text-xs text-emerald-100/80">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" />
                  Drug Licences (Valid till {licence.validUpto})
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
                <div className="font-mono-tabular text-emerald-300">
                  Reg No: {leadPharmacist?.registrationNumber ?? licence.registeredPharmacistRegNo}
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Store &amp; Desk Contact
            </h3>
            <div className="space-y-2.5 text-sm text-emerald-100/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  {pharmacy.addressLine1}, {pharmacy.addressLine2}, {pharmacy.city},{' '}
                  {pharmacy.state} – {pharmacy.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={pharmacy.phoneHref} className="text-xs hover:text-white">
                  {pharmacy.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${pharmacy.email}`} className="text-xs hover:text-white">
                  {pharmacy.email}
                </a>
              </div>
              <div className="text-[11px] text-emerald-200/70 pt-1">
                {pharmacy.weekdayHours}
                <br />
                {pharmacy.sundayHours}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-emerald-900/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/70">
          <div>
            © {new Date().getFullYear()} {pharmacy.name}. Public Medicine Availability &amp;
            Pricing Transparency Directory.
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

      {/* Policy Modal */}
      {policyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-[#0F2922] rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-emerald-950/15">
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
                    {pharmacy.name} operates this public portal strictly as a regulatory
                    transparency and medicine availability directory in line with UPFSDA directions
                    ({licence.circularReference}).
                  </p>
                  <p>
                    Enquiry details submitted via the Contact page are used solely to respond to
                    your medicine availability or pharmacist counselling request. No online payment
                    or prescription checkout data is collected on this portal.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All Schedule H and Schedule H1 medicines listed in the inventory directory are
                    dispensed strictly at the licensed premises against a valid prescription issued
                    by a Registered Medical Practitioner (RMP).
                  </p>
                  <p>
                    PTR (Price to Retail), PTC (Price to Consumer), and MRP figures are updated
                    weekly alongside physical stock reconciliation. Difference between PTR and PTC
                    reflects procurement cost vs patient billing price prior to operational costs
                    and applicable taxes.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
