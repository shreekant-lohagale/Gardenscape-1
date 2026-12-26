'use client';

import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  LayoutGrid,
  Grid2X2,
  SlidersHorizontal,
  MessageCircle,
  Sprout,
  Truck,
  PackageCheck,
  RotateCcw,
} from 'lucide-react';
import { CATALOG_ITEMS, FILTER_TABS } from '@/data/catalog';
import { CONTACT } from '@/data/contact';
import { useCart } from '@/context/CartContext';
import { ProductCard } from '@/components/shop/ProductCard';

const QUICK_SEARCH_CHIPS = [
  'Plants',
  'Planters',
  'Landscape',
  'Cocopeat',
  'Soil',
  'Tools',
];

const SUPPLY_ASSURANCES = [
  {
    icon: Sprout,
    title: 'Acclimatized Nursery Quality',
    detail: 'Healthy, root-established specimens inspected before dispatch.',
  },
  {
    icon: PackageCheck,
    title: 'Retail & Bulk Wholesale',
    detail: 'Single statement planters to full project-scale nursery orders.',
  },
  {
    icon: Truck,
    title: 'Safe Delivery & Site Setup',
    detail: 'Careful packaging, on-site placement, and soil prep support.',
  },
];

export function CatalogSection() {
  const { cartCount, setCartOpen } = useCart();

  const defaultTab = FILTER_TABS[0] ?? 'All (10)';
  const [activeFilter, setActiveFilter] = useState<string>(defaultTab);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [gridDensity, setGridDensity] = useState<'comfortable' | 'compact'>('compact');
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const isAllTab = (tab: string) =>
    tab === defaultTab || tab.toLowerCase().startsWith('all');

  // Precompute dynamic counts for each tab badge
  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    FILTER_TABS.forEach((tab) => {
      counts[tab] = isAllTab(tab)
        ? CATALOG_ITEMS.length
        : CATALOG_ITEMS.filter((item) => item.category === tab).length;
    });
    return counts;
  }, []);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesTab = isAllTab(activeFilter) || item.category === activeFilter;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  // Press "/" anywhere outside an input to focus the catalog search bar
  useEffect(() => {
    const handleSlashShortcut = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (
        e.key === '/' &&
        tag !== 'INPUT' &&
        tag !== 'TEXTAREA' &&
        tag !== 'SELECT'
      ) {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
          e.preventDefault();
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleSlashShortcut);
    return () => window.removeEventListener('keydown', handleSlashShortcut);
  }, []);

  // GSAP ScrollTrigger choreography for header, ambient lines, and wholesale banner
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.gs-cat-line', {
        yPercent: 112,
        opacity: 0,
        duration: 0.88,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.gs-cat-fade', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.gs-cat-banner', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-cat-banner',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.to('.gs-cat-bg-lines', {
        yPercent: 15,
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

  const handleResetFilters = () => {
    setActiveFilter(defaultTab);
    setSearchQuery('');
  };

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const customSourceWaUrl = `https://wa.me/91${CONTACT.phone1Raw}?text=${encodeURIComponent(
    searchQuery.trim()
      ? `Hello Gardenscape Agritech! I am looking for "${searchQuery.trim()}" and would like a custom quote.`
      : 'Hello Gardenscape Agritech! I would like a custom quote for bulk plants, planters, or turnkey landscaping.'
  )}`;

  const hasActiveCriteria = !isAllTab(activeFilter) || searchQuery.trim().length > 0;

  return (
    <section
      id="offerings"
      ref={sectionRef}
      className="gs-grain relative overflow-hidden py-20 sm:py-28 bg-[#F5F2E9] border-t border-[#82977A]/25"
    >
      {/* Ambient Botanical Glow Orbs & Topographic Linework */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#829B45]/10 blur-[120px]" />
        <div className="absolute bottom-20 -left-24 w-[420px] h-[420px] rounded-full bg-[#D5A04B]/12 blur-[120px]" />

        <svg
          className="gs-cat-bg-lines absolute inset-0 w-full h-full opacity-[0.05] text-[#234B35]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-80 190 C 300 90, 560 330, 960 180 C 1200 90, 1360 180, 1520 130"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-80 710 C 320 590, 660 820, 1080 650 C 1280 570, 1400 660, 1520 620"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <line x1="200" y1="0" x2="200" y2="900" stroke="currentColor" strokeDasharray="4 10" />
          <line x1="1240" y1="0" x2="1240" y2="900" stroke="currentColor" strokeDasharray="4 10" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================
            SECTION HEADER + SEARCH & QUOTE BAG TOOLBAR
        ================================================================ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8 sm:mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="gs-cat-fade inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
              <span className="uiverse-pulse-dot" />
              <span>What We Serve &amp; Supply</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-[#152E20] leading-[1.05] tracking-tight">
              <span className="gs-reveal-mask block">
                <span className="gs-cat-line block">
                  Turnkey Services &amp;{' '}
                  <span className="italic font-medium gs-text-shimmer pr-1">
                    Plant Storefront
                  </span>
                </span>
              </span>
            </h2>

            <p className="gs-cat-fade text-sm sm:text-base text-[#152E20]/75 leading-relaxed">
              Shortlist plants, architectural planters, and organic growing media into your
              inquiry bag, or request a tailored estimate for turnkey landscaping.
            </p>
          </div>

          {/* Right Controls: Live Search + Quote Bag Shortcut + Full Shop CTA */}
          <div className="gs-cat-fade flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <div
              className={`relative w-full sm:w-72 transition-all duration-300 ${
                isSearchFocused ? 'sm:w-80' : ''
              }`}
            >
              <Search
                className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                  isSearchFocused ? 'text-[#234B35]' : 'text-[#82977A]'
                }`}
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plants, planters, soil..."
                className="uiverse-input w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/95 border border-[#234B35]/18 text-sm text-[#152E20] placeholder:text-[#82977A]"
                aria-label="Search catalog items"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#82977A] hover:text-[#152E20] hover:bg-[#F5F2E9] transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-md bg-[#F5F2E9] border border-[#234B35]/15 font-mono text-[10px] font-bold text-[#82977A]">
                  /
                </kbd>
              )}
            </div>

            {/* Inquiry Bag Quick Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#234B35]/18 text-xs sm:text-sm font-semibold text-[#152E20] hover:border-[#234B35] hover:shadow-sm transition-all shrink-0"
              aria-label="Open Quote Inquiry Bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#234B35]" />
              <span>Quote Bag</span>
              <motion.span
                key={cartCount}
                initial={{ scale: 0.65, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold ${
                  cartCount > 0
                    ? 'bg-[#D5A04B] text-[#152E20]'
                    : 'bg-[#234B35]/10 text-[#234B35]'
                }`}
              >
                {cartCount}
              </motion.span>
            </motion.button>

            <Link
              href="/shop"
              className="uiverse-btn-primary group px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shrink-0"
            >
              <span>Full Shop</span>
              <span className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 text-[#D5A04B] transition-all duration-300 group-hover:translate-x-5 group-hover:text-[#152E20]" />
                <ArrowRight className="w-3.5 h-3.5 text-[#152E20] absolute -translate-x-5 transition-all duration-300 group-hover:translate-x-0" />
              </span>
            </Link>
          </div>
        </div>

        {/* ================================================================
            INTERACTIVE FILTER TABS (MOTION LAYOUTID) + DENSITY + QUICK CHIPS
        ================================================================ */}
        <div className="gs-cat-fade space-y-4 mb-9 pb-5 border-b border-[#234B35]/12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Sliding Category Filter Pills */}
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EBE6D8]/80 border border-[#234B35]/10"
              role="tablist"
              aria-label="Filter catalog by category"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab;
                const count = tabCounts[tab] ?? 0;

                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 ${
                      active
                        ? 'text-[#F5F2E9]'
                        : 'text-[#152E20]/75 hover:text-[#152E20]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#234B35] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                    {!tab.includes('(') && (
                      <span
                        className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full ${
                          active
                            ? 'bg-[#D5A04B] text-[#152E20] font-bold'
                            : 'bg-[#234B35]/10 text-[#234B35]'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Status + Density Toggle */}
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#152E20]/70">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#829B45]" />
                <span>
                  Showing{' '}
                  <strong className="text-[#152E20]">{filteredCatalog.length}</strong> of{' '}
                  {CATALOG_ITEMS.length}
                </span>
                {hasActiveCriteria && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 ml-1 px-2 py-0.5 rounded-md bg-[#234B35]/10 text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] text-[11px] font-semibold transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {/* Desktop Grid Density Toggle */}
              <div className="hidden xl:inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#234B35]/12">
                <button
                  type="button"
                  onClick={() => setGridDensity('compact')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    gridDensity === 'compact'
                      ? 'bg-[#152E20] text-[#F5F2E9]'
                      : 'text-[#152E20]/60 hover:text-[#152E20]'
                  }`}
                  aria-label="4-column compact grid"
                  title="4-Column Grid"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridDensity('comfortable')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    gridDensity === 'comfortable'
                      ? 'bg-[#152E20] text-[#F5F2E9]'
                      : 'text-[#152E20]/60 hover:text-[#152E20]'
                  }`}
                  aria-label="3-column spacious grid"
                  title="3-Column Spacious Grid"
                >
                  <Grid2X2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Keyword Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#82977A] mr-1">
              Quick Filter:
            </span>
            {QUICK_SEARCH_CHIPS.map((chip) => {
              const isSelected = searchQuery.trim().toLowerCase() === chip.toLowerCase();
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSearchQuery(isSelected ? '' : chip)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                    isSelected
                      ? 'bg-[#D5A04B] text-[#152E20] border-[#D5A04B] shadow-xs'
                      : 'bg-white/75 text-[#234B35] border-[#234B35]/14 hover:border-[#234B35] hover:bg-white'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            ANIMATED PRODUCT & SERVICE CARDS GRID (MOTION LAYOUT + ANIMATEPRESENCE)
        ================================================================ */}
        <AnimatePresence mode="wait">
          {filteredCatalog.length > 0 ? (
            <motion.div
              key="catalog-grid"
              layout
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${
                gridDensity === 'compact' ? 'xl:grid-cols-4' : 'xl:grid-cols-3'
              }`}
            >
              <AnimatePresence mode="popLayout">
                {filteredCatalog.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.04, 0.28),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                  >
                    <ProductCard item={item} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* Animated Empty State with Direct Custom Sourcing Option */
            <motion.div
              key="catalog-empty"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="rounded-[2rem] bg-white/85 border border-[#234B35]/14 p-10 sm:p-14 text-center max-w-2xl mx-auto shadow-sm space-y-5"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#234B35]/10 text-[#234B35] flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-3xl font-semibold text-[#152E20]">
                  No exact match for &ldquo;{searchQuery}&rdquo;
                </h3>
                <p className="text-sm text-[#152E20]/70 max-w-md mx-auto leading-relaxed">
                  Our nursery and sourcing network stocks many seasonal varieties and custom
                  planter finishes beyond our featured catalog. Send us your requirement directly.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="uiverse-btn-outline px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Show All Offerings</span>
                </button>
                <a
                  href={customSourceWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask Nursery Desk on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================================================================
            BOTTOM WHOLESALE & CUSTOM QUOTE BANNER (DARK SPOTLIGHT UIVERSE CARD)
        ================================================================ */}
        <div
          onMouseMove={handleSpotlightMove}
          className="gs-cat-banner uiverse-card-dark mt-12 sm:mt-16 rounded-[2rem] p-7 sm:p-10 text-[#F5F2E9] shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D5A04B]/16 border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Custom Quotes &amp; Wholesale Desk</span>
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                Planning a Bulk Order or Turnkey Site?
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F2E9]/75 leading-relaxed">
                Every inquiry is quoted transparently based on plant maturity, vessel finish,
                and site quantity—ideal for homeowners, builders, and resort projects.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={customSourceWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Request Bulk Quote</span>
                </a>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#F5F2E9]/18 border border-[#F5F2E9]/20 text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors"
                >
                  <span>Explore Full Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D5A04B]" />
                </Link>
              </div>
            </div>

            {/* Right 3 Supply Assurances */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SUPPLY_ASSURANCES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#F5F2E9]/[0.05] border border-[#F5F2E9]/12 hover:border-[#D5A04B]/45 transition-colors space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#D5A04B]/18 text-[#D5A04B] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-[#F5F2E9] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#F5F2E9]/70 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}