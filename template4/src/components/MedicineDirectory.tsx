import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  CalendarCheck2,
  ClipboardCheck,
  Search,
  ShieldAlert,
  Snowflake,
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
  const [letterFilter, setLetterFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('az');

  const categories: Array<'All' | MedicineCategory> = [
    'All',
    'Cardiac & Hypertension',
    'Diabetes & Thyroid',
    'Antibiotics & Infection',
    'Cold-Chain Insulins',
    'Gastro & Liver Care',
    'Respiratory & ENT',
    'Pain & Pediatric',
    'Vitamins & Wellness',
  ];

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    medicines.forEach((m) => {
      const ch = m.name.trim().charAt(0).toUpperCase();
      if (ch) set.add(ch);
    });
    return ['All', ...Array.from(set).sort()];
  }, [medicines]);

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
      const matchesLetter =
        letterFilter === 'All' || m.name.trim().toUpperCase().startsWith(letterFilter);
      return matchesQuery && matchesCat && matchesStock && matchesSchedule && matchesLetter;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'az') return a.name.localeCompare(b.name);
      if (sortBy === 'za') return b.name.localeCompare(a.name);
      if (sortBy === 'ptc-asc') return a.ptc - b.ptc;
      return a.mrp - b.mrp;
    });
  }, [medicines, search, selectedCategory, stockFilter, scheduleFilter, letterFilter, sortBy]);

  return (
    <div className="bg-[#FAF8F4] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-2xl bg-[#182426] text-[#FAF8F4] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-amber-200 text-xs font-semibold">
              <CalendarCheck2 className="w-3.5 h-3.5" />
              Weekly Stock Reconciled: {lastWeeklyUpdateDate}
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold">
              A–Z Medicine Stock &amp; PTR/PTC Ledger
            </h1>
            <p className="text-stone-300 text-sm leading-relaxed">
              Browse alphabetically or filter by brand, category, stock availability, and
              batch/expiry with full PTR, PTC, and MRP pricing.
            </p>
          </div>

          <div className="rounded-xl bg-amber-500/15 border border-amber-400/30 p-4 max-w-md text-xs text-amber-100 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Directory Notice:</strong> Prescription medicines
              (Schedule H / H1) are dispensed strictly in-store upon valid prescription
              verification.
            </div>
          </div>
        </div>

        {/* Search, Filters & A-Z Index Bar */}
        <div className="rounded-2xl bg-white border border-stone-300 p-5 space-y-4 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search medicine, brand, salt, or batch..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-sm focus:bg-white focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value as 'All' | StockStatus)}
                aria-label="Filter by stock status"
                className="w-full px-3 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-xs font-semibold focus:outline-none"
              >
                <option value="All">All Stock Status</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={scheduleFilter}
                onChange={(e) =>
                  setScheduleFilter(e.target.value as 'All' | ScheduleType | 'Cold-Chain')
                }
                aria-label="Filter by schedule"
                className="w-full px-3 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-xs font-semibold focus:outline-none"
              >
                <option value="All">All Schedules</option>
                <option value="OTC">OTC Essentials</option>
                <option value="Schedule H">Schedule H</option>
                <option value="Schedule H1">Schedule H1</option>
                <option value="Cold-Chain">2°C–8°C Cold-Chain</option>
              </select>
            </div>

            <div className="md:col-span-2 relative">
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort medicines"
                className="w-full pl-8 pr-3 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-xs font-semibold focus:outline-none"
              >
                <option value="az">Sort: A – Z</option>
                <option value="za">Sort: Z – A</option>
                <option value="ptc-asc">PTC Low–High</option>
                <option value="mrp-asc">MRP Low–High</option>
              </select>
            </div>
          </div>

          {/* A–Z Alphabetical Quick Filter */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mr-1">
              A–Z Index:
            </span>
            {availableLetters.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => setLetterFilter(letter)}
                className={`px-2.5 py-1 rounded text-xs font-mono-tabular font-bold cursor-pointer ${
                  letterFilter === letter
                    ? 'bg-[#182426] text-white'
                    : 'bg-[#F1EDE4] text-[#182426] hover:bg-stone-300/70'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0F766E] text-white'
                    : 'bg-[#FAF8F4] border border-stone-200 text-[#182426] hover:bg-[#F1EDE4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs text-stone-600">
          Showing <strong className="text-[#182426]">{filtered.length}</strong> of{' '}
          {medicines.length} medicines
        </div>

        {/* Structured Editorial Ledger Table */}
        <div className="rounded-2xl bg-white border border-stone-300 overflow-hidden shadow-sm">
          {filtered.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <div className="font-serif-editorial font-bold text-lg text-[#182426]">
                No matching medicines found
              </div>
              <p className="text-sm text-stone-500">
                Try resetting the A–Z filter or searching by generic name.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F1EDE4] border-b border-stone-300 text-[11px] font-bold uppercase tracking-wider text-[#182426]">
                    <th className="py-3.5 px-4">Medicine / Brand</th>
                    <th className="py-3.5 px-4">Generic &amp; Manufacturer</th>
                    <th className="py-3.5 px-4">Batch &amp; Expiry</th>
                    <th className="py-3.5 px-4">Stock</th>
                    <th className="py-3.5 px-4 text-right">PTR (₹)</th>
                    <th className="py-3.5 px-4 text-right">PTC (₹)</th>
                    <th className="py-3.5 px-4 text-right">MRP (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-xs">
                  {filtered.map((med) => (
                    <tr
                      key={med.id}
                      onClick={() => onSelectMedicine(med)}
                      className="hover:bg-[#FAF8F4] transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-serif-editorial font-bold text-sm text-[#182426] flex items-center gap-1.5">
                          {med.name}
                          {med.coldChain && <Snowflake className="w-3.5 h-3.5 text-sky-600" />}
                        </div>
                        <div className="text-[11px] text-stone-500 mt-0.5">
                          Brand: {med.brandName} • {med.schedule}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#182426]">{med.genericName}</div>
                        <div className="text-[11px] text-stone-500">{med.manufacturer}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono-tabular">
                        <div className="font-semibold">{med.batchNumber}</div>
                        <div className="text-[11px] text-stone-500">Exp: {med.expiryDate}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            med.stockStatus === 'In Stock'
                              ? 'bg-teal-100 text-teal-800'
                              : med.stockStatus === 'Low Stock'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {med.stockStatus} ({med.availableUnits})
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-stone-700">
                        ₹{med.ptr.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular font-bold text-[#0F766E]">
                        ₹{med.ptc.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-stone-500">
                        ₹{med.mrp.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Weekly Stock Update Log */}
        <section className="rounded-2xl bg-white border border-stone-300 p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
            <ClipboardCheck className="w-4 h-4" />
            Weekly Stock Checks
          </div>
          <h2 className="font-serif-editorial text-2xl font-bold text-[#182426]">
            Recent Stock Verification Register
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {weeklyAudits.map((audit) => (
              <div
                key={audit.id}
                className="p-4 rounded-xl bg-[#FAF8F4] border border-stone-200 space-y-1.5"
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono-tabular font-bold text-xs text-[#0F766E] bg-teal-50 px-2.5 py-0.5 rounded">
                    {audit.auditDate}
                  </span>
                  <span className="text-[11px] font-mono-tabular text-stone-500">
                    {audit.totalSkusChecked} SKUs
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#182426]">
                  {audit.verifiedBy} ({audit.regNo})
                </div>
                <div className="text-xs text-amber-900 font-medium">
                  {audit.discrepanciesResolved}
                </div>
                <p className="text-xs text-stone-600">{audit.notes}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
