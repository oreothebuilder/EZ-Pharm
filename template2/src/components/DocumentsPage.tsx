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
  const qrWrapperRef = useRef<HTMLDivElement | null>(null);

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

  const qrTargetUrl = pharmacy.publicPortalUrl || window.location.href;

  const handleDownloadQrSvg = () => {
    const svg = qrWrapperRef.current?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pharmacy.shortName.replace(/\s+/g, '_')}_UPFSDA_Counter_QR.svg`;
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
<head>
<meta charset="utf-8" />
<title>${doc.title} - ${pharmacy.name}</title>
<style>
  body { font-family: Arial, sans-serif; color: #0F2922; max-width: 760px; margin: 40px auto; padding: 32px; border: 2px solid #0F2922; border-radius: 14px; }
  h1 { margin: 0 0 6px; font-size: 22px; }
  .sub { color: #059669; font-weight: bold; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 24px; }
  table { width: 100%; border-collapse: collapse; margin-top: 14px; }
  td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; vertical-align: top; }
  td.label { font-weight: bold; width: 36%; color: #334155; }
</style>
</head>
<body>
  <h1>${doc.title}</h1>
  <div class="sub">${pharmacy.name} • UPFSDA Circular ${licence.circularReference} Public Record</div>
  <table>
    <tr><td class="label">Category</td><td>${doc.category}</td></tr>
    <tr><td class="label">Reference / Licence No.</td><td>${doc.referenceNumber}</td></tr>
    <tr><td class="label">Licence Holder</td><td>${licence.licenceHolderName}</td></tr>
    <tr><td class="label">Issuing Authority</td><td>${doc.issuingAuthority}</td></tr>
    <tr><td class="label">Valid Upto</td><td>${doc.validUpto}</td></tr>
    <tr><td class="label">Registered Pharmacist</td><td>${licence.registeredPharmacistName} (${licence.registeredPharmacistRegNo})</td></tr>
    <tr><td class="label">Licensed Premises</td><td>${licence.licensedPremisesAddress}</td></tr>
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
    <div className="bg-[#FAFBF9] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="rounded-3xl bg-[#0F2922] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 no-print">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              UPFSDA Public Regulatory Disclosure • {licence.circularReference}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
              Pharmacy Licences &amp; Counter QR Placard
            </h1>
            <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
              Publicly accessible drug licences, appointed pharmacist registration, premises
              verification, and a printable counter QR code as mandated for Uttar Pradesh retail
              and hospital pharmacies.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdminDocuments}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            <UploadCloud className="w-4 h-4" />
            Manage / Upload Documents
          </button>
        </div>

        {/* Statutory Card + Printable Counter QR Placard */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Statutory Details Grid */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-emerald-950/10 p-6 sm:p-8 space-y-5 no-print">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2922]">
                Statutory Licence Information Card
              </h2>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                Active &amp; Verified
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10 space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5 font-semibold">
                  <FileCheck2 className="w-3.5 h-3.5 text-emerald-700" />
                  Drug Licence Numbers
                </div>
                <div className="font-mono-tabular font-bold text-[#0F2922]">
                  Form 20: {licence.drugLicenceForm20}
                </div>
                <div className="font-mono-tabular font-bold text-[#0F2922]">
                  Form 21: {licence.drugLicenceForm21}
                </div>
                <div className="font-mono-tabular text-slate-600">
                  In-Patient: {licence.hospitalDispensingPermit}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10 space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5 font-semibold">
                  <CalendarCheck className="w-3.5 h-3.5 text-emerald-700" />
                  Validity &amp; Authority
                </div>
                <div className="font-bold text-[#0F2922]">
                  {licence.validFrom} – {licence.validUpto}
                </div>
                <div className="text-slate-600 leading-snug">{licence.issuingAuthority}</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10 space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5 font-semibold">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                  Licence Holder &amp; Pharmacist
                </div>
                <div className="font-bold text-[#0F2922]">{licence.licenceHolderName}</div>
                <div className="text-slate-600">
                  Pharmacist: {licence.registeredPharmacistName} (
                  <span className="font-mono-tabular">{licence.registeredPharmacistRegNo}</span>)
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10 space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5 font-semibold">
                  <Building2 className="w-3.5 h-3.5 text-emerald-700" />
                  Licensed Premises Address
                </div>
                <div className="font-medium text-[#0F2922] leading-relaxed">
                  {licence.licensedPremisesAddress}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-950 leading-relaxed">
              <strong>Tax &amp; Food Safety Identifiers:</strong> GSTIN{' '}
              <span className="font-mono-tabular font-semibold">{licence.gstNumber}</span> • FSSAI{' '}
              <span className="font-mono-tabular font-semibold">{licence.fssaiNumber}</span>.
              Compliant with Drugs (Prices Control) Order, 2013 &amp; UPFSDA Circular{' '}
              {licence.circularReference}.
            </div>
          </div>

          {/* Printable Counter QR Code Placard */}
          <div className="lg:col-span-5 rounded-3xl bg-white border-2 border-[#0F2922] p-6 sm:p-8 flex flex-col justify-between print-only-card">
            <div className="space-y-3 text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-bold uppercase tracking-wider">
                <QrCode className="w-3.5 h-3.5" />
                Counter Display QR Placard
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F2922]">
                Scan for Live Stock, PTR/PTC &amp; Licences
              </h3>
              <p className="text-xs text-slate-600">
                Display this placard prominently at the billing counter per UPFSDA public
                accessibility directions.
              </p>

              <div
                ref={qrWrapperRef}
                className="mx-auto my-4 inline-flex p-4 rounded-2xl bg-white border border-emerald-950/15 shadow-sm"
              >
                <QRCodeSVG
                  value={qrTargetUrl}
                  size={164}
                  fgColor="#0F2922"
                  bgColor="#FFFFFF"
                  level="M"
                />
              </div>

              <div className="text-[11px] font-mono-tabular text-slate-600 break-all bg-[#F1F6F4] px-3 py-1.5 rounded-lg">
                {qrTargetUrl}
              </div>
              <div className="text-xs font-semibold text-[#0F2922]">
                {pharmacy.name} • Lic. {licence.drugLicenceForm20}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Counter Placard
              </button>
              <button
                type="button"
                onClick={handleDownloadQrSvg}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F1F6F4] hover:bg-emerald-50 text-[#0F2922] border border-emerald-950/15 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download QR SVG
              </button>
            </div>
          </div>
        </div>

        {/* Document Filter & List */}
        <section className="space-y-5 no-print">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#0F2922]">
              Submitted Regulatory Certificates ({visibleDocs.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#0F2922] text-white'
                      : 'bg-white border border-emerald-950/10 text-[#0F2922] hover:bg-emerald-50'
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
                className="rounded-2xl bg-white border border-emerald-950/10 p-5 flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold">
                      {doc.category}
                    </span>
                    <FileText className="w-4 h-4 text-emerald-700" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F2922]">{doc.title}</h3>
                  <div className="text-xs font-mono-tabular text-slate-600">
                    Ref: {doc.referenceNumber}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{doc.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Valid: {doc.validUpto}</span>
                    <span>Updated: {doc.uploadedAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDoc(doc)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F1F6F4] hover:bg-emerald-50 text-[#0F2922] text-xs font-semibold cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadDoc(doc)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F2922] hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Document Preview Modal */}
      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 no-print"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-emerald-950/15 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {selectedDoc.category}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F2922] mt-1">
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
                className="w-full max-h-64 object-contain rounded-xl border border-slate-200 bg-slate-50"
              />
            )}

            <div className="space-y-2 text-xs bg-[#FAFBF9] p-4 rounded-2xl border border-emerald-950/10">
              <div className="flex justify-between gap-2 py-1 border-b border-slate-200/70">
                <span className="text-slate-500">Reference Number</span>
                <span className="font-mono-tabular font-bold text-[#0F2922]">
                  {selectedDoc.referenceNumber}
                </span>
              </div>
              <div className="flex justify-between gap-2 py-1 border-b border-slate-200/70">
                <span className="text-slate-500">Issuing Authority</span>
                <span className="font-semibold text-[#0F2922] text-right">
                  {selectedDoc.issuingAuthority}
                </span>
              </div>
              <div className="flex justify-between gap-2 py-1 border-b border-slate-200/70">
                <span className="text-slate-500">Validity</span>
                <span className="font-semibold text-[#0F2922]">{selectedDoc.validUpto}</span>
              </div>
              <div className="flex justify-between gap-2 py-1">
                <span className="text-slate-500">Licensed Premises</span>
                <span className="font-medium text-[#0F2922] text-right max-w-[260px]">
                  {licence.licensedPremisesAddress}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{selectedDoc.description}</p>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => handleDownloadDoc(selectedDoc)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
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
