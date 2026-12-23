import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Heart,
  Loader2,
  Palette,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_WEBSITES } from '../data/portfolioData';
import { KineticHeading } from './KineticText';

interface WebsitesAndPricingSectionProps {
  onSelectPlan?: () => void;
}

const MOSAIC_IMAGES = [
  { img: './demos/template1/images/hero-pharmacy.jpg', label: 'Retail Store' },
  { img: './demos/template2/images/hero-clinical-pharmacy.jpg', label: 'Hospital Pharmacy' },
  { img: './demos/template3/images/hero-kashi-pharmacy.jpg', label: '3D Flagship' },
  { img: './demos/template4/images/pharmacy-dispensing.jpg', label: 'Family Store' },
  { img: './demos/template5/images/pharmacy-vials.jpg', label: '24x7 ICU' },
  { img: './demos/template1/images/pharmacy-coldchain.jpg', label: 'Cold-Chain' },
  { img: './demos/template2/images/pharmacist-up-lead.jpg', label: 'UPPC Lead' },
  { img: './demos/template3/images/pharmacist-vns-lead.jpg', label: 'Pharmacist' },
  { img: './demos/template4/images/pharmacist-lead.jpg', label: 'Apothecary' },
  { img: './demos/template5/images/pharmacist-lead.jpg', label: '24x7 Roster' },
];

export const WebsitesAndPricingSection: React.FC<WebsitesAndPricingSectionProps> = () => {
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);
  const [spotlightIdx, setSpotlightIdx] = useState(1);

  // Form state
  const [pharmacyName, setPharmacyName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [city, setCity] = useState('Lucknow');
  const [pharmacyCategory, setPharmacyCategory] = useState('Retail Pharmacy / Medical Store');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRequest, setSubmittedRequest] = useState<{
    pharmacyName: string;
    ownerPhone: string;
  } | null>(null);

  const previewFallbackWebsite = PORTFOLIO_WEBSITES[1];
  const spotlightWebsite = PORTFOLIO_WEBSITES[spotlightIdx];

  const visibleCarousel = [0, 1, 2, 3].map(
    (offset) => PORTFOLIO_WEBSITES[(carouselOffset + offset) % PORTFOLIO_WEBSITES.length]
  );

  const plans = [
    {
      name: 'Retail Store',
      badge: 'Form 20 & 21',
      price: '₹4,999',
      unit: 'one-time setup',
      desc: 'Complete UPFSDA-compliant retail pharmacy website with weekly stock, pharmacist & QR.',
      tilt: -6,
      highlight: false,
    },
    {
      name: 'Hospital PTR/PTC',
      badge: 'Popular',
      price: '₹7,999',
      unit: 'full compliance',
      desc: 'Includes PTR/PTC/MRP disclosure, weekly audit register, counter QR & admin panel.',
      tilt: 0,
      highlight: true,
    },
    {
      name: 'Custom / 24×7 Pro',
      badge: 'Bespoke',
      price: '₹11,999',
      unit: 'custom design',
      desc: 'Fully custom-designed website, 3D flagship showcase, or 24×7 ICU portal with priority setup.',
      tilt: 6,
      highlight: false,
    },
  ];

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = pharmacyName.trim();
    const trimmedPhone = ownerPhone.trim();
    if (!trimmedName || !trimmedPhone) return;

    const webhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      setSubmittedRequest(null);
      setSubmitError(
        'Form endpoint is not configured yet. Add VITE_GOOGLE_SHEETS_WEBHOOK_URL to your .env file (see google-apps-script/SETUP.md).'
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmittedRequest(null);

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        // text/plain avoids a CORS preflight OPTIONS request, which Apps Script does not handle.
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          pharmacyName: trimmedName,
          ownerPhone: trimmedPhone,
          city: city.trim(),
          pharmacyCategory,
          notes: notes.trim(),
          source: window.location.href,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with HTTP ${response.status}`);
      }

      const result = await response.json().catch(() => null);
      if (result && result.ok === false) {
        throw new Error(result.error || 'Could not save your request.');
      }

      setSubmittedRequest({ pharmacyName: trimmedName, ownerPhone: trimmedPhone });
      setPharmacyName('');
      setOwnerPhone('');
      setNotes('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `Could not submit your request: ${err.message}`
          : 'Could not submit your request. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. HORIZONTAL EXAMPLE WEBSITES CAROUSEL */}
      <section id="websites" className="py-20 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                CUSTOM DESIGNS AVAILABLE
              </div>
              <KineticHeading
                as="h2"
                className="font-display text-4xl sm:text-5xl font-extrabold text-[#0E1015] leading-[1.06]"
                lines={[
                  { text: 'Websites built for' },
                  { text: 'every pharmacy.', className: 'text-slate-400' },
                ]}
              />
              <p className="text-sm text-slate-600">
                Explore 5 live example websites we&apos;ve crafted—click any card to open it in a
                new tab. Need a completely different look? Every website can be custom designed
                beyond these examples to match your brand.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCarouselOffset(
                    (c) => (c - 1 + PORTFOLIO_WEBSITES.length) % PORTFOLIO_WEBSITES.length
                  )
                }
                aria-label="Previous website example"
                className="w-10 h-10 rounded-full border border-slate-200 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCarouselOffset((c) => (c + 1) % PORTFOLIO_WEBSITES.length)
                }
                aria-label="Next website example"
                className="w-10 h-10 rounded-full border border-slate-200 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href={PORTFOLIO_WEBSITES[0].demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold cursor-pointer inline-flex items-center"
              >
                Open Live Demo
              </a>
            </div>
          </div>

          {/* 4-Card Carousel Grid + Full 5th indicator */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleCarousel.map((site) => (
              <motion.article
                key={site.id}
                layout
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="rounded-[26px] bg-[#FAFBFD] border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] relative overflow-hidden bg-slate-900">
                    <img
                      src={site.previewImage}
                      alt={site.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white text-[#0E1015] text-[10px] font-extrabold font-mono-tabular">
                      {site.number}
                    </span>
                    <div className="absolute top-3 right-3 flex gap-1 bg-white/90 px-2 py-1 rounded-full">
                      {site.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-2.5 h-2.5 rounded-full border border-slate-300"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="text-[10px] font-semibold text-teal-300">{site.category}</div>
                      <div className="font-display font-bold text-base leading-tight">
                        {site.brandExample}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <h3 className="font-display font-bold text-sm text-[#0E1015]">{site.name}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{site.description}</p>
                  </div>
                </div>

                <div className="px-4 pb-4 flex items-center gap-2">
                  <a
                    href={site.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#0E1015] hover:bg-teal-700 text-white text-xs font-bold cursor-pointer transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Open Website
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          {/* 5 Dots + Quick Example Selector */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PORTFOLIO_WEBSITES.map((site, idx) => (
              <button
                key={site.id}
                type="button"
                onClick={() => {
                  setCarouselOffset(idx);
                  setSpotlightIdx(idx);
                }}
                className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                  carouselOffset === idx
                    ? 'bg-[#0E1015] text-white'
                    : 'bg-slate-100 text-slate-500 hover:text-[#0E1015]'
                }`}
              >
                {site.number}
              </button>
            ))}
          </div>

          {/* Custom Design Callout */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <Palette className="w-4 h-4" />
              </div>
              <p className="text-xs sm:text-sm text-slate-700">
                <strong className="text-[#0E1015]">Want something unique?</strong> These 5 sites are
                only examples of what we build. You can request a custom layout, brand palette, or
                feature set tailored specifically to your pharmacy.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                document.getElementById('get-started')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#0E1015] hover:bg-teal-700 text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
            >
              Request Custom Design <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. SPOTLIGHT MOSAIC WALL WITH ELEVATED CENTER FEATURED CARD */}
      <section className="py-20 bg-[#FAFBFD] border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative py-6">
            {/* Background Mosaic Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 opacity-45">
              {MOSAIC_IMAGES.map((tile, i) => (
                <div
                  key={i}
                  onClick={() => setSpotlightIdx(i % PORTFOLIO_WEBSITES.length)}
                  className="aspect-square rounded-2xl overflow-hidden bg-slate-200 border border-white shadow-sm cursor-pointer hover:opacity-100 transition-opacity"
                >
                  <img src={tile.img} alt={tile.label} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            {/* Elevated Center Feature Card */}
            <motion.div
              key={spotlightWebsite.id}
              initial={{ scale: 0.94, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="mt-6 sm:mt-0 sm:absolute sm:inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="pointer-events-auto relative w-full max-w-xs sm:max-w-sm rounded-[30px] overflow-hidden border-[4px] border-white shadow-[0_32px_90px_rgba(14,16,21,0.32)] bg-[#0E1015] text-white">
                <a
                  href={spotlightWebsite.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 z-20 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#0E1015] text-xs font-bold shadow cursor-pointer hover:bg-teal-50"
                >
                  <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                  Live
                </a>

                <div className="aspect-[4/3] relative">
                  <img
                    src={spotlightWebsite.previewImage}
                    alt={spotlightWebsite.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 space-y-1">
                    <div className="text-[11px] font-semibold text-teal-300">
                      {spotlightWebsite.number} • {spotlightWebsite.city}
                    </div>
                    <div className="font-display text-xl font-bold">
                      {spotlightWebsite.brandExample}
                    </div>
                    <a
                      href={spotlightWebsite.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0E1015] text-xs font-extrabold cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Inspect Live Website
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. LAUNCH PLANS (TILTED CARDS) + ELECTRIC LIME MARQUEE */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-4">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-[#0E1015]">
                <QrCode className="w-4 h-4" />
              </div>
              <KineticHeading
                as="h2"
                className="font-display text-4xl font-extrabold text-[#0E1015]"
                lines={[{ text: 'Website Plans' }]}
              />
              <p className="text-sm text-slate-600 leading-relaxed">
                Every plan delivers a complete, UPFSDA-compliant pharmacy website—built with your
                chosen or custom design, drug licences, pharmacist photo, initial stock, and counter
                QR code.
              </p>
            </div>

            {/* 3 Fanned Tilted Pricing Cards */}
            <div className="lg:col-span-8 flex flex-wrap md:flex-nowrap items-center justify-center gap-4">
              {plans.map((plan, idx) => {
                const isHov = hoveredPlan === idx;
                return (
                  <motion.div
                    key={plan.name}
                    onMouseEnter={() => setHoveredPlan(idx)}
                    onMouseLeave={() => setHoveredPlan(null)}
                    animate={{
                      rotate: isHov ? 0 : plan.tilt,
                      y: isHov ? -12 : plan.highlight ? -6 : 0,
                      scale: isHov ? 1.04 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                    onClick={() => {
                      document
                        .getElementById('get-started')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full sm:w-60 rounded-[26px] p-6 cursor-pointer shadow-xl border transition-colors ${
                      plan.highlight
                        ? 'bg-gradient-to-br from-[#F96132] to-[#EA431D] text-white border-orange-400'
                        : 'bg-white text-[#0E1015] border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold opacity-80">{plan.name}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                          plan.highlight
                            ? 'bg-white text-[#0E1015]'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>
                    <div className="font-display text-3xl font-extrabold font-mono-tabular">
                      {plan.price}
                    </div>
                    <div className="text-[11px] opacity-75 mt-0.5">{plan.unit}</div>
                    <p className="text-xs opacity-90 mt-4 leading-relaxed">{plan.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Vibrant Electric Lime Banner with Scrolling Text */}
          <div className="rounded-[28px] bg-[#ECFF72] border border-lime-300 py-8 px-4 overflow-hidden shadow-sm">
            <div className="animate-marquee-fast flex items-center gap-10">
              {[
                'Mandatory 1 Nov 2026 • UPFSDA Circular FSDA/OC/2026-27/3208',
                'Custom Pharmacy Websites Built To Order',
                'Counter QR Placard Included',
                'Weekly Stock & Batch Audits',
                'Hospital PTR & PTC Ready',
                'Mandatory 1 Nov 2026 • UPFSDA Circular FSDA/OC/2026-27/3208',
              ].map((txt, i) => (
                <div
                  key={i}
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1015] whitespace-nowrap flex items-center gap-4"
                >
                  <span>{txt}</span>
                  <span className="w-3 h-3 rounded-full bg-[#0E1015]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DUAL EDITORIAL ACTION CARDS + ONBOARDING FORM */}
      <section id="get-started" className="py-20 bg-[#FAFBFD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Dual Split Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-[30px] bg-gradient-to-br from-[#F43F5E] via-[#EC4899] to-[#FB7185] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[260px] shadow-xl"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Built For Your Pharmacy
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                  Launch your store’s UPFSDA website
                </h3>
                <p className="text-sm text-white/90 max-w-md">
                  Take inspiration from our 5 live examples or request a completely custom design—just
                  share your pharmacy details below to get started.
                </p>
              </div>
              <div className="pt-4">
                <a
                  href="#order-form"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0E1015] text-xs font-extrabold shadow"
                >
                  Start Onboarding <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-[30px] bg-white border border-slate-200 p-8 sm:p-10 flex flex-col justify-between min-h-[260px] shadow-sm"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                  Interactive Sandbox
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0E1015] leading-tight">
                  Explore 5 live example websites
                </h3>
                <p className="text-sm text-slate-600 max-w-md">
                  Test every search bar, PTR/PTC breakdown, QR placard, and Owner Admin console in
                  our interactive previewer.
                </p>
              </div>
              <div className="pt-4">
                <a
                  href={previewFallbackWebsite.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1015] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-teal-300" />
                  Open Live Demo ({previewFallbackWebsite.number})
                </a>
              </div>
            </motion.div>
          </div>

          {/* Onboarding Form */}
          <div
            id="order-form"
            className="rounded-[30px] bg-white border border-slate-200 p-6 sm:p-10 shadow-sm"
          >
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Order &amp; Custom Design
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1015]">
                  Request a Website for Your Pharmacy
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We build and configure your pharmacy website with your Form 20/21 licences,
                  appointed pharmacist photo &amp; registration number, initial medicine stock, and
                  printable counter QR placard—styled to your choice, whether inspired by our
                  examples or designed from scratch.
                </p>
              </div>

              <div className="lg:col-span-7">
                {submittedRequest && (
                  <div className="mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      Request saved for <strong>{submittedRequest.pharmacyName}</strong>. We will
                      contact you on <strong>{submittedRequest.ownerPhone}</strong> shortly.
                    </div>
                  </div>
                )}

                {submitError && (
                  <div className="mb-4 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 font-semibold flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>{submitError}</div>
                  </div>
                )}

                <form onSubmit={handleOrderSubmit} className="space-y-4 text-xs">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold mb-1.5">Pharmacy / Store Name *</label>
                      <input
                        type="text"
                        required
                        value={pharmacyName}
                        onChange={(e) => setPharmacyName(e.target.value)}
                        placeholder="e.g. Sharda Medical"
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 focus:bg-white focus:border-teal-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1.5">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={ownerPhone}
                        onChange={(e) => setOwnerPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 focus:bg-white focus:border-teal-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold mb-1.5">City / District</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 focus:bg-white focus:border-teal-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1.5">Pharmacy Type</label>
                      <select
                        value={pharmacyCategory}
                        onChange={(e) => setPharmacyCategory(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 focus:bg-white focus:border-teal-600 focus:outline-none"
                      >
                        <option>Retail Pharmacy / Medical Store</option>
                        <option>Hospital / In-Patient Pharmacy (PTR/PTC)</option>
                        <option>24×7 Emergency &amp; Trauma Pharmacy</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold mb-1.5">Notes / Design Ideas (Optional)</label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share preferred colors, layout ideas, custom domain, or references..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 focus:bg-white focus:border-teal-600 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <motion.button
                      whileHover={isSubmitting ? undefined : { scale: 1.02 }}
                      whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 py-3 px-6 rounded-full bg-[#0E1015] hover:bg-teal-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold cursor-pointer transition-colors"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Request...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Request Website Setup
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
