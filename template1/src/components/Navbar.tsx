import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Lock,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { MedicineRecord, PharmacyInfo } from '../types/pharmacy';

export type ActiveView =
  | 'home'
  | 'about'
  | 'medicines'
  | 'pharmacist'
  | 'documents'
  | 'contact'
  | 'admin';

interface NavbarProps {
  pharmacy: PharmacyInfo;
  medicines: MedicineRecord[];
  activeView: ActiveView;
  onNavigateView: (view: ActiveView) => void;
  onSelectMedicine: (medicine: MedicineRecord) => void;
  onQuickSearchSubmit: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  pharmacy,
  medicines,
  activeView,
  onNavigateView,
  onSelectMedicine,
  onQuickSearchSubmit,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return medicines
      .filter(
        (m) =>
          m.medicineName.toLowerCase().includes(q) ||
          m.brandName.toLowerCase().includes(q) ||
          m.genericName.toLowerCase().includes(q) ||
          m.manufacturer.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [medicines, searchQuery]);

  const handleNavClick = (view: ActiveView) => {
    setMobileMenuOpen(false);
    onNavigateView(view);
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    onQuickSearchSubmit(searchQuery.trim());
  };

  const navItems: Array<{ view: ActiveView; label: string }> = [
    { view: 'home', label: 'Home' },
    { view: 'about', label: 'About Us' },
    { view: 'medicines', label: 'Medicines / Stock' },
    { view: 'pharmacist', label: 'Our Pharmacist' },
    { view: 'documents', label: 'Licences & Docs' },
    { view: 'contact', label: 'Contact Us' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#0A2540] text-white/90 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#2DD4BF]" />
              <span className="truncate max-w-[260px] sm:max-w-none">
                {pharmacy.addressLine1}, {pharmacy.city}
              </span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/80">
              <Clock className="w-3.5 h-3.5 text-[#2DD4BF]" />
              {pharmacy.weekdayHours}
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <a
              href={`mailto:${pharmacy.email}`}
              className="hidden sm:inline-block hover:text-[#2DD4BF] transition-colors"
            >
              {pharmacy.email}
            </a>
            <button
              onClick={() => handleNavClick('admin')}
              className="inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors cursor-pointer"
              title="Owner Admin Dashboard"
            >
              <Lock className="w-3 h-3 text-[#2DD4BF]" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(10,37,64,0.04)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3">
          {/* Brand Logo + Name */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0A2540] flex items-center justify-center shadow-sm group-hover:bg-[#0D9488] transition-colors">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-[#0A2540] leading-tight whitespace-nowrap">
                {pharmacy.name}
              </div>
              <div className="text-[10px] font-medium text-[#0D9488] tracking-wide uppercase flex items-center gap-1 whitespace-nowrap">
                <ShieldCheck className="w-3 h-3" />
                Licensed Pharmacy
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`px-2.5 xl:px-3 py-2 rounded-full text-xs xl:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white bg-[#0D9488]'
                      : 'text-slate-600 hover:text-[#0A2540] hover:bg-[#F3F8FC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Search & Call CTA */}
          <div className="flex items-center gap-2">
            <div ref={searchRef} className="relative">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Search medicines and brands"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-slate-200 bg-[#F5F9FC] hover:border-[#0D9488]/50 text-slate-600 hover:text-[#0A2540] text-xs transition-all cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#0D9488]" />
                <span className="hidden 2xl:inline text-slate-500">Search stock...</span>
              </button>

              {searchOpen && (
                <div className="absolute right-0 mt-2 w-[310px] sm:w-[380px] bg-white rounded-2xl border border-slate-200 shadow-2xl p-3 z-50">
                  <form onSubmit={handleSearchFormSubmit} className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        autoFocus
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search medicine, brand, generic..."
                        className="w-full pl-9 pr-3 py-2 text-sm bg-[#F5F9FC] border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-xl bg-[#0A2540] text-white text-xs font-semibold hover:bg-[#0D9488] transition-colors cursor-pointer"
                    >
                      All
                    </button>
                  </form>

                  {searchQuery.trim() && (
                    <div className="mt-2.5 divide-y divide-slate-100 max-h-72 overflow-y-auto">
                      {searchResults.length === 0 ? (
                        <div className="py-4 text-center text-xs text-slate-500">
                          No matching medicines found. Try viewing the full directory.
                        </div>
                      ) : (
                        searchResults.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              onSelectMedicine(item);
                            }}
                            className="w-full text-left py-2.5 px-2 hover:bg-[#F5F9FC] rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[#0A2540] truncate">
                                {item.medicineName}
                              </div>
                              <div className="text-xs text-slate-500 truncate">
                                {item.genericName} • {item.manufacturer}
                              </div>
                            </div>
                            <span
                              className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                                item.stockStatus === 'In Stock'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : item.stockStatus === 'Low Stock'
                                    ? 'bg-amber-50 text-amber-700'
                                    : 'bg-rose-50 text-rose-700'
                              }`}
                            >
                              {item.stockStatus}
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <a
              href={pharmacy.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all shadow-sm group"
            >
              <Phone className="w-3.5 h-3.5 text-[#2DD4BF] group-hover:text-white transition-colors" />
              <span>CALL PHARMACY</span>
              <span className="w-6 h-6 rounded-full bg-white text-[#0A2540] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3 h-3" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#0A2540] hover:bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  activeView === item.view
                    ? 'bg-[#0D9488] text-white font-semibold'
                    : 'text-[#0A2540] hover:bg-[#F5F9FC]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <a
                href={pharmacy.phoneHref}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#0A2540] text-white text-sm font-semibold"
              >
                <Phone className="w-4 h-4 text-[#2DD4BF]" />
                Call {pharmacy.phone}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
