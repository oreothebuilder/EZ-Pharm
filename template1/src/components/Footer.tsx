import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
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
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="bg-[#0A2540] text-white pt-14 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/15">
            {/* Brand + Short Description */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0D9488] flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
                  </svg>
                </div>
                <div>
                  <div className="font-display font-bold text-lg">{pharmacy.name}</div>
                  <div className="text-[11px] text-[#2DD4BF] uppercase tracking-wider font-semibold">
                    Est. {pharmacy.establishedYear} • {pharmacy.city}
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {pharmacy.shortDescription}
              </p>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2 space-y-2.5 text-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF] mb-3">
                Pages
              </div>
              {[
                { view: 'home' as ActiveView, label: 'Home' },
                { view: 'about' as ActiveView, label: 'About Us' },
                { view: 'medicines' as ActiveView, label: 'Medicines / Stock' },
                { view: 'pharmacist' as ActiveView, label: 'Our Pharmacist' },
                { view: 'documents' as ActiveView, label: 'Licences & Docs' },
                { view: 'contact' as ActiveView, label: 'Contact Us' },
              ].map((item) => (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onNavigateView(item.view)}
                  className="block text-slate-300 hover:text-white cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3 space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF] mb-3">
                Contact Information
              </div>
              <div>{pharmacy.addressLine1}</div>
              <div>
                {pharmacy.addressLine2}, {pharmacy.city} – {pharmacy.pincode}
              </div>
              <a
                href={pharmacy.phoneHref}
                className="block font-semibold text-white hover:text-[#2DD4BF]"
              >
                {pharmacy.phone}
              </a>
              <a href={`mailto:${pharmacy.email}`} className="block hover:text-white break-words">
                {pharmacy.email}
              </a>
              <div className="text-xs text-slate-400 pt-1">{pharmacy.weekdayHours}</div>
            </div>

            {/* Licence & Pharmacist Registration Details */}
            <div className="lg:col-span-3 space-y-2 text-xs text-slate-300">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF] mb-3">
                Regulatory &amp; Licence
              </div>
              <div>
                <span className="text-slate-400">Drug Licence (Form 20): </span>
                <span className="font-mono-code font-semibold text-white">
                  {licence.drugLicenceForm20}
                </span>
              </div>
              <div>
                <span className="text-slate-400">Drug Licence (Form 21): </span>
                <span className="font-mono-code font-semibold text-white">
                  {licence.drugLicenceForm21}
                </span>
              </div>
              <div className="pt-1">
                <span className="text-slate-400">Registered Pharmacist: </span>
                <span className="font-semibold text-white">
                  {leadPharmacist?.name ?? licence.registeredPharmacistName}
                </span>
              </div>
              <div>
                <span className="text-slate-400">Reg. No: </span>
                <span className="font-mono-code font-semibold text-[#2DD4BF]">
                  {leadPharmacist?.registrationNumber ?? licence.registeredPharmacistRegNo}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigateView('documents')}
                className="mt-2 inline-block text-[#2DD4BF] hover:underline font-semibold cursor-pointer"
              >
                View All Submitted Documents &rarr;
              </button>
            </div>
          </div>

          {/* Oversized Editorial Pharmacy Wordmark */}
          <div className="py-8 border-b border-white/10 overflow-hidden">
            <div className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[5.25rem] tracking-tight text-white/95 leading-none select-none">
              {pharmacy.name}
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              &copy; {new Date().getFullYear()} {pharmacy.name}. Licensed Indian Retail Pharmacy.
              All rights reserved.
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('admin')}
                className="hover:text-[#2DD4BF] transition-colors cursor-pointer"
              >
                Owner Admin
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2540]/65 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white text-[#0A2540] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#0D9488]" />
                <h3 className="font-display text-xl font-bold">
                  {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-2 rounded-full border border-slate-200 text-slate-500 hover:text-[#0A2540] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-600 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    <strong>{pharmacy.name}</strong> respects patient confidentiality and handles
                    all enquiry details submitted through this website in accordance with
                    applicable Indian data protection practices.
                  </p>
                  <p>
                    <strong>Information Collected:</strong> When you submit the general enquiry
                    form, we record your name, phone number, email (if provided), and enquiry note
                    solely to respond to stock or store-timing queries.
                  </p>
                  <p>
                    <strong>Prescription Privacy:</strong> We do not collect or process online
                    prescriptions or online payments on this website. Prescription verification
                    takes place strictly in person at our licensed pharmacy counter.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>Directory Purpose:</strong> This website is an informational medicine
                    availability and regulatory disclosure portal operated by{' '}
                    <strong>{pharmacy.name}</strong> (Drug Licences {licence.drugLicenceForm20} /{' '}
                    {licence.drugLicenceForm21}).
                  </p>
                  <p>
                    <strong>No Online Sale of Schedule H / H1 Medicines:</strong> Prescription
                    medicines listed in our stock directory cannot be ordered or purchased online.
                    Dispensing occurs exclusively at our licensed premises against a valid original
                    prescription verified by our registered pharmacist.
                  </p>
                  <p>
                    <strong>Pricing &amp; Availability:</strong> MRP, PTR, and PTC values are
                    indicative of current stock batches and are subject to statutory updates and
                    batch-level availability at the counter.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
