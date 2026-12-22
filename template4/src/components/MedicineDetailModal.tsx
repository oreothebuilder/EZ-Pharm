import React from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Factory,
  MessageCircle,
  Package,
  PhoneCall,
  ShieldAlert,
  Snowflake,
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

  const savings = Math.max(0, medicine.mrp - medicine.ptc);
  const whatsappMsg = encodeURIComponent(
    `Namaste ${pharmacy.shortName}, I saw "${medicine.name}" (Batch ${medicine.batchNumber}, PTC ₹${medicine.ptc.toFixed(2)}) on your directory. Please confirm availability.`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#182426]/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={medicine.name}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF8F4] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-300"
      >
        <div className="bg-[#182426] text-[#FAF8F4] px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-teal-700 text-white text-[11px] font-semibold">
                {medicine.category}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-white/15 text-amber-200 text-[11px] font-semibold">
                {medicine.schedule}
              </span>
              {medicine.coldChain && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-200 text-[11px] font-semibold">
                  <Snowflake className="w-3 h-3" />
                  2°C–8°C Cold-Chain
                </span>
              )}
            </div>
            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold">
              {medicine.name}
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm mt-1">
              Generic: <strong className="text-white">{medicine.genericName}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-white border border-stone-200">
              <div className="text-[11px] text-stone-500">Stock Status</div>
              <div
                className={`mt-1 inline-flex items-center gap-1 text-xs font-bold ${
                  medicine.stockStatus === 'In Stock'
                    ? 'text-teal-700'
                    : medicine.stockStatus === 'Low Stock'
                      ? 'text-amber-700'
                      : 'text-rose-700'
                }`}
              >
                {medicine.stockStatus === 'In Stock' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5" />
                )}
                {medicine.stockStatus} ({medicine.availableUnits})
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-stone-200">
              <div className="text-[11px] text-stone-500">Batch Number</div>
              <div className="mt-1 text-xs font-bold font-mono-tabular">
                {medicine.batchNumber}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-stone-200">
              <div className="text-[11px] text-stone-500">Expiry Date</div>
              <div className="mt-1 inline-flex items-center gap-1 text-xs font-bold font-mono-tabular">
                <Calendar className="w-3.5 h-3.5 text-[#0F766E]" />
                {medicine.expiryDate}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-stone-200">
              <div className="text-[11px] text-stone-500">Pack Size</div>
              <div className="mt-1 text-xs font-semibold truncate">{medicine.packSize}</div>
            </div>
          </div>

          <div className="rounded-xl border border-stone-300 bg-white p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-amber-900">
                UPFSDA PTR / PTC / MRP Disclosure
              </span>
              <span className="font-mono-tabular text-stone-500">
                Audited: {medicine.lastUpdated}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-[#FAF8F4] border border-stone-200">
                <div className="text-[11px] text-stone-500 font-semibold">PTR (Procurement)</div>
                <div className="text-lg font-bold font-mono-tabular text-[#182426]">
                  ₹{medicine.ptr.toFixed(2)}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-teal-50 border-2 border-[#0F766E]">
                <div className="text-[11px] text-[#0F766E] font-bold">PTC (Patient Price)</div>
                <div className="text-lg font-bold font-mono-tabular text-[#0F766E]">
                  ₹{medicine.ptc.toFixed(2)}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF8F4] border border-stone-200">
                <div className="text-[11px] text-stone-500 font-semibold">MRP (Printed)</div>
                <div className="text-lg font-bold font-mono-tabular text-stone-600">
                  ₹{medicine.mrp.toFixed(2)}
                </div>
              </div>
            </div>

            {savings > 0 && (
              <div className="text-xs font-semibold text-teal-800">
                Patient pays ₹{savings.toFixed(2)} below printed MRP.
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-white border border-stone-200 flex items-start gap-2.5">
              <Factory className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
              <div>
                <div className="text-stone-500">Brand &amp; Manufacturer</div>
                <div className="font-semibold mt-0.5">
                  {medicine.brandName} — {medicine.manufacturer}
                </div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-stone-200 flex items-start gap-2.5">
              <Package className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
              <div>
                <div className="text-stone-500">Storage</div>
                <div className="font-semibold mt-0.5">{medicine.storageNote}</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 flex items-start gap-2.5 text-xs text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Public Availability Directory Only:</strong> {medicine.schedule} medicines are
              not sold online and require in-person prescription verification by our registered
              pharmacist.
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-xs font-semibold hover:bg-stone-100"
            >
              <PhoneCall className="w-4 h-4 text-[#0F766E]" />
              Call Counter
            </a>
            <a
              href={`https://wa.me/${pharmacy.whatsappNumber}?text=${whatsappMsg}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5D57] text-white text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Confirm on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
