'use client';

import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  SlidersHorizontal,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  ShoppingBag,
  LayoutGrid,
  Grid2X2,
  RotateCcw,
  MessageCircle,
  Mail,
  Leaf,
  Compass,
  Sprout,
  PackageCheck,
  Truck,
  ArrowDownAZ,
  ArrowUpZA,
  Star,
  Phone,
} from 'lucide-react';
import { CATALOG_ITEMS, SHOP_CATEGORIES } from '@/data/catalog';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';
import { useCart } from '@/context/CartContext';
import { ProductCard } from '@/components/shop/ProductCard';

type SortOption = 'featured' | 'name-asc' | 'name-desc';
type TypeFilter = 'all' | 'product' | 'service';

const QUICK_KEYWORD_CHIPS = [
  'Plants',
  'Planters',
  'Landscape',
  'Cocopeat',
  'Soil',
  'Manure',
  'Tools',
];

const PROCUREMENT_ASSURANCES = [
  {
    icon: Sprout,
    title: 'Acclimatized Nursery Stock',
    detail: 'Sun-hardened indoor & outdoor specimens inspected for root health before dispatch.',
  },
  {
    icon: PackageCheck,
    title: 'Retail & Bulk Trade Supply',
    detail: 'From single architectural planters to resort, villa, and builder-scale quantities.',
  },
  {
    icon: Truck,
    title: 'Safe Transit & Site Setup',
    detail: 'Protective packaging, scheduled drop-off, and optional on-site planting support.',
  },
];

export function ShopCatalogClient() {
  const { cartCount, setCartOpen } = useCart();

  const pageRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [gridDensity, setGridDensity] = useState<'compact' | 'comfortable'>('compact');
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);

  // Precompute type & category badge counts
  const catalogStats = useMemo(() => {
    const productCount = CATALOG_ITEMS.filter((i) => i.type === 'product').length;
    const serviceCount = CATALOG_ITEMS.filter((i) => i.type !== 'product').length;
    const categoryCounts: Record<string, number> = {};

    SHOP_CATEGORIES.forEach((category) => {
      categoryCounts[category] =
        category === 'All'
          ? CATALOG_ITEMS.length
          : CATALOG_ITEMS.filter((item) => item.category === category).length;
    });

    return { productCount, serviceCount, categoryCounts };
  }, []);

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesType =
        typeFilter === 'all' ||
        (typeFilter === 'product' ? item.type === 'product' : item.type !== 'product');
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));

      return matchesCategory && matchesType && matchesSearch;
    });

    if (sortBy === 'featured') return filtered;
    if (sortBy === 'name-desc') {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedCategory, typeFilter, searchQuery, sortBy]);

  // Press "/" outside inputs to jump straight into catalog search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // GSAP Entrance & ScrollTrigger Choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.gs-shop-line', {
        yPercent: 112,
        opacity: 0,
        duration: 0.88,
        stagger: 0.1,
        clearProps: 'transform,opacity',
      }).from(
        '.gs-shop-fade',
        {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        '-=0.52'
      );

      gsap.from('.gs-shop-banner', {
        y: 30,
        opacity: 0,
        duration: 0.82,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-shop-banner',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.to('.gs-shop-bg-lines', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: pageRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setTypeFilter('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    typeFilter !== 'all' ||
    searchQuery.trim().length > 0 ||
    sortBy !== 'featured';

  const customSourceMessage = searchQuery.trim()
    ? `Hello Gardenscape Agritech! I am searching for "${searchQuery.trim()}" in your catalog and would like a custom quote.`
    : 'Hello Gardenscape Agritech! I would like a custom quote for plants, architectural planters, growing media, or turnkey landscaping.';

  const primaryWaUrl = getWhatsAppUrl(CONTACT.wa1, customSourceMessage);
  const secondaryWaUrl = getWhatsAppUrl(CONTACT.wa2, customSourceMessage);
  const gmailBoqUrl = getGmailComposeUrl(
    CONTACT.email,
    'Custom Catalog / BOQ Quote Request — Gardenscape Agritech',
    `${customSourceMessage}\n\nPlease share availability and quote details.`
  );

  const typeTabs: { id: TypeFilter; label: string; count: number; icon: typeof Sparkles }[] = [
    { id: 'all', label: 'All Offerings', count: CATALOG_ITEMS.length, icon: Sparkles },
    { id: 'product', label: 'Plants & Supplies', count: catalogStats.productCount, icon: Leaf },
    { id: 'service', label: 'Turnkey Services', count: catalogStats.serviceCount, icon: Compass },
  ];

  const sortOptions: { id: SortOption; label: string; icon: typeof Star }[] = [
    { id: 'featured', label: 'Featured', icon: Star },
    { id: 'name-asc', label: 'A–Z', icon: ArrowDownAZ },
    { id: 'name-desc', label: 'Z–A', icon: ArrowUpZA },
  ];

  return (
    <main
      ref={pageRef}
      className="gs-grain relative overflow-hidden py-8 sm:py-14 bg-[#F5F2E9] min-h-screen"
    >
      {/* Ambient Botanical Glow Orbs & Topographic Linework */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-[#829B45]/12 blur-[120px]" />
        <div className="absolute top-1/4 -right-24 w-[500px] h-[500px] rounded-full bg-[#D5A04B]/14 blur-[130px]" />

        <svg
          className="gs-shop-bg-lines absolute inset-0 w-full h-full opacity-[0.05] text-[#234B35]"
          viewBox="0 0 1440 960"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 220 C 310 100, 620 360, 1020 190 C 1240 100, 1380 185, 1520 145"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 720 C 340 600, 660 830, 1080 670 C 1280 590, 1400 680, 1520 640"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <line x1="180" y1="0" x2="180" y2="960" stroke="currentColor" strokeDasharray="4 10" />
          <line x1="1260" y1="0" x2="1260" y2="960" stroke="currentColor" strokeDasharray="4 10" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================
            TOP NAVIGATION ROW + EDITORIAL STOREFRONT HEADER
        ================================================================ */}
        <div className="mb-8 sm:mb-10">
          <div className="gs-shop-fade flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
              <span>Back to Home</span>
            </Link>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#234B35]/18 text-xs font-semibold text-[#152E20] hover:border-[#234B35] hover:shadow-sm transition-all"
                aria-label="Open Inquiry Bag"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#234B35]" />
                <span>Inquiry Bag</span>
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.65, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 20 }}
                  className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold ${
                    cartCount > 0
                      ? 'bg-[#D5A04B] text-[#152E20]'
                      : 'bg-[#234B35]/10 text-[#234B35]'
                  }`}
                >
                  {cartCount}
                </motion.span>
              </motion.button>

              <a
                href={primaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-btn-whatsapp px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Wholesale Desk</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            <div className="lg:col-span-8 space-y-3.5">
              <div className="gs-shop-fade inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
                <span className="uiverse-pulse-dot" />
                <span>Retail &amp; B2B Wholesale Catalog</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
                <span className="gs-reveal-mask block">
                  <span className="gs-shop-line block">
                    Shop &amp;{' '}
                    <span className="italic font-medium gs-text-shimmer pr-1">Services</span>
                  </span>
                </span>
              </h1>

              <p className="gs-shop-fade text-sm sm:text-base text-[#152E20]/76 max-w-2xl leading-relaxed">
                Explore nursery-fresh indoor &amp; outdoor plants, architectural planters,
                organic soil &amp; cocopeat blends, precision tools, and turnkey landscape
                execution—all quoted directly for your space.
              </p>
            </div>

            {/* Right Editorial Status Pill Card */}
            <div className="gs-shop-fade lg:col-span-4 flex lg:justify-end">
              <div className="w-full sm:w-auto p-4 rounded-2xl bg-white/85 border border-[#234B35]/14 shadow-xs flex items-center justify-between lg:justify-start gap-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                    Catalog Live View
                  </p>
                  <p className="font-serif text-2xl font-bold text-[#152E20] leading-tight mt-0.5">
                    {filteredAndSorted.length}{' '}
                    <span className="text-sm font-sans font-medium text-[#82977A]">
                      of {CATALOG_ITEMS.length} offerings
                    </span>
                  </p>
                </div>
                <div className="h-9 w-[1px] bg-[#234B35]/12" aria-hidden="true" />
                <div className="text-right lg:text-left">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                    Quote-Only
                  </p>
                  <p className="text-xs font-semibold text-[#234B35] mt-0.5">
                    WhatsApp &amp; Email
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            INTERACTIVE FILTER STUDIO (SEARCH + TYPE + CATEGORIES + SORT)
        ================================================================ */}
        <div className="gs-shop-fade uiverse-card rounded-[1.85rem] bg-white/95 border border-[#234B35]/14 p-4 sm:p-6 mb-9 space-y-5 shadow-[0_18px_50px_-24px_rgba(21,46,32,0.16)]">
          {/* Row 1: Search Input + Offering Type Switcher + Sort & Density */}
          <div className="flex flex-col xl:flex-row gap-3.5 xl:items-center justify-between">
            {/* Keyboard-Enabled Search Bar */}
            <div
              className={`relative flex-1 transition-all duration-300 ${
                isSearchFocused ? 'xl:max-w-lg' : 'xl:max-w-md'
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
                placeholder="Search plants, pots, cocopeat, landscaping..."
                className="uiverse-input w-full pl-10 pr-11 py-3 rounded-xl bg-[#FAF8F2] border border-[#234B35]/16 text-sm text-[#152E20] placeholder:text-[#82977A]"
                aria-label="Search shop catalog"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#82977A] hover:text-[#152E20] hover:bg-white transition-colors"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-md bg-white border border-[#234B35]/15 font-mono text-[10px] font-bold text-[#82977A]">
                  /
                </kbd>
              )}
            </div>

            {/* Offering Type Tabs + Sort + Density */}
            <div className="flex flex-wrap items-center justify-between xl:justify-end gap-2.5">
              {/* Offering Type Sliding Pill Switcher */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EBE6D8]/80 border border-[#234B35]/10"
                role="tablist"
                aria-label="Filter by offering type"
              >
                {typeTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = typeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTypeFilter(tab.id)}
                      className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        active
                          ? 'text-[#F5F2E9]'
                          : 'text-[#152E20]/75 hover:text-[#152E20]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="shop-type-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#152E20] shadow-xs"
                        />
                      )}
                      <Icon
                        className={`relative z-10 w-3.5 h-3.5 ${
                          active ? 'text-[#D5A04B]' : 'text-[#829B45]'
                        }`}
                      />
                      <span className="relative z-10">{tab.label}</span>
                      <span
                        className={`relative z-10 text-[10px] px-1.5 py-0.2 rounded-full ${
                          active
                            ? 'bg-[#D5A04B] text-[#152E20] font-bold'
                            : 'bg-[#234B35]/10 text-[#234B35]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Sort Pill Switcher */}
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8F2] border border-[#234B35]/14">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#82977A] ml-2 mr-0.5 hidden sm:block" />
                {sortOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = sortBy === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortBy(opt.id)}
                      className={`relative inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        active
                          ? 'text-[#F5F2E9]'
                          : 'text-[#152E20]/75 hover:text-[#152E20]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="shop-sort-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#234B35]"
                        />
                      )}
                      <Icon className="relative z-10 w-3.5 h-3.5" />
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Grid Density Toggle */}
              <div className="hidden xl:inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8F2] border border-[#234B35]/14">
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

          {/* Row 2: Category Sliding Filter Pills with Dynamic Counts */}
          <div className="pt-4 border-t border-[#234B35]/10 space-y-3">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter catalog by category"
            >
              {SHOP_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count = catalogStats.categoryCounts[category] ?? 0;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors flex items-center gap-2 overflow-hidden ${
                      active
                        ? 'text-[#F5F2E9] border-[#234B35] shadow-xs'
                        : 'bg-[#FAF8F2] text-[#152E20] border-[#234B35]/14 hover:border-[#234B35]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="shop-category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#234B35]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span
                      className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full ${
                        active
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

            {/* Row 3: Quick Keyword Chips + Reset Trigger */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82977A] mr-1">
                  Quick Filter:
                </span>
                {QUICK_KEYWORD_CHIPS.map((chip) => {
                  const isSelected = searchQuery.trim().toLowerCase() === chip.toLowerCase();
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setSearchQuery(isSelected ? '' : chip)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                        isSelected
                          ? 'bg-[#D5A04B] text-[#152E20] border-[#D5A04B]'
                          : 'bg-[#FAF8F2] text-[#234B35] border-[#234B35]/12 hover:border-[#234B35] hover:bg-white'
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>

              {hasActiveFilters && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#234B35]/10 text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] text-xs font-bold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </motion.button>
              )}
            </div>
          </div>
        </div>

        {/* ================================================================
            ANIMATED CATALOG GRID OR CUSTOM-SOURCING EMPTY STATE
        ================================================================ */}
        <AnimatePresence mode="wait">
          {filteredAndSorted.length === 0 ? (
            <motion.div
              key="shop-empty"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="rounded-[2rem] bg-white/92 border border-[#234B35]/14 p-10 sm:p-14 text-center max-w-2xl mx-auto shadow-sm space-y-5"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#234B35]/10 text-[#234B35] flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20]">
                  No exact match{searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ''}
                </h2>
                <p className="text-sm text-[#152E20]/72 max-w-md mx-auto leading-relaxed">
                  Our wholesale nursery and sourcing partners carry seasonal specimen varieties
                  and custom architectural vessels beyond our listed highlights. Send us what
                  you need directly.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="uiverse-btn-outline px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset All Filters</span>
                </button>
                <a
                  href={primaryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Request Custom Sourcing on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="shop-grid"
              layout
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${
                gridDensity === 'compact' ? 'xl:grid-cols-4' : 'xl:grid-cols-3'
              }`}
            >
              <AnimatePresence mode="popLayout">
                {filteredAndSorted.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.035, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                  >
                    <ProductCard item={item} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================================================================
            BOTTOM B2B WHOLESALE & CUSTOM BOQ SPOTLIGHT BANNER
        ================================================================ */}
        <div
          onMouseMove={handleSpotlightMove}
          className="gs-shop-banner uiverse-card-dark mt-14 sm:mt-18 rounded-[2rem] p-7 sm:p-10 text-[#F5F2E9] shadow-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D5A04B]/18 border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Custom BOQ &amp; Trade Procurement</span>
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                Sourcing for a Villa, Resort, or Commercial Site?
              </h2>

              <p className="text-xs sm:text-sm text-[#F5F2E9]/76 leading-relaxed">
                Send your plant list, planter schedule, or site dimensions directly to our
                desks for volume-tailored quotes and delivery scheduling.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={primaryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Primary Desk</span>
                </a>

                <a
                  href={secondaryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#F5F2E9]/18 border border-[#F5F2E9]/20 text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
                  <span>Desk 2</span>
                </a>

                <a
                  href={gmailBoqUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/20 hover:border-[#D5A04B] text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email BOQ</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PROCUREMENT_ASSURANCES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#F5F2E9]/[0.05] border border-[#F5F2E9]/12 hover:border-[#D5A04B]/45 transition-colors space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#D5A04B]/18 text-[#D5A04B] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-[#F5F2E9] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#F5F2E9]/72 leading-relaxed">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}