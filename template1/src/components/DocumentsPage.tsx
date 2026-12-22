import React, { useState } from 'react';
import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Lock,
  Printer,
  ShieldCheck,
  UploadCloud,
  UserCheck,
  X,
} from 'lucide-react';
import { LicenceInfo, PharmacyInfo, RegulatoryDocumentItem } from '../types/pharmacy';

interface DocumentsPageProps {
  licence: LicenceInfo;
  pharmacy: PharmacyInfo;
  onOpenAdminDocuments: () => void;
}

export const DocumentsPage: React.FC<DocumentsPageProps> = ({
  licence,
  pharmacy,
  onOpenAdminDocuments,
}) => {
  const [selectedDoc, setSelectedDoc] = useState<RegulatoryDocumentItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'All' | RegulatoryDocumentItem['category']>('All');

  const categories: Array<'All' | RegulatoryDocumentItem['category']> = [
    'All',
    'Drug Licence',
    'Pharmacist Registration',
    'Tax & Food Safety',
    'Premises & SOP',
  ];

  const visibleDocs =
    categoryFilter === 'All'
      ? licence.documents
      : licence.documents.filter((d) => d.category === categoryFilter);

  const handleDownloadDoc = (doc: RegulatoryDocumentItem) => {
    if (doc.fileUrl) {
      const link = document.createElement('a');
      link.href = doc.fileUrl;
      link.download = doc.fileName || `${doc.title.replace(/\s+/g, '_')}.pdf`;
      link.click();
      return;
    }

    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${doc.title} - ${pharmacy.name}</title>
<style>
  body { font-family: Arial, sans-serif; color: #0A2540; max-width: 760px; margin: 40px auto; padding: 32px; border: 2px solid #0A2540; border-radius: 14px; }
  h1 { margin: 0 0 6px; font-size: 22px; }
  .sub { color: #0D9488; font-weight: bold; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 24px; }
  table { width: 100%; border-collapse: collapse; margin-top: 14px; }
  td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; vertical-align: top; }
  td.label { font-weight: bold; width: 36%; color: #334155; }
</style>
</head>
<body>
  <h1>${doc.title}</h1>
  <div class="sub">${pharmacy.name} • Public Regulatory Record</div>
  <table>
    <tr><td class="label">Category</td><td>${doc.category}</td></tr>
    <tr><td class="label">Reference / Licence No.</td><td>${doc.referenceNumber}</td></tr>
    <tr><td class="label">Licence Holder</td><td>${licence.licenceHolderName}</td></tr>
    <tr><td class="label">Issuing Authority</td><td>${doc.issuingAuthority}</td></tr>
    <tr><td class="label">Valid Upto</td><td>${doc.validUpto}</td></tr>
    <tr><td class="label">Registered Pharmacist</td><td>${licence.registeredPharmacistName} (${licence.registeredPharmacistRegNo})</td></tr>
    <tr><td class="label">Premises Address</td><td>${licence.licensedPremisesAddress}</td></tr>
    <tr><td class="label">Notes</td><td>${doc.description}</td></tr>
  </table>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.replace(/\s+/g, '_')}_Record.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F5F9FC] min-h-[80vh]">
      {/* Page Header */}
      <section className="bg-[#0A2540] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#2DD4BF] text-xs font-semibold uppercase tracking-wider mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                Regulatory &amp; Compliance Vault
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
                Pharmacy Licences &amp; Submitted Documents
              </h1>
              <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                Publicly accessible drug licences, pharmacist registration records, tax &amp; food
                safety certificates, and store compliance documents maintained under Indian pharmacy
                regulations.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenAdminDocuments}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 shadow-md"
            >
              <UploadCloud className="w-4 h-4" />
              Submit / Upload Documents (Owner Admin)
            </button>
          </div>
        </div>
      </section>

      {/* Core Statutory Summary Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Drug Licence (Form 20)
            </div>
            <div className="font-mono-code text-base font-bold text-[#0A2540] mt-1">
              {licence.drugLicenceForm20}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Drug Licence (Form 21)
            </div>
            <div className="font-mono-code text-base font-bold text-[#0A2540] mt-1">
              {licence.drugLicenceForm21}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Registered Pharmacist
            </div>
            <div className="text-sm font-bold text-[#0A2540] mt-1">
              {licence.registeredPharmacistName}
            </div>
            <div className="font-mono-code text-xs text-[#0D9488]">
              {licence.registeredPharmacistRegNo}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Licence Validity
            </div>
            <div className="text-sm font-bold text-emerald-700 mt-1 flex items-center gap-1.5">
              <CalendarCheck className="w-4 h-4" />
              {licence.validFrom} – {licence.validUpto}
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Document Vault */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2540]">
              Submitted Regulatory Documents
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Click <strong>View</strong> to inspect a certificate or <strong>Download</strong> a
              copy for verification.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#0A2540] text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0D9488]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleDocs.map((doc) => {
            const isVerified = doc.status === 'Verified & Active';
            return (
              <div
                key={doc.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0D9488]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#EBF5FB] text-[#0A2540] text-[11px] font-semibold">
                      {doc.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        isVerified
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {isVerified ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {doc.fileUrl ? 'Scanned Copy Uploaded' : doc.status}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F9FC] border border-slate-200 flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5 text-[#0D9488]" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0A2540] leading-snug">
                        {doc.title}
                      </h3>
                      <div className="font-mono-code text-xs font-semibold text-[#0D9488] mt-1">
                        {doc.referenceNumber}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {doc.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-xs text-slate-500">
                    <div>
                      <span className="font-semibold text-slate-700">Authority:</span>{' '}
                      {doc.issuingAuthority}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Valid Upto:</span>{' '}
                      {doc.validUpto}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedDoc(doc)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-300 bg-white hover:bg-[#F5F9FC] text-[#0A2540] text-xs font-semibold cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#0D9488]" />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadDoc(doc)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Store Owner Onboarding Document Submission Checklist */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <Lock className="w-3.5 h-3.5" />
                For Pharmacy Store Owners
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0A2540]">
                Store Onboarding Document Checklist
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                When deploying this website for your retail pharmacy, upload these verified scanned
                documents in the Admin Dashboard so customers and physicians can verify compliance
                instantly.
              </p>
              <button
                type="button"
                onClick={onOpenAdminDocuments}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <UploadCloud className="w-4 h-4" />
                Open Document Uploader in Admin
              </button>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              {[
                {
                  icon: FileCheck2,
                  title: 'Form 20 & Form 21 Drug Licences',
                  note: 'PDF or high-res scan showing premises address & validity',
                },
                {
                  icon: UserCheck,
                  title: 'State Pharmacy Council Certificate',
                  note: 'Registered pharmacist certificate & renewal receipt',
                },
                {
                  icon: Building2,
                  title: 'Licensed Premises & GST / FSSAI',
                  note: 'Trade licence, GSTIN, and FSSAI certificate for supplements',
                },
                {
                  icon: ShieldCheck,
                  title: 'Cold-Chain & Store Photographs',
                  note: 'Storefront, dispensing counter, and 2°C–8°C fridge photos',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#F5F9FC] border border-slate-200/80 flex items-start gap-3"
                  >
                    <Icon className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#0A2540]">{item.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{item.note}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Document Viewer Modal */}
      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2540]/65 backdrop-blur-sm"
          onClick={() => setSelectedDoc(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#F5F9FC] border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-lg text-[#0A2540]">
                  {selectedDoc.title}
                </h3>
                <p className="text-xs text-slate-500 font-mono-code">
                  Ref: {selectedDoc.referenceNumber}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300 text-xs font-semibold text-[#0A2540] hover:bg-white cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-[#0A2540] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto bg-slate-50">
              {selectedDoc.fileUrl ? (
                selectedDoc.fileUrl.startsWith('data:application/pdf') ? (
                  <iframe
                    src={selectedDoc.fileUrl}
                    title={selectedDoc.title}
                    className="w-full h-[540px] rounded-xl border border-slate-200 bg-white"
                  />
                ) : (
                  <img
                    src={selectedDoc.fileUrl}
                    alt={selectedDoc.title}
                    className="w-full rounded-xl border border-slate-200 shadow-sm bg-white"
                  />
                )
              ) : (
                <div className="bg-white border-2 border-[#0A2540] rounded-2xl p-6 sm:p-10 space-y-6">
                  <div className="flex items-start justify-between border-b-2 border-slate-200 pb-4">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
                        {selectedDoc.issuingAuthority}
                      </div>
                      <h4 className="font-display text-2xl font-extrabold text-[#0A2540] mt-1">
                        {selectedDoc.title}
                      </h4>
                    </div>
                    <ShieldCheck className="w-10 h-10 text-[#0D9488] shrink-0" />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block">Establishment</span>
                      <span className="font-bold text-[#0A2540]">{pharmacy.name}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Licence Holder</span>
                      <span className="font-bold text-[#0A2540]">{licence.licenceHolderName}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Reference Number</span>
                      <span className="font-mono-code font-bold text-[#0A2540]">
                        {selectedDoc.referenceNumber}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Valid Upto</span>
                      <span className="font-semibold text-[#0D9488]">{selectedDoc.validUpto}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F5F9FC] text-xs text-slate-700 space-y-1">
                    <div className="font-bold">Licensed Premises Address:</div>
                    <div>{licence.licensedPremisesAddress}</div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{selectedDoc.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
