import React, { useMemo, useState } from 'react';
import {
  Activity,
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
    { id: 'medicines', label: 'Formulary & PTR/PTC' },
    { id: 'pharmacist', label: '24×7 Pharmacists' },
    { id: 'documents', label: 'Licences & QR' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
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
      {/* 24x7 Live Operations + UPFSDA Status Bar */}
      <div className="bg-[#0F172A] text-slate-200 border-b border-blue-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              24×7 Open • Sector 62, {pharmacy.city}
            </span>
            <span className="hidden md:inline text-blue-200">
              <ShieldCheck className="w-3.5 h-3.5 inline mr-1" />
              UPFSDA {licence.circularReference} • Form 20: {licence.drugLicenceForm20}
            </span>
            <span className="font-mono-tabular text-slate-300">
              Stock Audited: {pharmacy.lastWeeklyUpdateDate}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateView('documents')}
              className="text-blue-300 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              Licences &amp; Counter QR
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={() => onNavigateView('admin')}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
            >
              <ShieldAlert className="w-3 h-3" />
              Owner Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigateView('home')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-extrabold text-base sm:text-lg text-[#0F172A] leading-none">
                {pharmacy.shortName}
              </div>
              <div className="text-[11px] font-semibold text-blue-600 mt-0.5">
                24×7 Trauma &amp; Critical Care • {pharmacy.city}
              </div>
            </div>
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 bg-[#F4F7FB] p-1 rounded-xl border border-slate-200"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateView(item.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 flex-1 max-w-sm justify-end">
            <div className="relative flex-1 max-w-[230px]">
              <form onSubmit={handleSearchSubmit}>
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  placeholder="Search drug or salt..."
                  aria-label="Search medicines"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#F4F7FB] border border-slate-200 focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </form>

              {searchFocused && matchingMedicines.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden z-50">
                  <div className="px-3 py-2 bg-[#F4F7FB] border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    24×7 Formulary Lookup
                  </div>
                  {matchingMedicines.map((med) => (
                    <button
                      key={med.id}
                      type="button"
                      onMouseDown={() => {
                        onSelectMedicine(med);
                        setSearchTerm('');
                      }}
                      className="w-full px-3 py-2.5 text-left hover:bg-blue-50/70 border-b border-slate-100 last:border-b-0 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0F172A] truncate">
                          {med.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {med.genericName}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold font-mono-tabular text-blue-600">
                          PTC ₹{med.ptc.toFixed(0)}
                        </div>
                        <div className="text-[10px] text-slate-500">{med.stockStatus}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-blue-600 text-white text-xs font-semibold transition-colors shrink-0"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>24×7 Call</span>
            </a>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <a
              href={pharmacy.phoneHref}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600 text-white"
              aria-label="Call 24x7 desk"
            >
              <PhoneCall className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-[#F4F7FB] text-[#0F172A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <form onSubmit={handleSearchSubmit} className="relative md:hidden">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search medicine, brand, or salt..."
                className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl bg-[#F4F7FB] border border-slate-200 focus:outline-none focus:border-blue-600"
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
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-left cursor-pointer ${
                      isActive ? 'bg-blue-600 text-white' : 'bg-[#F4F7FB] text-[#0F172A]'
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
