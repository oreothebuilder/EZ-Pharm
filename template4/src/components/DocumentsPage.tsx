import React, { useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Building2,
  CalendarCheck,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Printer,
  QrCode,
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
  const [categoryFilter, setCategoryFilter] = useState<'All' | RegulatoryDocumentItem['category']>(
    'All'
  );
  const qrRef = useRef<HTMLDivElement | null>(null);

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

  const qrUrl = pharmacy.publicPortalUrl || window.location.href;

  const handleDownloadQr = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pharmacy.shortName.replace(/\s+/g, '_')}_Counter_QR.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadDoc = (doc: RegulatoryDocumentItem) => {
    if (doc.fileUrl) {
      const link = document.createElement('a');
      link.href = doc.fileUrl;
      link.download = doc.fileName || `${doc.title.replace(/\s+/g, '_')}.pdf`;
      link.click();
      return;
    }

    const html = `<!doctype html>
<html><head><meta charset="utf-8" /><title>${doc.title}</title>
<style>body{font-family:Arial,sans-serif;color:#182426;max-width:740px;margin:40px auto;padding:32px;border:2px solid #182426;border-radius:12px}table{width:100%;border-collapse:collapse;margin-top:16px}td{padding:10px;border-bottom:1px solid #d6d3cd;font-size:14px}</style>
</head><body>
<h2>${doc.title}</h2>
<p><strong>${pharmacy.name}</strong> • UPFSDA Circular ${licence.circularReference}</p>
<table>
<tr><td><strong>Category</strong></td><td>${doc.category}</td></tr>
<tr><td><strong>Reference No.</strong></td><td>${doc.referenceNumber}</td></tr>
<tr><td><strong>Licence Holder</strong></td><td>${licence.licenceHolderName}</td></tr>
<tr><td><strong>Issuing Authority</strong></td><td>${doc.issuingAuthority}</td></tr>
<tr><td><strong>Valid Upto</strong></td><td>${doc.validUpto}</td></tr>
<tr><td><strong>Registered Pharmacist</strong></td><td>${licence.registeredPharmacistName} (${licence.registeredPharmacistRegNo})</td></tr>
<tr><td><strong>Premises</strong></td><td>${licence.licensedPremisesAddress}</td></tr>
</table></body></html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.replace(/\s+/g, '_')}_Record.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-2xl bg-[#182426] text-[#FAF8F4] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 no-print">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-amber-200 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              UPFSDA Public Regulatory Disclosure
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold">
              Pharmacy Licences &amp; Counter QR Placard
            </h1>
            <p className="text-stone-300 text-sm sm:text-base">
              Verified Form 20 &amp; 21 drug licences, appointed pharmacist registration, and
              printable counter QR placard for Prayagraj customers.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAdminDocuments}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] hover:bg-teal-600 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
          >
            <UploadCloud className="w-4 h-4" />
            Manage / Upload Documents
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-300 p-6 sm:p-8 space-y-5 no-print">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#182426]">
                Statutory Licence Information Card
              </h2>
              <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
                Active
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#FAF8F4] border border-stone-200 space-y-1">
                <div className="text-stone-500 font-semibold flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#0F766E]" />
                  Drug Licence Numbers
                </div>
                <div className="font-mono-tabular font-bold">Form 20: {licence.drugLicenceForm20}</div>
                <div className="font-mono-tabular font-bold">Form 21: {licence.drugLicenceForm21}</div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F4] border border-stone-200 space-y-1">
                <div className="text-stone-500 font-semibold flex items-center gap-1.5">
                  <CalendarCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                  Validity &amp; Authority
                </div>
                <div className="font-bold">
                  {licence.validFrom} – {licence.validUpto}
                </div>
                <div className="text-stone-600">{licence.issuingAuthority}</div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F4] border border-stone-200 space-y-1">
                <div className="text-stone-500 font-semibold flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                  Licence Holder &amp; Pharmacist
                </div>
                <div className="font-bold">{licence.licenceHolderName}</div>
                <div className="text-stone-600">
                  {licence.registeredPharmacistName} ({licence.registeredPharmacistRegNo})
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F4] border border-stone-200 space-y-1">
                <div className="text-stone-500 font-semibold flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#0F766E]" />
                  Licensed Premises
                </div>
                <div className="leading-relaxed">{licence.licensedPremisesAddress}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border-2 border-[#182426] p-6 sm:p-8 flex flex-col justify-between text-center">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-100 text-amber-900 text-[11px] font-bold uppercase">
                <QrCode className="w-3.5 h-3.5" />
                Counter QR Placard
              </div>
              <h3 className="font-serif-editorial text-xl font-bold text-[#182426]">
                Scan for Live Stock &amp; Licences
              </h3>
              <div
                ref={qrRef}
                className="mx-auto my-3 inline-flex p-4 rounded-xl bg-white border border-stone-300"
              >
                <QRCodeSVG value={qrUrl} size={156} fgColor="#182426" bgColor="#FFFFFF" />
              </div>
              <div className="text-[11px] font-mono-tabular text-stone-600 break-all bg-[#F1EDE4] px-3 py-1.5 rounded">
                {qrUrl}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-2 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#182426] text-white text-xs font-semibold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Placard
              </button>
              <button
                type="button"
                onClick={handleDownloadQr}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F1EDE4] text-[#182426] text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download SVG
              </button>
            </div>
          </div>
        </div>

        <section className="space-y-5 no-print">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#182426]">
              Submitted Regulatory Documents ({visibleDocs.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#182426] text-white'
                      : 'bg-white border border-stone-300 text-[#182426]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleDocs.map((doc) => (
              <div
                key={doc.id}
                className="rounded-xl bg-white border border-stone-300 p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-teal-50 text-[#0F766E] text-[11px] font-semibold">
                      {doc.category}
                    </span>
                    <FileText className="w-4 h-4 text-[#0F766E]" />
                  </div>
                  <h3 className="font-serif-editorial font-bold text-base text-[#182426]">
                    {doc.title}
                  </h3>
                  <div className="text-xs font-mono-tabular text-stone-600">
                    {doc.referenceNumber}
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">{doc.description}</p>
                </div>
                <div className="pt-3 border-t border-stone-200 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDoc(doc)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#F1EDE4] text-[#182426] text-xs font-semibold cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadDoc(doc)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#182426] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 no-print"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F4] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-stone-300 space-y-5"
          >
            <div className="flex items-start justify-between border-b border-stone-300 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  {selectedDoc.category}
                </span>
                <h3 className="font-serif-editorial text-xl font-bold mt-1">{selectedDoc.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="p-1.5 rounded-lg hover:bg-stone-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {selectedDoc.fileUrl && selectedDoc.fileUrl.startsWith('data:image') && (
              <img
                src={selectedDoc.fileUrl}
                alt={selectedDoc.title}
                className="w-full max-h-64 object-contain rounded-xl border border-stone-300"
              />
            )}
            <div className="space-y-2 text-xs bg-white p-4 rounded-xl border border-stone-200">
              <div className="flex justify-between">
                <span className="text-stone-500">Reference</span>
                <span className="font-mono-tabular font-bold">{selectedDoc.referenceNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Authority</span>
                <span className="font-semibold text-right">{selectedDoc.issuingAuthority}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Valid Upto</span>
                <span className="font-semibold">{selectedDoc.validUpto}</span>
              </div>
            </div>
            <p className="text-sm text-stone-700">{selectedDoc.description}</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => handleDownloadDoc(selectedDoc)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#182426] text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Official Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
