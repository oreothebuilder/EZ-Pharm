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

  const saving = Math.max(0, medicine.mrp - medicine.ptc);
  const whatsappMsg = encodeURIComponent(
    `Hello ${pharmacy.shortName}, checking 24×7 availability for "${medicine.name}" (Batch ${medicine.batchNumber}, PTC ₹${medicine.ptc.toFixed(2)}).`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={medicine.name}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
      >
        <div className="bg-[#0F172A] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-600/30 border border-blue-400/40 text-blue-200 text-[11px] font-semibold">
                {medicine.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white text-[11px] font-semibold">
                {medicine.schedule}
              </span>
              {medicine.coldChain && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 text-[11px] font-semibold">
                  <Snowflake className="w-3 h-3" />
                  2°C–8°C Cold-Chain
                </span>
              )}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold">{medicine.name}</h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Generic: <strong className="text-white">{medicine.genericName}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-[#F4F7FB] border border-slate-200">
              <div className="text-[11px] text-slate-500">Stock Status</div>
              <div
                className={`mt-1 inline-flex items-center gap-1 text-xs font-bold ${
                  medicine.stockStatus === 'In Stock'
                    ? 'text-emerald-600'
                    : medicine.stockStatus === 'Low Stock'
                      ? 'text-amber-600'
                      : 'text-rose-600'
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
            <div className="p-3 rounded-2xl bg-[#F4F7FB] border border-slate-200">
              <div className="text-[11px] text-slate-500">Batch ID</div>
              <div className="mt-1 text-xs font-bold font-mono-tabular">
                {medicine.batchNumber}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[#F4F7FB] border border-slate-200">
              <div className="text-[11px] text-slate-500">Expiry</div>
              <div className="mt-1 inline-flex items-center gap-1 text-xs font-bold font-mono-tabular">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                {medicine.expiryDate}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[#F4F7FB] border border-slate-200">
              <div className="text-[11px] text-slate-500">Pack Size</div>
              <div className="mt-1 text-xs font-semibold truncate">{medicine.packSize}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 sm:p-5 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-blue-900">
                UPFSDA Price Transparency (PTR / PTC / MRP)
              </span>
              <span className="font-mono-tabular text-slate-500">
                Audited {medicine.lastUpdated}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">PTR (Procurement)</div>
                <div className="text-lg font-bold font-mono-tabular text-[#0F172A]">
                  ₹{medicine.ptr.toFixed(2)}
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border-2 border-blue-600">
                <div className="text-[11px] text-blue-600 font-bold">PTC (Patient Price)</div>
                <div className="text-lg font-bold font-mono-tabular text-blue-600">
                  ₹{medicine.ptc.toFixed(2)}
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">MRP (Printed)</div>
                <div className="text-lg font-bold font-mono-tabular text-slate-500">
                  ₹{medicine.mrp.toFixed(2)}
                </div>
              </div>
            </div>

            {saving > 0 && (
              <div className="text-xs font-semibold text-emerald-700">
                Patient saves ₹{saving.toFixed(2)} below printed MRP.
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl border border-slate-200 flex items-start gap-2.5">
              <Factory className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-500">Brand &amp; Manufacturer</div>
                <div className="font-semibold mt-0.5">
                  {medicine.brandName} — {medicine.manufacturer}
                </div>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl border border-slate-200 flex items-start gap-2.5">
              <Package className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-500">Storage Protocol</div>
                <div className="font-semibold mt-0.5">{medicine.storageNote}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Prescription Verification Required:</strong> {medicine.schedule} medicines
              are not sold online and are dispensed at our 24×7 Noida counter against a valid
              RMP prescription.
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold hover:bg-slate-50"
            >
              <PhoneCall className="w-4 h-4 text-blue-600" />
              Call 24×7 Desk
            </a>
            <a
              href={`https://wa.me/${pharmacy.whatsappNumber}?text=${whatsappMsg}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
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
