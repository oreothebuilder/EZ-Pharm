import React, { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  Menu,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { LicenceInfo, MedicineRecord, PharmacyInfo } from '../types/pharmacy';

export type ActiveView =
  | 'home'
  | 'medicines'
  | 'pharmacist'
  | 'documents'
  | 'about'
  | 'contact'
  | 'admin';

interface NavbarProps {
  pharmacy: PharmacyInfo;
  licence: LicenceInfo;
  medicines: MedicineRecord[];
  activeView: ActiveView;
  onNavigateView: (view: ActiveView) => void;
  onSelectMedicine: (medicine: MedicineRecord) => void;
  onQuickSearchSubmit: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  pharmacy,
  licence,
  medicines,
  activeView,
  onNavigateView,
  onSelectMedicine,
  onQuickSearchSubmit,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: ActiveView; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'medicines', label: 'A–Z Medicine Ledger' },
    { id: 'pharmacist', label: 'Our Pharmacist' },
    { id: 'documents', label: 'Licences & QR' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const matchingMedicines = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    return medicines
      .filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.brandName.toLowerCase().includes(q) ||
          m.genericName.toLowerCase().includes(q) ||
          m.manufacturer.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [medicines, searchTerm]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    onQuickSearchSubmit(searchTerm.trim());
    setSearchFocused(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 no-print">
      {/* Top Heritage & Regulatory Masthead Strip */}
      <div className="bg-[#182426] text-[#F1EDE4] border-b border-amber-700/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              Est. {pharmacy.establishedYear} • UPFSDA {licence.circularReference}
            </span>
            <span className="hidden md:inline text-stone-300">
              Form 20: {licence.drugLicenceForm20} | Form 21: {licence.drugLicenceForm21}
            </span>
            <span className="font-mono-tabular text-teal-300">
              Weekly Audit: {pharmacy.lastWeeklyUpdateDate}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateView('documents')}
              className="text-amber-200 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              Counter QR &amp; Licences
            </button>
            <span className="text-stone-500">|</span>
            <button
              type="button"
              onClick={() => onNavigateView('admin')}
              className="inline-flex items-center gap-1 text-stone-300 hover:text-white cursor-pointer"
            >
              <ShieldAlert className="w-3 h-3" />
              Owner Admin
            </button>
          </div>
        </div>
      </div>

      {/* Warm Editorial Navigation */}
      <div className="bg-[#FAF8F4]/95 backdrop-blur-md border-b border-stone-300/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-3">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigateView('home')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#0F766E] flex items-center justify-center text-white shadow-sm">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif-editorial font-bold text-base sm:text-lg text-[#182426] leading-none">
                {pharmacy.shortName}
              </div>
              <div className="text-[11px] font-medium text-amber-800 mt-0.5">
                {pharmacy.city}, UP • Est. {pharmacy.establishedYear}
              </div>
            </div>
          </button>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 border-x border-stone-300/70 px-3"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateView(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#182426] text-[#FAF8F4]'
                      : 'text-[#182426]/80 hover:bg-[#F1EDE4] hover:text-[#182426]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Search & Call */}
          <div className="hidden md:flex items-center gap-2.5 flex-1 max-w-sm justify-end">
            <div className="relative flex-1 max-w-[230px]">
              <form onSubmit={handleSearchSubmit}>
                <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  placeholder="Search medicine..."
                  aria-label="Search medicines"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-white border border-stone-300 focus:border-[#0F766E] focus:outline-none text-[#182426]"
                />
              </form>

              {searchFocused && matchingMedicines.length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-xl border border-stone-300 shadow-xl overflow-hidden z-50">
                  <div className="px-3 py-2 bg-[#F1EDE4] border-b border-stone-200 text-[10px] font-bold uppercase tracking-wider text-amber-900">
                    Medicine &amp; PTR/PTC Match
                  </div>
                  {matchingMedicines.map((med) => (
                    <button
                      key={med.id}
                      type="button"
                      onMouseDown={() => {
                        onSelectMedicine(med);
                        setSearchTerm('');
                      }}
                      className="w-full px-3 py-2.5 text-left hover:bg-[#FAF8F4] border-b border-stone-100 last:border-b-0 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#182426] truncate">
                          {med.name}
                        </div>
                        <div className="text-[11px] text-stone-500 truncate">
                          {med.genericName}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold font-mono-tabular text-[#0F766E]">
                          PTC ₹{med.ptc.toFixed(0)}
                        </div>
                        <div className="text-[10px] text-stone-500">{med.stockStatus}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F766E] hover:bg-[#0D5D57] text-white text-xs font-semibold shadow-sm transition-colors shrink-0"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Store</span>
            </a>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <a
              href={pharmacy.phoneHref}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0F766E] text-white"
              aria-label="Call store"
            >
              <PhoneCall className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-300 bg-white text-[#182426] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-stone-300 bg-[#FAF8F4] px-4 py-4 space-y-3">
            <form onSubmit={handleSearchSubmit} className="relative md:hidden">
              <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search medicine, brand, or generic..."
                className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-white border border-stone-300 focus:outline-none focus:border-[#0F766E]"
              />
            </form>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navItems.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigateView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-2.5 rounded-lg text-xs font-semibold text-left cursor-pointer ${
                      isActive
                        ? 'bg-[#182426] text-white'
                        : 'bg-white border border-stone-200 text-[#182426]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
