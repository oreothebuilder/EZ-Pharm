import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpDown,
  Building2,
  CheckCircle2,
  Filter,
  Info,
  LayoutGrid,
  List,
  PackageCheck,
  Search,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { MedicineCategory, MedicineRecord, StockStatus } from '../types/pharmacy';

interface MedicineDirectoryProps {
  medicines: MedicineRecord[];
  initialSearch?: string;
  isPreviewMode?: boolean;
  onSelectMedicine: (medicine: MedicineRecord) => void;
  onViewAllClick?: () => void;
}

const CATEGORIES: Array<'All' | MedicineCategory> = [
  'All',
  'Pain & Fever',
  'Cardiac & Diabetes',
  'Antibiotics & Anti-infectives',
  'Gastrointestinal',
  'Respiratory & Allergy',
  'Vitamins & Supplements',
  'Dermatology',
  'Pediatric',
  'Ayurvedic & Wellness',
  'Medical Devices',
];

type SortOption = 'alpha-asc' | 'alpha-desc' | 'mrp-asc' | 'mrp-desc';

export const MedicineDirectory: React.FC<MedicineDirectoryProps> = ({
  medicines,
  initialSearch = '',
  isPreviewMode = false,
  onSelectMedicine,
  onViewAllClick,
}) => {
  const [nameQuery, setNameQuery] = useState(initialSearch);
  const [brandQuery, setBrandQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | MedicineCategory>('All');
  const [stockFilter, setStockFilter] = useState<'All' | StockStatus>('All');
  const [sortBy, setSortBy] = useState<SortOption>('alpha-asc');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const stats = useMemo(() => {
    const inStock = medicines.filter((m) => m.stockStatus === 'In Stock').length;
    const lowStock = medicines.filter((m) => m.stockStatus === 'Low Stock').length;
    const outOfStock = medicines.filter((m) => m.stockStatus === 'Out of Stock').length;
    return { total: medicines.length, inStock, lowStock, outOfStock };
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    const q = nameQuery.trim().toLowerCase();
    const bq = brandQuery.trim().toLowerCase();

    const filtered = medicines.filter((med) => {
      const matchesName =
        !q ||
        med.medicineName.toLowerCase().includes(q) ||
        med.genericName.toLowerCase().includes(q) ||
        med.manufacturer.toLowerCase().includes(q);

      const matchesBrand = !bq || med.brandName.toLowerCase().includes(bq);
      const matchesCat = selectedCategory === 'All' || med.category === selectedCategory;
      const matchesStock = stockFilter === 'All' || med.stockStatus === stockFilter;

      return matchesName && matchesBrand && matchesCat && matchesStock;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'alpha-asc') return a.medicineName.localeCompare(b.medicineName);
      if (sortBy === 'alpha-desc') return b.medicineName.localeCompare(a.medicineName);
      if (sortBy === 'mrp-asc') return a.mrp - b.mrp;
      return b.mrp - a.mrp;
    });

    return isPreviewMode ? sorted.slice(0, 6) : sorted;
  }, [medicines, nameQuery, brandQuery, selectedCategory, stockFilter, sortBy, isPreviewMode]);

  const clearFilters = () => {
    setNameQuery('');
    setBrandQuery('');
    setSelectedCategory('All');
    setStockFilter('All');
    setSortBy('alpha-asc');
  };

  return (
    <section
      id="medicines"
      className={`${isPreviewMode ? 'py-16 sm:py-20 bg-[#F5F9FC]' : 'py-10 sm:py-14 bg-[#F5F9FC] min-h-[75vh]'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0D9488] text-xs font-semibold uppercase tracking-wider mb-3">
              <PackageCheck className="w-3.5 h-3.5" />
              Live Medicine Information &amp; Stock Directory
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2540]">
              {isPreviewMode ? 'Check Medicine Stock & MRP Directory' : 'Medicine Stock & Inventory'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              Search real-time counter availability by medicine name, generic molecule, or brand.
              Displays MRP alongside reference PTR &amp; PTC pricing where applicable.
            </p>
          </div>

          {/* Live Stock Counts */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-2 rounded-2xl bg-white border border-slate-200 text-xs font-semibold text-[#0A2540]">
              Total Listed: <span className="font-bold">{stats.total}</span>
            </span>
            <span className="px-3.5 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
              In Stock: {stats.inStock}
            </span>
            <span className="px-3.5 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-700">
              Low Stock: {stats.lowStock}
            </span>
            <span className="px-3.5 py-2 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
              Out of Stock: {stats.outOfStock}
            </span>
          </div>
        </div>

        {/* Counter Prescription Pickup Banner */}
        <div className="mb-8 rounded-2xl bg-[#0A2540] text-white p-4 sm:p-5 flex items-start gap-3.5 shadow-sm">
          <ShieldAlert className="w-5 h-5 text-[#2DD4BF] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed text-slate-200">
            <span className="font-bold text-white">Check Stock Online, Collect In Store: </span>
            Use this directory to see what&apos;s on our shelves and check pack pricing before you
            visit. Prescription medicines (Schedule H / H1) are{' '}
            <span className="underline decoration-[#2DD4BF]">not</span> sold online—simply bring a
            valid doctor&apos;s prescription to our counter and our pharmacist will help you right
            away.
          </div>
        </div>

        {/* Search, Brand Search, Category, Stock Status & Sort Controls */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3">
            {/* Search by Medicine Name / Generic */}
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                placeholder="Search medicine name, generic, manufacturer..."
                aria-label="Search by medicine name or generic"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm text-[#0A2540] focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            {/* Search by Brand */}
            <div className="lg:col-span-3 relative">
              <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={brandQuery}
                onChange={(e) => setBrandQuery(e.target.value)}
                placeholder="Search by brand (e.g. Dolo, Telma)..."
                aria-label="Search by brand name"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm text-[#0A2540] focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            {/* Category Filter */}
            <div className="lg:col-span-3 relative">
              <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as 'All' | MedicineCategory)}
                aria-label="Filter by medicine category"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm text-[#0A2540] focus:outline-none focus:border-[#0D9488] cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Alphabetical & Price Sorting */}
            <div className="lg:col-span-2 relative">
              <ArrowUpDown className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort medicines"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm text-[#0A2540] focus:outline-none focus:border-[#0D9488] cursor-pointer"
              >
                <option value="alpha-asc">Name: A → Z</option>
                <option value="alpha-desc">Name: Z → A</option>
                <option value="mrp-asc">MRP: Low → High</option>
                <option value="mrp-desc">MRP: High → Low</option>
              </select>
            </div>
          </div>

          {/* Stock Status Pills + View Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 mr-1">Availability:</span>
              {(['All', 'In Stock', 'Low Stock', 'Out of Stock'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStockFilter(status)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    stockFilter === status
                      ? 'bg-[#0A2540] text-white'
                      : 'bg-[#F5F9FC] text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {status}
                </button>
              ))}
              {(nameQuery || brandQuery || selectedCategory !== 'All' || stockFilter !== 'All') && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 bg-[#F5F9FC] p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#0A2540] shadow-xs'
                    : 'text-slate-500 hover:text-[#0A2540]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-[#0A2540] shadow-xs'
                    : 'text-slate-500 hover:text-[#0A2540]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                Table
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredMedicines.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
            <p className="font-display font-bold text-lg text-[#0A2540]">
              No matching medicines found
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing filters or call our pharmacy counter directly to check special-order stock.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#0A2540] text-white text-xs font-semibold cursor-pointer"
            >
              Show All Medicines
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Cards View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMedicines.map((med) => (
              <div
                key={med.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-[0_2px_12px_rgba(10,37,64,0.03)] hover:shadow-lg hover:border-[#0D9488]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#EBF5FB] text-[#0A2540] text-[11px] font-semibold">
                      {med.category}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        med.stockStatus === 'In Stock'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : med.stockStatus === 'Low Stock'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {med.stockStatus === 'In Stock' && <CheckCircle2 className="w-3 h-3" />}
                      {med.stockStatus === 'Low Stock' && <AlertCircle className="w-3 h-3" />}
                      {med.stockStatus === 'Out of Stock' && <XCircle className="w-3 h-3" />}
                      {med.stockStatus}
                    </span>
                  </div>

                  {/* Medicine Name & Generic */}
                  <h3 className="font-display text-lg font-bold text-[#0A2540] leading-snug">
                    {med.medicineName}
                  </h3>
                  <p className="text-xs font-medium text-[#0D9488] mt-1">{med.genericName}</p>

                  {/* Brand & Manufacturer */}
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Brand</span>
                      <span className="font-semibold text-[#0A2540]">{med.brandName}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Manufacturer</span>
                      <span className="font-medium text-right truncate max-w-[180px]" title={med.manufacturer}>
                        {med.manufacturer}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Pack Size</span>
                      <span className="font-medium text-right">{med.packSize}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & Footer */}
                <div className="mt-5 pt-4 border-t border-slate-200/80">
                  <div className="flex items-end justify-between gap-2 mb-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                        MRP
                      </span>
                      <span className="font-display text-xl font-extrabold text-[#0A2540]">
                        ₹{med.mrp.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-right">
                      <div>
                        <span className="text-[10px] uppercase text-slate-400 font-semibold block">
                          PTR
                        </span>
                        <span className="font-mono-code text-xs font-semibold text-slate-700">
                          {med.ptr !== null ? `₹${med.ptr.toFixed(2)}` : '—'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-slate-400 font-semibold block">
                          PTC
                        </span>
                        <span className="font-mono-code text-xs font-semibold text-slate-700">
                          {med.ptc !== null ? `₹${med.ptc.toFixed(2)}` : '—'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                        med.requiresPrescription
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-teal-50 text-[#0F766E]'
                      }`}
                    >
                      {med.requiresPrescription ? 'Rx Required at Counter' : 'OTC / Essential'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectMedicine(med)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0A2540] hover:text-[#0D9488] cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5" />
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Table View */
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0A2540] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-semibold">Medicine &amp; Generic</th>
                    <th className="py-3.5 px-4 font-semibold">Brand</th>
                    <th className="py-3.5 px-4 font-semibold">Manufacturer</th>
                    <th className="py-3.5 px-4 font-semibold">Category</th>
                    <th className="py-3.5 px-4 font-semibold">Status</th>
                    <th className="py-3.5 px-4 font-semibold text-right">MRP</th>
                    <th className="py-3.5 px-4 font-semibold text-right">PTR</th>
                    <th className="py-3.5 px-4 font-semibold text-right">PTC</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredMedicines.map((med) => (
                    <tr key={med.id} className="hover:bg-[#F5F9FC] transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#0A2540]">{med.medicineName}</div>
                        <div className="text-xs text-[#0D9488]">{med.genericName}</div>
                        <div className="text-[11px] text-slate-400">{med.packSize}</div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#0A2540]">{med.brandName}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{med.manufacturer}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-[#EBF5FB] text-[#0A2540] text-[11px] font-semibold whitespace-nowrap">
                          {med.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap ${
                            med.stockStatus === 'In Stock'
                              ? 'bg-emerald-50 text-emerald-700'
                              : med.stockStatus === 'Low Stock'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {med.stockStatus}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#0A2540]">
                        ₹{med.mrp.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-code text-xs text-slate-600">
                        {med.ptr !== null ? `₹${med.ptr.toFixed(2)}` : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-code text-xs text-slate-600">
                        {med.ptc !== null ? `₹${med.ptc.toFixed(2)}` : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectMedicine(med)}
                          className="px-3 py-1.5 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* View All CTA when rendered in Homepage preview mode */}
        {isPreviewMode && onViewAllClick && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onViewAllClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-sm font-semibold transition-colors shadow-md cursor-pointer"
            >
              Open Full Medicine Stock Directory ({medicines.length} Items)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
