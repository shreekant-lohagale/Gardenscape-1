'use client';

import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Expand,
  Layers,
  LayoutGrid,
  Leaf,
  Rows3,
  ShieldCheck,
  Sparkles,
  Sprout,
  X,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { BENTO_SPACES } from '@/data/content';
import { useCart } from '@/context/CartContext';

type BentoSpace = (typeof BENTO_SPACES)[number];

const STANDARD_SCOPE_HIGHLIGHTS = [
  'Site topography, sunlight & drainage assessment',
  'Architectural layout & planting theme curation',
  'Acclimatized nursery specimens & statement planters',
  'Enriched organic soil, cocopeat & irrigation setup',
  'Optional ongoing garden care & seasonal maintenance',
];

const EXECUTION_PILLARS = [
  {
    icon: Compass,
    title: 'Site-First Engineering',
    desc: 'Every layout is calibrated to natural sunlight, wind corridors, and drainage slopes.',
  },
  {
    icon: Sprout,
    title: 'Acclimatized Nursery Stock',
    desc: 'Hardened indoor & outdoor specimens selected directly to thrive from day one.',
  },
  {
    icon: ShieldCheck,
    title: 'Single-Team Accountability',
    desc: 'One dedicated team from blueprint planning through execution and long-term care.',
  },
];

export function SpacesBentoSection() {
  const { jumpToContactWithSelection } = useCart();

  const sectionRef = useRef<HTMLElement | null>(null);

  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'bento' | 'editorial'>('bento');
  const [selectedSpace, setSelectedSpace] = useState<BentoSpace | null>(null);

  // Dynamically derive filter tabs from BENTO_SPACES without hardcoding clientType strings
  const filterTabs = useMemo(() => {
    const uniqueTypes = Array.from(
      new Set(BENTO_SPACES.map((space) => space.clientType).filter(Boolean))
    );
    return ['All', ...uniqueTypes];
  }, []);

  const filteredSpaces = useMemo(() => {
    if (activeFilter === 'All') return BENTO_SPACES;
    return BENTO_SPACES.filter((space) => space.clientType === activeFilter);
  }, [activeFilter]);

  // GSAP ScrollTrigger choreography for header, ambient background & bottom pillars
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Header masked reveal
      gsap.from('.gs-bento-heading-line', {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.gs-bento-fade', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Staggered bottom engineering strip reveal
      gsap.from('.gs-pillar-card', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-pillars-strip',
          start: 'top 86%',
          once: true,
        },
      });

      // Subtle scrubbed architectural grid drift
      gsap.to('.gs-bento-bg-lines', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Close lightbox on Escape & manage scroll lock
  useEffect(() => {
    if (!selectedSpace) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedSpace(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedSpace]);

  // Cursor-tracking warm ochre spotlight coordinate updater for Uiverse card glow
  const handleCardSpotlight = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handlePlanSpace = (space: BentoSpace) => {
    setSelectedSpace(null);
    jumpToContactWithSelection('Landscape Execution', space.clientType);
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="gs-grain relative overflow-hidden py-20 sm:py-28 bg-[#FAF8F2]"
    >
      {/* Ambient Architectural Contour Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-12 -right-24 w-[420px] h-[420px] rounded-full bg-[#829B45]/10 blur-[110px]" />
        <div className="absolute bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#D5A04B]/12 blur-[110px]" />

        <svg
          className="gs-bento-bg-lines absolute inset-0 w-full h-full opacity-[0.05] text-[#234B35]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 220 C 320 110, 620 350, 1020 180 C 1220 95, 1380 170, 1520 130"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 660 C 290 540, 680 760, 1080 610 C 1280 535, 1390 610, 1520 580"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line x1="240" y1="0" x2="240" y2="900" stroke="currentColor" strokeDasharray="5 9" />
          <line x1="1200" y1="0" x2="1200" y2="900" stroke="currentColor" strokeDasharray="5 9" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================
            SECTION HEADER — EDITORIAL TYPOGRAPHY + LIVE PORTFOLIO BADGE
        ================================================================ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="gs-bento-fade inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
              <span className="uiverse-pulse-dot" />
              <span>Portfolio &amp; Environments</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#152E20] leading-[1.05] tracking-tight">
              <span className="gs-reveal-mask block">
                <span className="gs-bento-heading-line block">
                  Spaces We{' '}
                  <span className="italic font-medium gs-text-shimmer pr-1">
                    Transform
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <div className="gs-bento-fade max-w-md space-y-3">
            <p className="text-sm sm:text-base text-[#152E20]/75 leading-relaxed">
              From serene private villas and rooftop retreats to commercial green atriums and destination resorts, every landscape is engineered to mature gracefully.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-[#234B35]">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>0{BENTO_SPACES.length} Signature Typologies</span>
              </span>
              <span className="text-[#234B35]/25">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#829B45]" />
                <span>Custom Site Execution</span>
              </span>
            </div>
          </div>
        </div>

        {/* ================================================================
            INTERACTIVE FILTER BAR (MOTION LAYOUTID) + VIEW MODE SWITCHER
        ================================================================ */}
        <div className="gs-bento-fade flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#234B35]/12">
          {/* Sliding Pill Filters */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EBE6D8]/75 border border-[#234B35]/10"
            role="tablist"
            aria-label="Filter environments by space type"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab;
              const count =
                tab === 'All'
                  ? BENTO_SPACES.length
                  : BENTO_SPACES.filter((s) => s.clientType === tab).length;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 ${
                    isActive
                      ? 'text-[#F5F2E9]'
                      : 'text-[#152E20]/75 hover:text-[#152E20]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="bento-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#234B35] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                  <span
                    className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-[#D5A04B] text-[#152E20] font-bold'
                        : 'bg-[#234B35]/10 text-[#234B35]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bento vs Editorial View Toggle */}
          <div className="hidden lg:inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#234B35]/12 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('bento')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'bento'
                  ? 'bg-[#152E20] text-[#F5F2E9]'
                  : 'text-[#152E20]/70 hover:text-[#152E20]'
              }`}
              aria-label="Bento Grid Layout"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Bento</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('editorial')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'editorial'
                  ? 'bg-[#152E20] text-[#F5F2E9]'
                  : 'text-[#152E20]/70 hover:text-[#152E20]'
              }`}
              aria-label="Editorial Wide Layout"
            >
              <Rows3 className="w-3.5 h-3.5" />
              <span>Editorial</span>
            </button>
          </div>
        </div>

        {/* ================================================================
            ANIMATED BENTO GRID WITH UIVERSE SPOTLIGHT & SPRING PHYSICS
        ================================================================ */}
        <motion.div
          layout
          className={`bento-grid grid grid-cols-1 gap-6 ${
            viewMode === 'editorial'
              ? 'lg:grid-cols-2'
              : activeFilter === 'All'
                ? 'lg:grid-cols-12'
                : 'lg:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredSpaces.map((space, index) => {
              const cardSpan =
                viewMode === 'bento' && activeFilter === 'All' ? space.span : 'lg:col-span-1';
              const cardHeight =
                viewMode === 'bento' && activeFilter === 'All'
                  ? space.height
                  : 'h-[390px] sm:h-[430px]';

              return (
                <motion.article
                  key={space.id}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.48,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseMove={handleCardSpotlight}
                  className={`bento-card uiverse-card-dark group relative ${cardSpan} ${cardHeight} rounded-[1.75rem] overflow-hidden bg-[#152E20] shadow-[0_14px_40px_rgba(21,46,32,0.14)] cursor-pointer`}
                  onClick={() => setSelectedSpace(space)}
                >
                  {/* Full-Bleed Image with Smooth Editorial Zoom */}
                  <SafeImage
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-108 transition-transform duration-700 ease-out"
                  />

                  {/* Layered Vignette + Cursor Spotlight Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E2016]/95 via-[#152E20]/40 to-[#0E2016]/25 transition-opacity duration-500 group-hover:via-[#152E20]/50" />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        'radial-gradient(460px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(213, 160, 75, 0.22), transparent 62%)',
                    }}
                  />

                  {/* Subtle Architectural Corner Frame Reveal on Hover */}
                  <div className="pointer-events-none absolute inset-3.5 rounded-2xl border border-[#F5F2E9]/0 group-hover:border-[#D5A04B]/35 transition-colors duration-500" />

                  {/* Foreground Content */}
                  <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between z-10">
                    {/* Top Row: Index Number, Tags & Quick Inspect Button */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#152E20]/75 backdrop-blur-md border border-[#D5A04B]/40 text-[10px] font-bold tracking-[0.18em] text-[#D5A04B]">
                          0{index + 1}
                        </span>
                        {space.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-[#FAF8F2]/16 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-[#F5F2E9] transition-colors duration-300 group-hover:bg-[#FAF8F2]/24"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSpace(space);
                        }}
                        className="w-10 h-10 rounded-xl bg-[#FAF8F2]/16 backdrop-blur-md border border-white/25 text-[#F5F2E9] flex items-center justify-center shrink-0 hover:bg-[#D5A04B] hover:text-[#152E20] hover:border-[#D5A04B] transition-colors"
                        aria-label={`Inspect ${space.title} details`}
                        title="Inspect Scope"
                      >
                        <Expand className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Bottom Row: Title, Description & Dual Action Bar */}
                    <div className="space-y-3 transform transition-transform duration-500 ease-out group-hover:-translate-y-1">
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                        <Leaf className="w-3 h-3" />
                        <span>{space.clientType}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-semibold text-[#F5F2E9] leading-tight">
                        {space.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#F5F2E9]/82 max-w-lg leading-relaxed line-clamp-3">
                        {space.desc}
                      </p>

                      {/* Action Footer */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F5F2E9]/15">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlanSpace(space);
                          }}
                          className="group/btn inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D5A04B] hover:text-[#F5F2E9] transition-colors"
                        >
                          <span>Plan Similar Space</span>
                          <span className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center">
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-5" />
                            <ArrowRight className="w-3.5 h-3.5 absolute -translate-x-5 transition-transform duration-300 group-hover/btn:translate-x-0" />
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSpace(space);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF8F2]/12 hover:bg-[#FAF8F2]/24 border border-white/15 text-[11px] font-semibold text-[#F5F2E9] transition-colors"
                        >
                          <span>View Scope</span>
                          <ArrowUpRight className="w-3 h-3 text-[#D5A04B]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* ================================================================
            BOTTOM ARCHITECTURAL STANDARDS & CONSULTATION BAR
        ================================================================ */}
        <div className="gs-pillars-strip mt-10 sm:mt-12 rounded-[1.75rem] bg-[#152E20] text-[#F5F2E9] border border-[#D5A04B]/25 p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#D5A04B]/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {EXECUTION_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="gs-pillar-card flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F5F2E9]/5 border border-[#F5F2E9]/10 hover:border-[#D5A04B]/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#D5A04B]/18 text-[#D5A04B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#F5F2E9]">{pillar.title}</h3>
                      <p className="text-xs text-[#F5F2E9]/70 mt-1 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <button
                type="button"
                onClick={() =>
                  jumpToContactWithSelection(
                    'Landscape Execution',
                    BENTO_SPACES[0]?.clientType ?? 'Homeowner'
                  )
                }
                className="uiverse-btn-primary w-full lg:w-auto px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#D5A04B]/40"
              >
                <span>Request Site Visit</span>
                <ArrowRight className="w-4 h-4 text-[#D5A04B]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          INTERACTIVE SPACE SCOPE PREVIEW LIGHTBOX (MOTION ANIMATEPRESENCE)
      ==================================================================== */}
      <AnimatePresence>
        {selectedSpace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedSpace(null)}
            className="fixed inset-0 z-50 bg-[#0E2016]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="space-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[2rem] overflow-hidden bg-[#FAF8F2] border border-[#234B35]/20 shadow-[0_32px_90px_rgba(14,32,22,0.55)] grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedSpace(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-[#152E20]/80 backdrop-blur-md text-[#F5F2E9] hover:bg-[#D5A04B] hover:text-[#152E20] flex items-center justify-center transition-colors"
                aria-label="Close Space Preview"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Visual Panel */}
              <div className="md:col-span-6 relative min-h-[260px] md:min-h-[460px] bg-[#152E20]">
                <SafeImage
                  src={selectedSpace.image}
                  alt={selectedSpace.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2016]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                  {selectedSpace.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#FAF8F2]/20 backdrop-blur-md border border-white/25 text-[11px] font-semibold text-[#F5F2E9]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Details & Scope Checklist */}
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#234B35]/10 text-[11px] font-bold uppercase tracking-[0.18em] text-[#234B35]">
                    <Leaf className="w-3.5 h-3.5 text-[#829B45]" />
                    <span>{selectedSpace.clientType}</span>
                  </div>

                  <h3
                    id="space-modal-title"
                    className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20] leading-tight"
                  >
                    {selectedSpace.title}
                  </h3>

                  <p className="text-sm text-[#152E20]/78 leading-relaxed">
                    {selectedSpace.desc}
                  </p>

                  {/* Scope Checklist */}
                  <div className="pt-3 border-t border-[#234B35]/12 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                      Typical Execution Scope
                    </p>
                    <ul className="space-y-2">
                      {STANDARD_SCOPE_HIGHLIGHTS.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#152E20]/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modal Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => handlePlanSpace(selectedSpace)}
                    className="uiverse-btn-primary flex-1 py-3.5 px-5 rounded-xl text-xs sm:text-sm font-semibold"
                  >
                    <span>Plan Similar Space</span>
                    <ArrowRight className="w-4 h-4 text-[#D5A04B]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSpace(null)}
                    className="uiverse-btn-outline py-3.5 px-5 rounded-xl text-xs sm:text-sm font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}