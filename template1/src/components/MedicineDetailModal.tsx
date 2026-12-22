import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  MessageCircle,
  Package,
  Phone,
  ShieldAlert,
  Thermometer,
  X,
} from 'lucide-react';
import { MedicineRecord, PharmacyInfo } from '../types/pharmacy';

interface MedicineDetailModalProps {
  medicine: MedicineRecord | null;
  pharmacy: PharmacyInfo;
  onClose: () => void;
}

export const MedicineDetailModal: React.FC<MedicineDetailModalProps> = ({
  medicine,
  pharmacy,
  onClose,
}) => {
  if (!medicine) return null;

  const whatsappText = encodeURIComponent(
    `Hello ${pharmacy.name}, I checked your online stock directory and would like to enquire about counter availability for:\n• ${medicine.medicineName} (${medicine.packSize})\n• Brand: ${medicine.brandName}\n${
      medicine.requiresPrescription
        ? 'I will bring a valid doctor prescription to the counter.'
        : ''
    }`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2540]/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="medicine-modal-title"
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#F5F9FC] border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E0F2FE] text-[#0A2540]">
                {medicine.category}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  medicine.stockStatus === 'In Stock'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : medicine.stockStatus === 'Low Stock'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {medicine.stockStatus === 'In Stock' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5" />
                )}
                {medicine.stockStatus}
              </span>
            </div>
            <h3
              id="medicine-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0A2540]"
            >
              {medicine.medicineName}
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Generic: <span className="font-medium text-[#0A2540]">{medicine.genericName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close medicine details"
            className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-[#0A2540] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 overflow-y-auto">
          {/* Key Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F5F9FC] border border-slate-200/70">
              <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                Brand Name
              </div>
              <div className="text-sm font-bold text-[#0A2540] mt-1">{medicine.brandName}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F5F9FC] border border-slate-200/70">
              <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                Manufacturer
              </div>
              <div className="text-sm font-semibold text-[#0A2540] mt-1 truncate" title={medicine.manufacturer}>
                {medicine.manufacturer}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F5F9FC] border border-slate-200/70 col-span-2 sm:col-span-1">
              <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                Pack Size
              </div>
              <div className="text-sm font-semibold text-[#0A2540] mt-1 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#0D9488]" />
                {medicine.packSize}
              </div>
            </div>
          </div>

          {/* Pricing Block: MRP / PTR / PTC */}
          <div className="rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4 bg-white">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                MRP (Incl. of all taxes)
              </div>
              <div className="font-display text-2xl font-bold text-[#0A2540] mt-0.5">
                ₹{medicine.mrp.toFixed(2)}
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase">
                  PTR (Ref.)
                </div>
                <div className="font-mono-code text-sm font-semibold text-slate-700">
                  {medicine.ptr !== null ? `₹${medicine.ptr.toFixed(2)}` : 'N/A'}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase">
                  PTC (Ref.)
                </div>
                <div className="font-mono-code text-sm font-semibold text-slate-700">
                  {medicine.ptc !== null ? `₹${medicine.ptc.toFixed(2)}` : 'N/A'}
                </div>
              </div>
            </div>
          </div>

          {/* Description & Storage */}
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">{medicine.description}</p>
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F9FC] text-[#0A2540] border border-slate-200">
                <Thermometer className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>Storage: {medicine.storageCondition}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F9FC] text-[#0A2540] border border-slate-200">
                <FileCheck2 className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>Status: {medicine.stockQuantityLabel}</span>
              </div>
            </div>
          </div>

          {/* Important Regulatory Notice (No Online Rx Sale) */}
          <div
            className={`rounded-2xl p-4 border flex items-start gap-3 ${
              medicine.requiresPrescription
                ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                : 'bg-teal-50/70 border-teal-200 text-[#0A2540]'
            }`}
          >
            <ShieldAlert
              className={`w-5 h-5 shrink-0 mt-0.5 ${
                medicine.requiresPrescription ? 'text-amber-600' : 'text-[#0D9488]'
              }`}
            />
            <div className="text-xs leading-relaxed">
              <div className="font-bold uppercase tracking-wide mb-0.5">
                {medicine.scheduleType} — Public Directory Notice
              </div>
              {medicine.requiresPrescription ? (
                <span>
                  This is a prescription medicine and cannot be purchased online. It is dispensed
                  strictly at our licensed pharmacy counter upon physical verification of a valid
                  registered medical practitioner&apos;s prescription by our pharmacist.
                </span>
              ) : (
                <span>
                  Available as an OTC / healthcare essential at our pharmacy counter. Our registered
                  pharmacist is available to assist with dosage and usage guidance.
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#F5F9FC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Last verified: <span className="font-medium text-slate-700">{medicine.updatedAt}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-[#0A2540] text-xs font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#0D9488]" />
              Call Counter
            </a>
            <a
              href={`https://wa.me/${pharmacy.whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Enquire Availability on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
