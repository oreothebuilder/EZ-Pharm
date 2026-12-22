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

  const ptcMinusPtr = medicine.ptc - medicine.ptr;
  const savingsVsMrp = Math.max(0, medicine.mrp - medicine.ptc);
  const whatsappMessage = encodeURIComponent(
    `Hello ${pharmacy.shortName}, I checked your public directory for "${medicine.name}" (Batch: ${medicine.batchNumber}, PTC ₹${medicine.ptc.toFixed(2)}). Could you confirm current counter availability?`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#091B16]/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-950/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#0F2922] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[11px] font-semibold">
                {medicine.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white text-[11px] font-semibold">
                {medicine.schedule}
              </span>
              {medicine.coldChain && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-[11px] font-semibold">
                  <Snowflake className="w-3 h-3" />
                  2°C–8°C Cold-Chain
                </span>
              )}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold">{medicine.name}</h2>
            <p className="text-emerald-200/90 text-xs sm:text-sm mt-1">
              Generic Composition: <strong className="text-white">{medicine.genericName}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close medicine details"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
          {/* Stock + Batch Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10">
              <div className="text-[11px] text-slate-500 font-medium">Stock Status</div>
              <div
                className={`mt-1 inline-flex items-center gap-1 text-xs font-bold ${
                  medicine.stockStatus === 'In Stock'
                    ? 'text-emerald-700'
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
                {medicine.stockStatus} ({medicine.availableUnits} packs)
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10">
              <div className="text-[11px] text-slate-500 font-medium">Batch Number</div>
              <div className="mt-1 text-xs font-bold font-mono-tabular text-[#0F2922]">
                {medicine.batchNumber}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10">
              <div className="text-[11px] text-slate-500 font-medium">Expiry Date</div>
              <div className="mt-1 inline-flex items-center gap-1 text-xs font-bold font-mono-tabular text-[#0F2922]">
                <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                {medicine.expiryDate}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F1F6F4] border border-emerald-950/10">
              <div className="text-[11px] text-slate-500 font-medium">Pack &amp; Form</div>
              <div className="mt-1 text-xs font-semibold text-[#0F2922] truncate">
                {medicine.packSize}
              </div>
            </div>
          </div>

          {/* PTR / PTC / MRP Transparency Box */}
          <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50/50 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                UPFSDA Price Transparency Breakdown
              </div>
              <div className="text-[11px] font-mono-tabular text-slate-500">
                Audited: {medicine.lastUpdated}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white rounded-xl p-3 border border-emerald-950/10">
                <div className="text-[11px] font-semibold text-slate-500">
                  PTR (Procurement)
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono-tabular text-[#0F2922] mt-0.5">
                  ₹{medicine.ptr.toFixed(2)}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Price to Retail</div>
              </div>

              <div className="bg-white rounded-xl p-3 border-2 border-emerald-600">
                <div className="text-[11px] font-semibold text-emerald-700">
                  PTC (Patient Price)
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono-tabular text-emerald-700 mt-0.5">
                  ₹{medicine.ptc.toFixed(2)}
                </div>
                <div className="text-[10px] text-emerald-700/80 mt-0.5">
                  {savingsVsMrp > 0
                    ? `₹${savingsVsMrp.toFixed(2)} below MRP`
                    : 'At printed MRP'}
                </div>
              </div>

              <div className="bg-white rounded-xl p-3 border border-emerald-950/10">
                <div className="text-[11px] font-semibold text-slate-500">
                  MRP (Printed Cap)
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono-tabular text-slate-700 mt-0.5">
                  ₹{medicine.mrp.toFixed(2)}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">DPCO / Pack Ceiling</div>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-slate-600 leading-relaxed">
              PTR–PTC Margin before operating costs &amp; taxes:{' '}
              <strong className="font-mono-tabular text-[#0F2922]">
                ₹{ptcMinusPtr.toFixed(2)}
              </strong>
              . Disclosed under UPFSDA hospital &amp; retail transparency norms.
            </p>
          </div>

          {/* Manufacturer & Storage */}
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl border border-slate-200 flex items-start gap-2.5">
              <Factory className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-500 font-medium">Brand &amp; Manufacturer</div>
                <div className="font-semibold text-[#0F2922] mt-0.5">
                  {medicine.brandName} — {medicine.manufacturer}
                </div>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl border border-slate-200 flex items-start gap-2.5">
              <Package className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-500 font-medium">Storage &amp; Handling</div>
                <div className="font-semibold text-[#0F2922] mt-0.5">{medicine.storageNote}</div>
              </div>
            </div>
          </div>

          {/* Regulatory Non-Purchase Notice */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Prescription Verification Policy:</strong> This portal is a public stock and
              price directory only. {medicine.schedule} medicines cannot be purchased online and are
              dispensed solely at our licensed counter upon valid prescription verification by our
              registered pharmacist.
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-emerald-950/20 text-[#0F2922] hover:bg-[#F1F6F4] text-xs font-semibold transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-emerald-700" />
              Call Counter
            </a>
            <a
              href={`https://wa.me/${pharmacy.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
