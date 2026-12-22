import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileCheck2,
  Menu,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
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
    { id: 'medicines', label: 'Medicines' },
    { id: 'pharmacist', label: 'Pharmacist' },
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
      {/* Top Compliance Ticker */}
      <div className="bg-[#0B1120] text-slate-200 border-b border-indigo-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              UPFSDA Circular {licence.circularReference}
            </span>
            <span className="hidden md:inline text-slate-400">
              Form 20: {licence.drugLicenceForm20} • Form 21: {licence.drugLicenceForm21}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tabular text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Weekly Audited: {pharmacy.lastWeeklyUpdateDate}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateView('documents')}
              className="inline-flex items-center gap-1 text-cyan-200 hover:text-white transition-colors cursor-pointer"
            >
              <FileCheck2 className="w-3 h-3" />
              3D Licence &amp; QR
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={() => onNavigateView('admin')}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ShieldAlert className="w-3 h-3" />
              Owner Admin
            </button>
          </div>
        </div>
      </div>

      {/* Frosted Glass Sticky Bar */}
      <div className="bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_6px_30px_rgba(11,17,32,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigateView('home')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B1120] via-indigo-900 to-cyan-700 flex items-center justify-center text-white shadow-md group-hover:shadow-indigo-500/25 transition-shadow">
              <Sparkles className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <div className="font-display font-bold text-base sm:text-lg text-[#0B1120] leading-none">
                {pharmacy.shortName}
              </div>
              <div className="text-[11px] font-medium text-indigo-600 mt-0.5">
                {pharmacy.city}, UP • Est. {pharmacy.establishedYear}
              </div>
            </div>
          </motion.button>

          {/* Animated Sliding Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 bg-slate-100/90 p-1 rounded-full border border-slate-200/80"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateView(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-[#0B1120]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="kashi-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0B1120] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Search & Call CTA */}
          <div className="hidden md:flex items-center gap-2.5 flex-1 max-w-sm justify-end">
            <div className="relative flex-1 max-w-[235px]">
              <form onSubmit={handleSearchSubmit}>
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  placeholder="Search drug, salt, brand..."
                  aria-label="Search medicines"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-slate-100/90 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none transition-all"
                />
              </form>

              <AnimatePresence>
                {searchFocused && matchingMedicines.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden z-50"
                  >
                    <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                      Instant Stock &amp; PTR/PTC
                    </div>
                    {matchingMedicines.map((med) => (
                      <button
                        key={med.id}
                        type="button"
                        onMouseDown={() => {
                          onSelectMedicine(med);
                          setSearchTerm('');
                        }}
                        className="w-full px-3 py-2.5 text-left hover:bg-indigo-50/60 border-b border-slate-100 last:border-b-0 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#0B1120] truncate">
                            {med.name}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {med.genericName}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-xs font-bold font-mono-tabular text-indigo-600">
                            PTC ₹{med.ptc.toFixed(0)}
                          </div>
                          <div className="text-[10px] text-slate-500">{med.stockStatus}</div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.a
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 shrink-0"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Pharmacy</span>
            </motion.a>
          </div>

          {/* Mobile Buttons */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={pharmacy.phoneHref}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-indigo-600 text-white"
              aria-label="Call pharmacy"
            >
              <PhoneCall className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 text-[#0B1120] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="xl:hidden border-t border-slate-200 bg-white overflow-hidden"
            >
              <div className="px-4 py-4 space-y-3">
                <form onSubmit={handleSearchSubmit} className="relative md:hidden">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search medicine, brand, or generic..."
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl bg-slate-100 border border-slate-200 focus:outline-none focus:border-indigo-500"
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
                          isActive
                            ? 'bg-[#0B1120] text-white'
                            : 'bg-slate-100 text-[#0B1120] hover:bg-indigo-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
