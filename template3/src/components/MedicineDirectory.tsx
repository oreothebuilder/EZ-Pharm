import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpDown,
  CalendarCheck2,
  ClipboardCheck,
  LayoutGrid,
  Search,
  ShieldAlert,
  Snowflake,
  Table2,
} from 'lucide-react';
import {
  MedicineCategory,
  MedicineRecord,
  ScheduleType,
  StockStatus,
  WeeklyAuditLogItem,
} from '../types/pharmacy';
import { TiltCard3D } from './Motion3D';

interface MedicineDirectoryProps {
  medicines: MedicineRecord[];
  weeklyAudits: WeeklyAuditLogItem[];
  lastWeeklyUpdateDate: string;
  initialSearch?: string;
  onSelectMedicine: (medicine: MedicineRecord) => void;
}

type SortOption = 'az' | 'za' | 'ptc-asc' | 'mrp-asc';

export const MedicineDirectory: React.FC<MedicineDirectoryProps> = ({
  medicines,
  weeklyAudits,
  lastWeeklyUpdateDate,
  initialSearch = '',
  onSelectMedicine,
}) => {
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<'All' | MedicineCategory>('All');
  const [stockFilter, setStockFilter] = useState<'All' | StockStatus>('All');
  const [scheduleFilter, setScheduleFilter] = useState<'All' | ScheduleType | 'Cold-Chain'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('az');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const categories: Array<'All' | MedicineCategory> = [
    'All',
    'Cardiac & Vascular',
    'Diabetes & Metabolic',
    'Critical Anti-Infectives',
    'Cold-Chain Biologics',
    'Respiratory & Pulmo',
    'Gastro & Hepatic',
    'Neuro & Ortho',
    'Wellness & Diagnostics',
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = medicines.filter((m) => {
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.brandName.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.manufacturer.toLowerCase().includes(q) ||
        m.batchNumber.toLowerCase().includes(q);
      const matchesCat = selectedCategory === 'All' || m.category === selectedCategory;
      const matchesStock = stockFilter === 'All' || m.stockStatus === stockFilter;
      const matchesSchedule =
        scheduleFilter === 'All'
          ? true
          : scheduleFilter === 'Cold-Chain'
            ? m.coldChain
            : m.schedule === scheduleFilter;
      return matchesQuery && matchesCat && matchesStock && matchesSchedule;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'az') return a.name.localeCompare(b.name);
      if (sortBy === 'za') return b.name.localeCompare(a.name);
      if (sortBy === 'ptc-asc') return a.ptc - b.ptc;
      return a.mrp - b.mrp;
    });
  }, [medicines, search, selectedCategory, stockFilter, scheduleFilter, sortBy]);

  return (
    <div className="bg-[#F8FAFC] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0B1120] via-slate-900 to-indigo-950 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-200 text-xs font-semibold">
              <CalendarCheck2 className="w-3.5 h-3.5" />
              Last Stock Update: {lastWeeklyUpdateDate}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold">
              Medicine Directory &amp; Live Stock
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Search our available formulations by brand, generic salt, or batch—with expiry dates
              and clear counter pricing.
            </p>
          </div>

          <div className="rounded-2xl bg-amber-400/15 border border-amber-300/30 p-4 max-w-md text-xs text-amber-100 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">In-Store Prescription Check:</strong> Schedule H / H1
              medicines are dispensed at our Sigra counter against a valid doctor&apos;s
              prescription.
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-3xl bg-white border border-slate-200 p-5 space-y-4 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search medicine, brand, salt, or batch..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value as 'All' | StockStatus)}
                aria-label="Filter by stock"
                className="w-full px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold focus:outline-none"
              >
                <option value="All">All Stock Status</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={scheduleFilter}
                onChange={(e) =>
                  setScheduleFilter(e.target.value as 'All' | ScheduleType | 'Cold-Chain')
                }
                aria-label="Filter by schedule"
                className="w-full px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold focus:outline-none"
              >
                <option value="All">All Schedules</option>
                <option value="OTC">OTC</option>
                <option value="Schedule H">Schedule H</option>
                <option value="Schedule H1">Schedule H1</option>
                <option value="Cold-Chain">2°C–8°C Cold-Chain</option>
              </select>
            </div>

            <div className="md:col-span-2 relative">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort medicines"
                className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold focus:outline-none"
              >
                <option value="az">Sort: A – Z</option>
                <option value="za">Sort: Z – A</option>
                <option value="ptc-asc">PTC Low–High</option>
                <option value="mrp-asc">MRP Low–High</option>
              </select>
            </div>

            <div className="md:col-span-1 flex items-center justify-end gap-1">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-label="Card view"
                className={`p-2.5 rounded-xl border cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-[#0B1120] text-white border-[#0B1120]'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Table view"
                className={`p-2.5 rounded-xl border cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#0B1120] text-white border-[#0B1120]'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <Table2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'bg-slate-100 text-slate-700 hover:bg-indigo-50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="kashi-cat-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-indigo-600"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-xs text-slate-600">
          Showing <strong className="text-[#0B1120]">{filtered.length}</strong> of{' '}
          {medicines.length} formulations
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-2">
            <div className="font-display font-bold text-lg text-[#0B1120]">
              No matching formulations
            </div>
            <p className="text-sm text-slate-500">
              Adjust your search keyword or reset category/schedule filters.
            </p>
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((med) => (
              <TiltCard3D key={med.id} intensity={7} className="rounded-3xl h-full">
                <button
                  type="button"
                  onClick={() => onSelectMedicine(med)}
                  className="w-full h-full text-left p-5 rounded-3xl bg-white border border-slate-200 hover:border-indigo-400 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-[#0B1120]">
                        {med.category}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          med.stockStatus === 'In Stock'
                            ? 'bg-emerald-100 text-emerald-700'
                            : med.stockStatus === 'Low Stock'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {med.stockStatus} ({med.availableUnits})
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-[#0B1120] flex items-center gap-1.5">
                      {med.name}
                      {med.coldChain && <Snowflake className="w-3.5 h-3.5 text-cyan-600 shrink-0" />}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">{med.genericName}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {med.brandName} • {med.manufacturer}
                    </p>
                    <div className="mt-2 text-[11px] font-mono-tabular text-slate-500">
                      Batch {med.batchNumber} • Exp {med.expiryDate} • {med.schedule}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold">PTR</div>
                      <div className="text-xs font-bold font-mono-tabular text-slate-700">
                        ₹{med.ptr.toFixed(2)}
                      </div>
                    </div>
                    <div className="bg-indigo-50 rounded-xl py-0.5">
                      <div className="text-[10px] text-indigo-700 font-bold">PTC</div>
                      <div className="text-xs font-bold font-mono-tabular text-indigo-700">
                        ₹{med.ptc.toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold">MRP</div>
                      <div className="text-xs font-bold font-mono-tabular text-slate-500">
                        ₹{med.mrp.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </button>
              </TiltCard3D>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-[#0B1120]">
                    <th className="py-3.5 px-4">Medicine / Brand</th>
                    <th className="py-3.5 px-4">Generic &amp; Manufacturer</th>
                    <th className="py-3.5 px-4">Batch &amp; Expiry</th>
                    <th className="py-3.5 px-4">Stock</th>
                    <th className="py-3.5 px-4 text-right">PTR (₹)</th>
                    <th className="py-3.5 px-4 text-right">PTC (₹)</th>
                    <th className="py-3.5 px-4 text-right">MRP (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filtered.map((med) => (
                    <tr
                      key={med.id}
                      onClick={() => onSelectMedicine(med)}
                      className="hover:bg-indigo-50/50 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-display font-bold text-sm text-[#0B1120] flex items-center gap-1.5">
                          {med.name}
                          {med.coldChain && <Snowflake className="w-3.5 h-3.5 text-cyan-600" />}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {med.brandName} • {med.schedule}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#0B1120]">{med.genericName}</div>
                        <div className="text-[11px] text-slate-500">{med.manufacturer}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono-tabular">
                        <div className="font-semibold">{med.batchNumber}</div>
                        <div className="text-[11px] text-slate-500">{med.expiryDate}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            med.stockStatus === 'In Stock'
                              ? 'bg-emerald-100 text-emerald-700'
                              : med.stockStatus === 'Low Stock'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {med.stockStatus} ({med.availableUnits})
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular">
                        ₹{med.ptr.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular font-bold text-indigo-700">
                        ₹{med.ptc.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-slate-500">
                        ₹{med.mrp.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Weekly Stock Check Log */}
        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                <ClipboardCheck className="w-4 h-4" />
                Weekly Shelf Check Log
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1120] mt-1">
                Recent Weekly Stock Updates
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {weeklyAudits.map((audit) => (
              <div
                key={audit.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular font-bold text-xs text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full">
                    {audit.auditDate}
                  </span>
                  <span className="text-[11px] font-mono-tabular text-slate-500">
                    {audit.totalSkusChecked} SKUs
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#0B1120]">
                  {audit.verifiedBy} ({audit.regNo})
                </div>
                <div className="text-xs text-emerald-700 font-medium">
                  {audit.discrepanciesResolved}
                </div>
                <p className="text-xs text-slate-600">{audit.notes}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
