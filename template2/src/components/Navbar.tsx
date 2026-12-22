import React, { useMemo, useState } from 'react';
import {
  Building2,
  FileCheck2,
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
    { id: 'medicines', label: 'Stock & PTR/PTC' },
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
      {/* Top UPFSDA Regulatory Status Strip */}
      <div className="bg-[#091B16] text-emerald-50 border-b border-emerald-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              UPFSDA Compliant Portal ({licence.circularReference})
            </span>
            <span className="hidden md:inline text-emerald-100/75">
              Drug Lic. {licence.drugLicenceForm20} &amp; {licence.drugLicenceForm21}
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-100/90 font-mono-tabular">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Weekly Stock Audited: {pharmacy.lastWeeklyUpdateDate}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateView('documents')}
              className="inline-flex items-center gap-1 text-emerald-200 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              <FileCheck2 className="w-3 h-3" />
              Counter QR &amp; Licences
            </button>
            <span className="text-emerald-700">|</span>
            <button
              type="button"
              onClick={() => onNavigateView('admin')}
              className="inline-flex items-center gap-1 text-emerald-200/80 hover:text-white cursor-pointer"
            >
              <ShieldAlert className="w-3 h-3" />
              Owner Portal
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-emerald-950/10 shadow-[0_2px_16px_rgba(15,41,34,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigateView('home')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#0F2922] group-hover:bg-emerald-700 transition-colors flex items-center justify-center text-white shadow-sm">
              <Building2 className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <div className="font-display font-bold text-base sm:text-lg text-[#0F2922] leading-none">
                {pharmacy.shortName}
              </div>
              <div className="text-[11px] font-medium text-emerald-700 mt-0.5 tracking-wide">
                {pharmacy.city}, UP • Est. {pharmacy.establishedYear}
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 bg-[#F1F6F4] p-1 rounded-full border border-emerald-950/10"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateView(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0F2922] text-white shadow-sm'
                      : 'text-[#0F2922]/80 hover:text-[#0F2922] hover:bg-white/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Search Bar + Call Button */}
          <div className="hidden md:flex items-center gap-2.5 flex-1 max-w-sm justify-end">
            <div className="relative flex-1 max-w-[240px]">
              <form onSubmit={handleSearchSubmit}>
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  placeholder="Search medicine / brand..."
                  aria-label="Search medicines and brands"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-[#F1F6F4] border border-emerald-950/10 focus:bg-white focus:border-emerald-600 focus:outline-none text-[#0F2922] placeholder:text-slate-500"
                />
              </form>

              {searchFocused && matchingMedicines.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-emerald-950/15 shadow-xl overflow-hidden z-50">
                  <div className="px-3 py-2 bg-[#F1F6F4] border-b border-emerald-950/10 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                    Quick Stock &amp; PTR/PTC Lookup
                  </div>
                  {matchingMedicines.map((med) => (
                    <button
                      key={med.id}
                      type="button"
                      onMouseDown={() => {
                        onSelectMedicine(med);
                        setSearchTerm('');
                      }}
                      className="w-full px-3 py-2.5 text-left hover:bg-emerald-50/80 border-b border-slate-100 last:border-b-0 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0F2922] truncate">
                          {med.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {med.genericName}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold font-mono-tabular text-emerald-700">
                          PTC ₹{med.ptc.toFixed(0)}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {med.stockStatus}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors shrink-0"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Desk</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={pharmacy.phoneHref}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-600 text-white"
              aria-label="Call pharmacy"
            >
              <PhoneCall className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-emerald-950/15 bg-[#F1F6F4] text-[#0F2922] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-emerald-950/10 bg-white px-4 py-4 space-y-3">
            <form onSubmit={handleSearchSubmit} className="relative md:hidden">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search medicine, brand, or salt..."
                className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl bg-[#F1F6F4] border border-emerald-950/10 focus:outline-none focus:border-emerald-600"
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
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#0F2922] text-white'
                        : 'bg-[#F1F6F4] text-[#0F2922] hover:bg-emerald-50'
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
