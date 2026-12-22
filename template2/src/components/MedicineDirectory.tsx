import React, { useMemo, useState } from 'react';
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
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const categories: Array<'All' | MedicineCategory> = [
    'All',
    'Anti-Infectives & Critical Care',
    'Cardiac & BP',
    'Diabetes & Endocrine',
    'Cold-Chain Biologics',
    'Respiratory & Allergy',
    'Gastro & Hepatic',
    'Pain & Ortho',
    'Vitamins & Supplements',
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
    <div className="bg-[#FAFBF9] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Banner */}
        <div className="rounded-3xl bg-[#0F2922] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-semibold">
              <CalendarCheck2 className="w-3.5 h-3.5" />
              Weekly Stock Reconciled: {lastWeeklyUpdateDate}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
              Medicine Stock, Batch &amp; PTR/PTC Directory
            </h1>
            <p className="text-emerald-100/80 text-sm leading-relaxed">
              Search live availability by medicine name, brand, generic composition, or batch
              number—with full procurement (PTR), patient (PTC), and MRP pricing visibility.
            </p>
          </div>

          <div className="rounded-2xl bg-amber-400/15 border border-amber-300/30 p-4 max-w-md text-xs text-amber-100 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Information &amp; Availability Only:</strong>{' '}
              Schedule H / H1 prescription medicines cannot be bought online. Dispensing takes
              place solely at our counter upon valid RMP prescription verification.
            </div>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="rounded-3xl bg-white border border-emerald-950/10 p-5 space-y-4 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search medicine, brand, generic salt, or batch..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-sm focus:bg-white focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value as 'All' | StockStatus)}
                aria-label="Filter by stock status"
                className="w-full px-3 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-xs font-semibold text-[#0F2922] focus:outline-none"
              >
                <option value="All">All Stock Status</option>
                <option value="In Stock">In Stock Only</option>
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
                aria-label="Filter by schedule or cold-chain"
                className="w-full px-3 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-xs font-semibold text-[#0F2922] focus:outline-none"
              >
                <option value="All">All Schedules</option>
                <option value="OTC">OTC Essentials</option>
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
                className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-xs font-semibold text-[#0F2922] focus:outline-none"
              >
                <option value="az">Sort: A – Z</option>
                <option value="za">Sort: Z – A</option>
                <option value="ptc-asc">Sort: PTC Low–High</option>
                <option value="mrp-asc">Sort: MRP Low–High</option>
              </select>
            </div>

            <div className="md:col-span-1 flex items-center justify-end gap-1">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Table view"
                className={`p-2.5 rounded-xl border cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#0F2922] text-white border-[#0F2922]'
                    : 'bg-[#F1F6F4] text-[#0F2922] border-emerald-950/10'
                }`}
              >
                <Table2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-label="Card view"
                className={`p-2.5 rounded-xl border cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-[#0F2922] text-white border-[#0F2922]'
                    : 'bg-[#F1F6F4] text-[#0F2922] border-emerald-950/10'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#F1F6F4] text-[#0F2922] hover:bg-emerald-50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Showing <strong className="text-[#0F2922]">{filtered.length}</strong> of{' '}
            {medicines.length} formulations
          </span>
          <span>Click any medicine row or card to inspect full PTR/PTC breakdown &amp; storage</span>
        </div>

        {/* Inventory Table or Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white border border-emerald-950/10 p-12 text-center space-y-2">
            <div className="font-display font-bold text-lg text-[#0F2922]">
              No matching medicines found
            </div>
            <p className="text-sm text-slate-500">
              Try clearing your filters or searching by generic molecule name.
            </p>
          </div>
        ) : viewMode === 'table' ? (
          <div className="rounded-3xl bg-white border border-emerald-950/10 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F1F6F4] border-b border-emerald-950/10 text-[11px] font-bold uppercase tracking-wider text-[#0F2922]">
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
                      className="hover:bg-emerald-50/60 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-display font-bold text-sm text-[#0F2922] flex items-center gap-1.5">
                          {med.name}
                          {med.coldChain && (
                            <span title="2°C–8°C Cold-Chain">
                              <Snowflake className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[11px] text-slate-500">Brand: {med.brandName}</span>
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-700">
                            {med.schedule}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 max-w-[240px]">
                        <div className="font-medium text-[#0F2922]">{med.genericName}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{med.manufacturer}</div>
                      </td>

                      <td className="py-3.5 px-4 font-mono-tabular">
                        <div className="font-semibold text-[#0F2922]">{med.batchNumber}</div>
                        <div className="text-[11px] text-slate-500">Exp: {med.expiryDate}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            med.stockStatus === 'In Stock'
                              ? 'bg-emerald-100 text-emerald-800'
                              : med.stockStatus === 'Low Stock'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {med.stockStatus}
                        </span>
                        <div className="text-[10px] text-slate-500 mt-0.5 font-mono-tabular">
                          {med.availableUnits} {med.availableUnits === 1 ? 'pack' : 'packs'}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right font-mono-tabular font-semibold text-slate-700">
                        ₹{med.ptr.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular font-bold text-emerald-700">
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
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((med) => (
              <button
                key={med.id}
                type="button"
                onClick={() => onSelectMedicine(med)}
                className="text-left p-5 rounded-2xl bg-white border border-emerald-950/10 hover:border-emerald-600/50 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded bg-[#F1F6F4] text-[10px] font-bold text-[#0F2922]">
                      {med.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        med.stockStatus === 'In Stock'
                          ? 'bg-emerald-100 text-emerald-800'
                          : med.stockStatus === 'Low Stock'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {med.stockStatus} ({med.availableUnits})
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-[#0F2922]">{med.name}</h3>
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
                  <div className="bg-emerald-50 rounded-lg py-0.5">
                    <div className="text-[10px] text-emerald-700 font-bold">PTC</div>
                    <div className="text-xs font-bold font-mono-tabular text-emerald-700">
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
            ))}
          </div>
        )}

        {/* Weekly Stock Audit Trail */}
        <section className="rounded-3xl bg-white border border-emerald-950/10 p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <ClipboardCheck className="w-4 h-4" />
                Weekly Physical Reconciliation Log
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2922] mt-1">
                UPFSDA Weekly Stock Update Register
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Reconciled weekly against supplier invoices &amp; billing software
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {weeklyAudits.map((audit) => (
              <div
                key={audit.id}
                className="p-4 rounded-2xl bg-[#FAFBF9] border border-emerald-950/10 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular font-bold text-xs text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    {audit.auditDate}
                  </span>
                  <span className="text-[11px] font-mono-tabular text-slate-500">
                    {audit.totalSkusChecked} SKUs Verified
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#0F2922]">
                  Verified by {audit.verifiedBy} ({audit.regNo})
                </div>
                <div className="text-xs text-emerald-800 font-medium">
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
