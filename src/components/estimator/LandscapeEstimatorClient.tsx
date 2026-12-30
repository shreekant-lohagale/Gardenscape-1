'use client';

import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CalendarClock,
  Check,
  Compass,
  Home,
  Hotel,
  Mail,
  MapPin,
  MessageCircle,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Sparkles,
  Trees,
} from 'lucide-react';
import {
  ADDON_MODULES,
  AREA_PRESETS,
  FINISH_TIERS,
  PROPERTY_OPTIONS,
  PUNE_LOCALITIES,
  formatINR,
  type EstimatorMode,
  type FinishTierId,
  type PropertyTypeId,
} from '@/data/estimator';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';

const PROPERTY_ICONS: Record<PropertyTypeId, typeof Home> = {
  villa: Home,
  hospitality: Hotel,
  society: Trees,
  commercial: Building2,
};

export function LandscapeEstimatorClient() {
  const [mode, setMode] = useState<EstimatorMode>('turnkey');
  const [propertyId, setPropertyId] = useState<PropertyTypeId>('villa');
  const [tierId, setTierId] = useState<FinishTierId>('signature');
  const [area, setArea] = useState<number>(1200);
  const [locality, setLocality] = useState<string>(PUNE_LOCALITIES[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['drip-irrigation']);
  const [selectedDesk, setSelectedDesk] = useState<'primary' | 'secondary'>('primary');

  // Pre-select property type (and optional mode) when arriving from mobile quick-launch links
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const propParam = params.get('property') as PropertyTypeId | null;
    if (propParam) {
      const matched = PROPERTY_OPTIONS.find((p) => p.id === propParam);
      if (matched) {
        setPropertyId(matched.id);
        setArea(matched.defaultArea);
      }
    }

    const modeParam = params.get('mode');
    if (modeParam === 'amc' || modeParam === 'turnkey') {
      setMode(modeParam);
    }
  }, []);

  const property = useMemo(
    () => PROPERTY_OPTIONS.find((p) => p.id === propertyId) ?? PROPERTY_OPTIONS[0],
    [propertyId]
  );

  const tier = useMemo(
    () => FINISH_TIERS.find((t) => t.id === tierId) ?? FINISH_TIERS[1],
    [tierId]
  );

  const availableAddons = useMemo(
    () => ADDON_MODULES.filter((mod) => mod.modes.includes(mode)),
    [mode]
  );

  const activeAddons = useMemo(
    () => availableAddons.filter((mod) => selectedAddons.includes(mod.id)),
    [availableAddons, selectedAddons]
  );

  const handlePropertyChange = (nextId: PropertyTypeId) => {
    setPropertyId(nextId);
    const nextProp = PROPERTY_OPTIONS.find((p) => p.id === nextId);
    if (nextProp) {
      setArea(nextProp.defaultArea);
    }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setMode('turnkey');
    setPropertyId('villa');
    setTierId('signature');
    setArea(1200);
    setLocality(PUNE_LOCALITIES[0]);
    setSelectedAddons(['drip-irrigation']);
  };

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  // Live Indicative Cost Calculation
  const estimate = useMemo(() => {
    if (mode === 'turnkey') {
      const baseMin = area * tier.turnkeyRateMin * property.multiplier;
      const baseMax = area * tier.turnkeyRateMax * property.multiplier;

      let addonMin = 0;
      let addonMax = 0;
      activeAddons.forEach((mod) => {
        if (mod.type === 'per_sqft') {
          addonMin += area * mod.minCost;
          addonMax += area * mod.maxCost;
        } else {
          addonMin += mod.minCost;
          addonMax += mod.maxCost;
        }
      });

      const totalMin = baseMin + addonMin;
      const totalMax = baseMax + addonMax;

      const minWeeks = Math.max(
        2,
        Math.round(area / 1200) + (tierId === 'architectural' ? 2 : 1)
      );
      const maxWeeks = minWeeks + (tierId === 'architectural' ? 3 : 2);

      return {
        totalMin,
        totalMax,
        unitLabel: 'Indicative Turnkey Budget',
        timeline: `${minWeeks}–${maxWeeks} Weeks Execution`,
        visitsNote: 'Includes site grading, soil enrichment & handover guide',
      };
    } else {
      const rawMin = area * tier.amcRateMin * property.multiplier;
      const rawMax = area * tier.amcRateMax * property.multiplier;

      let addonMin = 0;
      let addonMax = 0;
      activeAddons.forEach((mod) => {
        addonMin += mod.minCost;
        addonMax += mod.maxCost;
      });

      const totalMin = Math.max(property.amcMinMonthly, rawMin) + addonMin;
      const totalMax = Math.max(property.amcMinMonthly * 1.35, rawMax) + addonMax;

      return {
        totalMin,
        totalMax,
        unitLabel: 'Indicative Monthly AMC Retainer',
        timeline:
          area >= 5000
            ? 'Dedicated On-Site Staff / Weekly Audit'
            : '4–8 Scheduled Visits / Month',
        visitsNote: 'Annual contracts receive priority seasonal plant replacement',
      };
    }
  }, [mode, area, tier, tierId, property, activeAddons]);

  const activeWaNumber = selectedDesk === 'primary' ? CONTACT.wa1 : CONTACT.wa2;

  const whatsappBrief = useMemo(() => {
    const addonNames =
      activeAddons.length > 0 ? activeAddons.map((a) => a.label).join(', ') : 'None';

    return [
      'Hello Gardenscape Agritech! I used your Pune Project Estimator and would like a site visit / formal quote:',
      '',
      `• Service: ${
        mode === 'turnkey' ? 'Turnkey Landscaping Execution' : 'Garden Maintenance (AMC)'
      }`,
      `• Property Type: ${property.label}`,
      `• Location: ${locality}`,
      `• Approx. Area: ${area.toLocaleString('en-IN')} sq. ft.`,
      `• Tier: ${tier.label}`,
      `• Selected Modules: ${addonNames}`,
      `• Indicative Estimate: ${formatINR(estimate.totalMin)} – ${formatINR(
        estimate.totalMax
      )}${mode === 'amc' ? ' / month' : ''}`,
      '',
      'Please let me know a convenient slot for a consultation.',
    ].join('\n');
  }, [mode, property.label, locality, area, tier.label, activeAddons, estimate]);

  const waUrl = getWhatsAppUrl(activeWaNumber, whatsappBrief);
  const gmailUrl = getGmailComposeUrl(
    CONTACT.email,
    `Pune ${mode === 'turnkey' ? 'Landscaping' : 'AMC'} Estimate — ${property.label} (${locality})`,
    whatsappBrief
  );

  return (
    <main className="gs-grain relative overflow-hidden pt-8 pb-24 sm:pt-12 sm:pb-28 bg-[#F5F2E9] min-h-screen">
      {/* Ambient Botanical Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-20 w-[440px] h-[440px] rounded-full bg-[#829B45]/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 w-[460px] h-[460px] rounded-full bg-[#D5A04B]/12 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Calculator</span>
          </button>
        </div>

        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
              <span className="uiverse-pulse-dot" />
              <span>Interactive Pune Site Planner</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
              Landscape &amp; AMC{' '}
              <span className="italic font-medium gs-text-shimmer pr-1">Cost Estimator</span>
            </h1>

            <p className="text-sm sm:text-base text-[#152E20]/74 leading-relaxed">
              Configure your property type, area, and finish tier to get an instant planning
              budget—then send your exact scope straight to our Pune team for a site visit.
            </p>
          </div>

          {/* Mode Toggle: Turnkey Execution vs Monthly AMC */}
          <div
            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#EBE6D8]/90 border border-[#234B35]/12 self-start lg:self-end max-w-full overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Choose estimation mode"
          >
            {(
              [
                { id: 'turnkey', label: 'Turnkey Execution', icon: Compass },
                { id: 'amc', label: 'Garden Maintenance (AMC)', icon: CalendarClock },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    active ? 'text-[#F5F2E9]' : 'text-[#152E20]/75 hover:text-[#152E20]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="estimator-mode-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#152E20] shadow-sm"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-4 h-4 ${
                      active ? 'text-[#D5A04B]' : 'text-[#829B45]'
                    }`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Estimator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT 7 COLUMNS — CONFIGURATION CONTROLS */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Property Type */}
            <section className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-5 sm:p-7 shadow-[0_12px_36px_-20px_rgba(21,46,32,0.16)] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                  01 / Property Type
                </p>
                <span className="text-xs font-semibold text-[#234B35]">{property.label}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROPERTY_OPTIONS.map((opt) => {
                  const Icon = PROPERTY_ICONS[opt.id];
                  const active = opt.id === propertyId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handlePropertyChange(opt.id)}
                      className={`text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 active:scale-[0.985] ${
                        active
                          ? 'bg-[#152E20] text-[#F5F2E9] border-[#152E20] shadow-md'
                          : 'bg-[#FAF8F2] text-[#152E20] border-[#234B35]/12 hover:border-[#234B35]/40'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-[#D5A04B]/20 text-[#D5A04B]'
                            : 'bg-[#234B35]/10 text-[#234B35]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold leading-snug">{opt.label}</p>
                        <p
                          className={`text-xs mt-1 leading-relaxed ${
                            active ? 'text-[#F5F2E9]/72' : 'text-[#152E20]/65'
                          }`}
                        >
                          {opt.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Area Slider & Locality */}
            <section className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-5 sm:p-7 shadow-[0_12px_36px_-20px_rgba(21,46,32,0.16)] space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                      02 / Landscape Area
                    </p>
                    <p className="text-xs text-[#152E20]/65 mt-0.5">
                      Drag the slider or tap a quick size preset
                    </p>
                  </div>
                  <div className="inline-flex items-baseline gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FAF8F2] border border-[#234B35]/15">
                    <Ruler className="w-3.5 h-3.5 text-[#D5A04B]" />
                    <span className="font-serif text-2xl font-bold text-[#152E20]">
                      {area.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-semibold text-[#82977A]">sq. ft.</span>
                  </div>
                </div>

                <input
                  type="range"
                  min={property.minArea}
                  max={property.maxArea}
                  step={100}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  aria-label="Approximate landscape area in square feet"
                  className="w-full h-2 rounded-full appearance-none cursor-pointer bg-[#EBE6D8] accent-[#234B35]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {AREA_PRESETS.filter(
                      (p) => p >= property.minArea && p <= property.maxArea
                    ).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setArea(preset)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors active:scale-95 ${
                          area === preset
                            ? 'bg-[#234B35] text-[#F5F2E9] border-[#234B35]'
                            : 'bg-[#FAF8F2] text-[#234B35] border-[#234B35]/14 hover:border-[#234B35]'
                        }`}
                      >
                        {preset.toLocaleString('en-IN')} sq.ft.
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#82977A]">
                    Max {property.maxArea.toLocaleString('en-IN')} sq.ft.
                  </span>
                </div>
              </div>

              {/* Locality Picker */}
              <div className="pt-5 border-t border-[#234B35]/10 space-y-2.5">
                <label
                  htmlFor="pune-locality"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D5A04B]" />
                  <span>Pune Service Zone</span>
                </label>
                <select
                  id="pune-locality"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="uiverse-input w-full px-4 py-3 rounded-xl bg-[#FAF8F2] border border-[#234B35]/16 text-sm font-semibold text-[#152E20]"
                >
                  {PUNE_LOCALITIES.map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            {/* Step 3: Finish & Execution Tier */}
            <section className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-5 sm:p-7 shadow-[0_12px_36px_-20px_rgba(21,46,32,0.16)] space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                03 / Specification Tier
              </p>

              <div className="grid grid-cols-1 gap-3">
                {FINISH_TIERS.map((t) => {
                  const active = t.id === tierId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTierId(t.id)}
                      className={`text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 active:scale-[0.99] ${
                        active
                          ? 'bg-[#FAF8F2] border-[#234B35] ring-2 ring-[#829B45]/35 shadow-sm'
                          : 'bg-white border-[#234B35]/12 hover:border-[#234B35]/35'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                              active
                                ? 'bg-[#234B35] border-[#234B35] text-[#D5A04B]'
                                : 'border-[#234B35]/30'
                            }`}
                          >
                            {active && <Check className="w-3 h-3" />}
                          </span>
                          <span className="font-serif text-xl font-bold text-[#152E20]">
                            {t.label}
                          </span>
                        </div>

                        <span className="text-xs font-bold text-[#234B35] px-2.5 py-1 rounded-lg bg-[#234B35]/8">
                          {mode === 'turnkey'
                            ? `₹${t.turnkeyRateMin}–₹${t.turnkeyRateMax} / sq.ft.`
                            : `₹${t.amcRateMin}–₹${t.amcRateMax} / sq.ft. mo`}
                        </span>
                      </div>

                      <p className="text-xs sm:text-[13px] text-[#152E20]/72 mt-2">
                        {t.tagline}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-3">
                        {t.highlights.map((h) => (
                          <span
                            key={h}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#234B35] bg-[#F5F2E9] px-2.5 py-1 rounded-lg"
                          >
                            <Check className="w-3 h-3 text-[#829B45]" />
                            <span>{h}</span>
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 4: Optional Add-on Modules */}
            <section className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-5 sm:p-7 shadow-[0_12px_36px_-20px_rgba(21,46,32,0.16)] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                  04 / Optional Scope Add-Ons
                </p>
                <span className="text-xs font-semibold text-[#82977A]">
                  {activeAddons.length} selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {availableAddons.map((mod) => {
                  const checked = selectedAddons.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleAddon(mod.id)}
                      className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3 active:scale-[0.985] ${
                        checked
                          ? 'bg-[#234B35]/6 border-[#234B35] shadow-xs'
                          : 'bg-[#FAF8F2]/80 border-[#234B35]/12 hover:border-[#234B35]/35'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                          checked
                            ? 'bg-[#234B35] border-[#234B35] text-[#D5A04B]'
                            : 'bg-white border-[#234B35]/25'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-[#152E20] leading-snug">
                          {mod.label}
                        </p>
                        <p className="text-[11px] text-[#152E20]/68 mt-1 leading-relaxed">
                          {mod.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* RIGHT 5 COLUMNS — STICKY DARK ARCHITECTURAL ESTIMATE SUMMARY */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              onMouseMove={handleSpotlightMove}
              className="uiverse-card-dark rounded-[2rem] p-6 sm:p-8 text-[#F5F2E9] shadow-2xl space-y-6"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D5A04B]/16 border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{estimate.unitLabel}</span>
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${estimate.totalMin}-${estimate.totalMax}-${mode}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="pt-1"
                  >
                    <p className="font-serif text-4xl sm:text-[2.85rem] font-semibold tracking-tight leading-none text-[#F5F2E9]">
                      {formatINR(estimate.totalMin)}{' '}
                      <span className="text-[#D5A04B] font-normal">–</span>{' '}
                      {formatINR(estimate.totalMax)}
                    </p>
                    {mode === 'amc' && (
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A04B] mt-2">
                        Per Month (Indicative Retainer)
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>

                <p className="text-xs text-[#F5F2E9]/72 pt-1">{estimate.timeline}</p>
              </div>

              {/* Scope Breakdown */}
              <div className="rounded-2xl bg-[#F5F2E9]/[0.05] border border-[#F5F2E9]/12 p-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#F5F2E9]/65">Property</span>
                  <span className="font-semibold text-[#F5F2E9]">{property.label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#F5F2E9]/65">Pune Zone</span>
                  <span className="font-semibold text-[#F5F2E9]">{locality}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#F5F2E9]/65">Area</span>
                  <span className="font-semibold text-[#F5F2E9]">
                    {area.toLocaleString('en-IN')} sq. ft.
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#F5F2E9]/65">Tier</span>
                  <span className="font-semibold text-[#D5A04B]">{tier.label}</span>
                </div>
                {activeAddons.length > 0 && (
                  <div className="pt-2 border-t border-[#F5F2E9]/10 space-y-1">
                    <span className="text-[#F5F2E9]/65 block">Included Modules:</span>
                    <p className="font-medium text-[#F5F2E9]/90 leading-relaxed">
                      {activeAddons.map((a) => a.label).join(' • ')}
                    </p>
                  </div>
                )}
              </div>

              {/* WhatsApp Desk Selector */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5F2E9]/60">
                  Send Estimate To
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDesk('primary')}
                    className={`px-3 py-2 rounded-xl text-left border transition-colors ${
                      selectedDesk === 'primary'
                        ? 'bg-[#D5A04B]/18 border-[#D5A04B] text-[#F5F2E9]'
                        : 'bg-[#F5F2E9]/[0.04] border-[#F5F2E9]/14 text-[#F5F2E9]/70 hover:text-[#F5F2E9]'
                    }`}
                  >
                    <p className="text-[11px] font-bold">Primary Desk</p>
                    <p className="text-[10px] opacity-80">{CONTACT.phone1Display}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDesk('secondary')}
                    className={`px-3 py-2 rounded-xl text-left border transition-colors ${
                      selectedDesk === 'secondary'
                        ? 'bg-[#D5A04B]/18 border-[#D5A04B] text-[#F5F2E9]'
                        : 'bg-[#F5F2E9]/[0.04] border-[#F5F2E9]/14 text-[#F5F2E9]/70 hover:text-[#F5F2E9]'
                    }`}
                  >
                    <p className="text-[11px] font-bold">Secondary Desk</p>
                    <p className="text-[10px] opacity-80">{CONTACT.phone2Display}</p>
                  </button>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp w-full py-3.5 px-5 rounded-xl text-sm font-semibold active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Estimate on WhatsApp</span>
                </a>

                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/20 hover:border-[#D5A04B] text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email BOQ Brief</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Honest Planning Note */}
              <div className="pt-4 border-t border-[#F5F2E9]/12 flex items-start gap-2.5 text-[11px] text-[#F5F2E9]/68 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                <span>
                  {estimate.visitsNote}. Figures are indicative Pune planning ranges—exact BOQ
                  pricing is confirmed after a quick on-site inspection.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}