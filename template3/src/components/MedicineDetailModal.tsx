import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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

  const ptrRatio = Math.min(100, Math.round((medicine.ptr / medicine.mrp) * 100));
  const ptcRatio = Math.min(100, Math.round((medicine.ptc / medicine.mrp) * 100));
  const savingsVsMrp = Math.max(0, medicine.mrp - medicine.ptc);
  const whatsappMsg = encodeURIComponent(
    `Hello ${pharmacy.shortName}, I checked "${medicine.name}" (Batch ${medicine.batchNumber}, PTC ₹${medicine.ptc.toFixed(2)}) on your UPFSDA portal. Please confirm counter availability.`
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#0B1120]/70 backdrop-blur-md flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={medicine.name}
          initial={{ opacity: 0, scale: 0.92, y: 20, rotateX: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
        >
          <div className="bg-gradient-to-r from-[#0B1120] via-indigo-950 to-slate-900 text-white px-6 py-5 flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/25 border border-indigo-400/30 text-indigo-200 text-[11px] font-semibold">
                  {medicine.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white text-[11px] font-semibold">
                  {medicine.schedule}
                </span>
                {medicine.coldChain && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/25 border border-cyan-400/30 text-cyan-200 text-[11px] font-semibold">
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
              aria-label="Close details"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] text-slate-500 font-medium">Stock Status</div>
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
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] text-slate-500 font-medium">Batch ID</div>
                <div className="mt-1 text-xs font-bold font-mono-tabular text-[#0B1120]">
                  {medicine.batchNumber}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] text-slate-500 font-medium">Expiry</div>
                <div className="mt-1 inline-flex items-center gap-1 text-xs font-bold font-mono-tabular text-[#0B1120]">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                  {medicine.expiryDate}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] text-slate-500 font-medium">Pack Size</div>
                <div className="mt-1 text-xs font-semibold text-[#0B1120] truncate">
                  {medicine.packSize}
                </div>
              </div>
            </div>

            {/* Animated Price Depth Visualizer */}
            <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 to-cyan-50/50 p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-indigo-900">
                  PTR / PTC / MRP Depth Visualizer
                </span>
                <span className="font-mono-tabular text-slate-500">
                  Updated {medicine.lastUpdated}
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-600">PTR (Procurement Price)</span>
                    <span className="font-mono-tabular text-[#0B1120]">
                      ₹{medicine.ptr.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${ptrRatio}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-full bg-slate-700"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-indigo-700">PTC (Patient Counter Price)</span>
                    <span className="font-mono-tabular text-indigo-700 font-bold">
                      ₹{medicine.ptc.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${ptcRatio}%` }}
                      transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-500">MRP (Printed Pack Cap)</span>
                    <span className="font-mono-tabular text-slate-500">
                      ₹{medicine.mrp.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200/80 w-full" />
                </div>
              </div>

              {savingsVsMrp > 0 && (
                <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                  Transparent Patient Saving: ₹{savingsVsMrp.toFixed(2)} below printed MRP.
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl border border-slate-200 flex items-start gap-2.5">
                <Factory className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-500">Brand &amp; Manufacturer</div>
                  <div className="font-semibold text-[#0B1120] mt-0.5">
                    {medicine.brandName} — {medicine.manufacturer}
                  </div>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl border border-slate-200 flex items-start gap-2.5">
                <Package className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-500">Storage Protocol</div>
                  <div className="font-semibold text-[#0B1120] mt-0.5">{medicine.storageNote}</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-950">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong>No Online Rx Checkout:</strong> {medicine.schedule} medicines are
                dispensed strictly at our Varanasi counter upon valid prescription verification.
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                href={pharmacy.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 text-[#0B1120] hover:bg-slate-50 text-xs font-semibold"
              >
                <PhoneCall className="w-4 h-4 text-indigo-600" />
                Call Counter
              </motion.a>
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                href={`https://wa.me/${pharmacy.whatsappNumber}?text=${whatsappMsg}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-xs font-semibold shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Verify on WhatsApp
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
