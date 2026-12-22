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
import { TiltCard3D } from './Motion3D';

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
<html>
<head><meta charset="utf-8" /><title>${doc.title}</title>
<style>body{font-family:Arial,sans-serif;color:#0B1120;max-width:740px;margin:40px auto;padding:32px;border:2px solid #0B1120;border-radius:14px}table{width:100%;border-collapse:collapse;margin-top:16px}td{padding:10px;border-bottom:1px solid #e2e8f0;font-size:14px}</style>
</head>
<body>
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
</table>
</body></html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.replace(/\s+/g, '_')}_Record.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F8FAFC] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#0B1120] via-slate-900 to-indigo-950 text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 no-print">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-200 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              UPFSDA Regulatory &amp; QR Disclosure
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              Licences &amp; Counter QR Vault
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Verified Form 20 &amp; 21 drug licences, appointed pharmacist registration, premises
              details, and scannable counter QR placard.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdminDocuments}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
          >
            <UploadCloud className="w-4 h-4" />
            Manage Documents
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5 no-print">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1120]">
                Statutory Licence Details
              </h2>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                Active
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="text-slate-500 font-semibold flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-indigo-600" />
                  Drug Licences
                </div>
                <div className="font-mono-tabular font-bold text-[#0B1120]">
                  Form 20: {licence.drugLicenceForm20}
                </div>
                <div className="font-mono-tabular font-bold text-[#0B1120]">
                  Form 21: {licence.drugLicenceForm21}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="text-slate-500 font-semibold flex items-center gap-1.5">
                  <CalendarCheck className="w-3.5 h-3.5 text-indigo-600" />
                  Validity &amp; Authority
                </div>
                <div className="font-bold text-[#0B1120]">
                  {licence.validFrom} – {licence.validUpto}
                </div>
                <div className="text-slate-600">{licence.issuingAuthority}</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="text-slate-500 font-semibold flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-indigo-600" />
                  Licence Holder &amp; Pharmacist
                </div>
                <div className="font-bold text-[#0B1120]">{licence.licenceHolderName}</div>
                <div className="text-slate-600">
                  {licence.registeredPharmacistName} ({licence.registeredPharmacistRegNo})
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="text-slate-500 font-semibold flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                  Licensed Premises
                </div>
                <div className="text-[#0B1120] leading-relaxed">
                  {licence.licensedPremisesAddress}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <TiltCard3D intensity={7} className="rounded-3xl h-full">
              <div className="h-full rounded-3xl bg-white border-2 border-[#0B1120] p-6 sm:p-8 flex flex-col justify-between text-center shadow-lg">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold uppercase tracking-wider">
                    <QrCode className="w-3.5 h-3.5" />
                    Counter QR Placard
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B1120]">
                    Scan for Live Stock &amp; PTR/PTC
                  </h3>
                  <div
                    ref={qrRef}
                    className="mx-auto my-3 inline-flex p-4 rounded-2xl bg-white border border-slate-200 shadow-sm"
                  >
                    <QRCodeSVG value={qrUrl} size={158} fgColor="#0B1120" bgColor="#FFFFFF" />
                  </div>
                  <div className="text-[11px] font-mono-tabular text-slate-500 break-all bg-slate-100 px-3 py-1.5 rounded-lg">
                    {qrUrl}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap justify-center gap-2 no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1120] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Placard
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadQr}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 text-[#0B1120] text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download SVG
                  </button>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>

        {/* Submitted Documents */}
        <section className="space-y-5 no-print">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#0B1120]">
              Regulatory Documents ({visibleDocs.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#0B1120] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-indigo-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleDocs.map((doc) => (
              <TiltCard3D key={doc.id} intensity={6} className="rounded-2xl h-full">
                <div className="h-full rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold">
                        {doc.category}
                      </span>
                      <FileText className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0B1120]">
                      {doc.title}
                    </h3>
                    <div className="text-xs font-mono-tabular text-slate-600">
                      {doc.referenceNumber}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{doc.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDoc(doc)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-[#0B1120] text-xs font-semibold cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadDoc(doc)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B1120] hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </div>
                </div>
              </TiltCard3D>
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
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {selectedDoc.category}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0B1120] mt-1">
                  {selectedDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {selectedDoc.fileUrl && selectedDoc.fileUrl.startsWith('data:image') && (
              <img
                src={selectedDoc.fileUrl}
                alt={selectedDoc.title}
                className="w-full max-h-64 object-contain rounded-xl border border-slate-200"
              />
            )}
            <div className="space-y-2 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Reference</span>
                <span className="font-mono-tabular font-bold">{selectedDoc.referenceNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Authority</span>
                <span className="font-semibold text-right">{selectedDoc.issuingAuthority}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Valid Upto</span>
                <span className="font-semibold">{selectedDoc.validUpto}</span>
              </div>
            </div>
            <p className="text-sm text-slate-600">{selectedDoc.description}</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => handleDownloadDoc(selectedDoc)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1120] text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
