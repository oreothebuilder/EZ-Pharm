import { useState } from 'react';
import { Globe, Menu, Sparkles, X } from 'lucide-react';
import { BentoStoryAndChecklist } from './components/BentoStoryAndChecklist';
import { DisclosuresAndVisionSection } from './components/DisclosuresAndVisionSection';
import { HeroFanSection } from './components/HeroFanSection';
import { NotificationBannerCarousel } from './components/NotificationBannerCarousel';
import { StackedDeckSection } from './components/StackedDeckSection';
import { TemplatePreviewModal } from './components/TemplatePreviewModal';
import { TemplatesAndPricingSection } from './components/TemplatesAndPricingSection';
import { PORTFOLIO_TEMPLATES, TemplateShowcaseItem } from './data/portfolioData';

export function App() {
  const [previewTemplate, setPreviewTemplate] = useState<TemplateShowcaseItem | null>(null);
  const [checkedIds, setCheckedIds] = useState<string[]>(['chk-1', 'chk-2', 'chk-3']);
  const [selectedTemplateId, setSelectedTemplateId] = useState('template2');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectTemplateForOrder = (tpl: TemplateShowcaseItem) => {
    setSelectedTemplateId(tpl.id);
    const el = document.getElementById('get-started');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0E1015]">
      {/* MINIMAL GALLERY HEADER (matching Pallet Ross aesthetic) */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 via-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Globe className="w-4 h-4" />
            </div>
            <span className="font-display font-extrabold text-base tracking-tight text-[#0E1015]">
              PharmWeb
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold text-slate-600">
            <a href="#notification" className="hover:text-[#0E1015] transition-colors">
              UPFSDA Notice
            </a>
            <a
              href="#templates"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[#0E1015] font-bold hover:bg-slate-200 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-teal-600" />
              5 Live Templates
            </a>
            <a href="#disclosures" className="hover:text-[#0E1015] transition-colors">
              5 Disclosures
            </a>
            <a href="#pricing-rules" className="hover:text-[#0E1015] transition-colors">
              PTR &amp; PTC Rules
            </a>
            <a href="#checklist" className="hover:text-[#0E1015] transition-colors">
              Checklist
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#get-started"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-[#0E1015] hover:bg-slate-800 text-white text-xs font-bold transition-colors"
            >
              Get Started
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-3 grid grid-cols-2 gap-2 text-xs font-semibold">
            <a
              href="#notification"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-slate-50"
            >
              UPFSDA Notice
            </a>
            <a
              href="#templates"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-slate-50"
            >
              5 Live Templates
            </a>
            <a
              href="#disclosures"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-slate-50"
            >
              5 Disclosures
            </a>
            <a
              href="#checklist"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-slate-50"
            >
              Checklist
            </a>
            <a
              href="#get-started"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 p-2.5 rounded-xl bg-[#0E1015] text-white text-center"
            >
              Launch Your Website
            </a>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 1. Hero with Kinetic Headline + Fanned 5-Card Arc */}
        <HeroFanSection onPreviewTemplate={setPreviewTemplate} />

        {/* 2. Split Showcase with Interactive Stacked Card Deck */}
        <StackedDeckSection
          onPreviewTemplate={setPreviewTemplate}
          onSelectTemplate={handleSelectTemplateForOrder}
        />

        {/* 3. Vibrant Notification Carousel + Regulatory Authority Marquee */}
        <NotificationBannerCarousel />

        {/* 4. Kinetic Statement + Fanned 5 Disclosures + Tabbed Folder & Icon Cluster */}
        <DisclosuresAndVisionSection onPreviewTemplate={setPreviewTemplate} />

        {/* 5. Asymmetric Bento Story Grid (PTR/PTC, 214 Hospitals, Billing Software, 10-Pt Checklist) */}
        <BentoStoryAndChecklist checkedIds={checkedIds} onToggleCheck={toggleCheck} />

        {/* 6. Horizontal Template Carousel + Spotlight Mosaic + Tilted Plans + Lime Banner + Onboarding */}
        <TemplatesAndPricingSection
          onPreviewTemplate={setPreviewTemplate}
          selectedTemplateId={selectedTemplateId}
          onSelectTemplateId={setSelectedTemplateId}
        />
      </main>

      {/* CLEAN EDITORIAL FOOTER (matching 00:42 in video) */}
      <footer className="bg-white border-t border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <div className="font-display font-extrabold text-xl text-[#0E1015]">
                Your pharmacy, compliant.
              </div>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                UPFSDA Circular FSDA/OC/2026-27/3208 aware pharmacy website templates with weekly
                stock reconciliation, PTR/PTC disclosure, and printable counter QR codes. Verify
                original circulars with your drug licensing authority.
              </p>
            </div>

            <div className="md:col-span-2 space-y-2 text-xs">
              <div className="font-bold text-[#0E1015]">Templates</div>
              <ul className="space-y-1.5 text-slate-500">
                {PORTFOLIO_TEMPLATES.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(t)}
                      className="hover:text-[#0E1015] cursor-pointer"
                    >
                      {t.number}: {t.brandExample}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2 text-xs">
              <div className="font-bold text-[#0E1015]">UPFSDA Sections</div>
              <ul className="space-y-1.5 text-slate-500">
                <li>
                  <a href="#notification" className="hover:text-[#0E1015]">
                    Notification Takeaways
                  </a>
                </li>
                <li>
                  <a href="#disclosures" className="hover:text-[#0E1015]">
                    5 Mandatory Disclosures
                  </a>
                </li>
                <li>
                  <a href="#pricing-rules" className="hover:text-[#0E1015]">
                    PTR, PTC &amp; MRP Rules
                  </a>
                </li>
                <li>
                  <a href="#checklist" className="hover:text-[#0E1015]">
                    10-Point Compliance Checklist
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2 text-xs">
              <div className="font-bold text-[#0E1015]">Get Started</div>
              <ul className="space-y-1.5 text-slate-500">
                <li>
                  <a href="#get-started" className="hover:text-[#0E1015]">
                    Order Setup
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(PORTFOLIO_TEMPLATES[1])}
                    className="hover:text-[#0E1015] cursor-pointer"
                  >
                    Demo T2 (Hospital)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} PharmWeb Studio. All rights reserved.</span>
            <span>Templates 01–05 Ready for Retail &amp; Hospital Pharmacies</span>
          </div>
        </div>
      </footer>

      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onSelectTemplate={handleSelectTemplateForOrder}
        onSwitchTemplate={(tpl) => setPreviewTemplate(tpl)}
      />
    </div>
  );
}

export default App;
