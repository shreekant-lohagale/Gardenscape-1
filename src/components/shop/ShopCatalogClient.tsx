'use client';

import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  RotateCcw,
  MessageCircle,
  Mail,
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
import { ProductCard } from '@/components/shop/ProductCard';

type SortOption = 'featured' | 'name-asc' | 'name-desc';

const PROCUREMENT_ASSURANCES = [
  {
    icon: Sprout,
    title: 'Acclimatized Stock',
    detail: 'Sun-hardened specimens inspected for root health before dispatch.',
  },
  {
    icon: PackageCheck,
    title: 'Retail & Bulk Supply',
    detail: 'Single architectural planters to resort and builder-scale lots.',
  },
  {
    icon: Truck,
    title: 'Transit & Site Setup',
    detail: 'Protective packaging, scheduled drop-off, and planting support.',
  },
];

const SORT_OPTIONS: { id: SortOption; label: string; icon: typeof Star }[] = [
  { id: 'featured', label: 'Featured', icon: Star },
  { id: 'name-asc', label: 'A–Z', icon: ArrowDownAZ },
  { id: 'name-desc', label: 'Z–A', icon: ArrowUpZA },
];

export function ShopCatalogClient() {
  const pageRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    SHOP_CATEGORIES.forEach((category) => {
      counts[category] =
        category === 'All'
          ? CATALOG_ITEMS.length
          : CATALOG_ITEMS.filter((item) => item.category === category).length;
    });
    return counts;
  }, []);

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'featured') return filtered;
    if (sortBy === 'name-desc') {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedCategory, searchQuery, sortBy]);

  // Automatically span the B2B / BOQ card so every filter view ends as a flush grid
  const count = filteredAndSorted.length;
  const smCtaSpan = count % 2 === 1 ? 'sm:col-span-1' : 'sm:col-span-2';
  const lgCtaSpan =
    count % 3 === 1
      ? 'lg:col-span-2'
      : count % 3 === 2
      ? 'lg:col-span-1'
      : 'lg:col-span-3';
  const isWideCtaCard = lgCtaSpan !== 'lg:col-span-1';

  // Press "/" outside inputs to focus search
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

  // GSAP Entrance & Ambient Scroll Drift
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.gs-shop-line', {
        yPercent: 112,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        clearProps: 'transform,opacity',
      }).from(
        '.gs-shop-fade',
        {
          y: 20,
          opacity: 0,
          duration: 0.68,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        '-=0.5'
      );

      gsap.to('.gs-shop-bg-lines', {
        yPercent: 14,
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

  return (
    <main
      ref={pageRef}
      className="gs-grain relative overflow-hidden pt-8 pb-20 sm:pt-12 sm:pb-28 bg-[#F5F2E9] min-h-screen"
    >
      {/* Ambient Botanical Glow Orbs & Topographic Linework */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-28 -left-24 w-[440px] h-[440px] rounded-full bg-[#829B45]/10 blur-[120px]" />
        <div className="absolute top-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-[#D5A04B]/12 blur-[130px]" />

        <svg
          className="gs-shop-bg-lines absolute inset-0 w-full h-full opacity-[0.045] text-[#234B35]"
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
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================
            TOP BREADCRUMB + EDITORIAL STOREFRONT HEADER
        ================================================================ */}
        <div className="mb-8">
          <div className="gs-shop-fade flex items-center justify-between gap-3 mb-6">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
              <span>Back to Home</span>
            </Link>

            <a
              href={primaryWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn-whatsapp px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Wholesale Desk</span>
            </a>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="gs-shop-fade inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
                <span className="uiverse-pulse-dot" />
                <span>Retail &amp; B2B Wholesale Catalog</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
                <span className="gs-reveal-mask block">
                  <span className="gs-shop-line block">
                    Shop &amp;{' '}
                    <span className="italic font-medium gs-text-shimmer pr-1">Services</span>
                  </span>
                </span>
              </h1>

              <p className="gs-shop-fade text-sm sm:text-base text-[#152E20]/74 leading-relaxed">
                Explore acclimatized plants, architectural planters, organic growing media,
                and turnkey landscape execution—shortlist items for a direct WhatsApp or BOQ quote.
              </p>
            </div>

            {/* Right Search + Sort Controls */}
            <div className="gs-shop-fade flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              <div
                className={`relative w-full sm:w-64 transition-all duration-300 ${
                  isSearchFocused ? 'sm:w-72' : ''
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
                  placeholder="Search plants, pots, soil..."
                  className="uiverse-input w-full pl-10 pr-9 py-2.5 rounded-xl bg-white/95 border border-[#234B35]/18 text-sm text-[#152E20] placeholder:text-[#82977A]"
                  aria-label="Search shop catalog"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#82977A] hover:text-[#152E20] hover:bg-[#F5F2E9] transition-colors"
                    aria-label="Clear search query"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-md bg-[#F5F2E9] border border-[#234B35]/15 font-mono text-[10px] font-bold text-[#82977A]">
                    /
                  </kbd>
                )}
              </div>

              {/* Compact Sort Pill Switcher */}
              <div className="inline-flex items-center justify-center gap-1 p-1 rounded-xl bg-white/90 border border-[#234B35]/14 shrink-0">
                {SORT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = sortBy === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortBy(opt.id)}
                      className={`relative inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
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
            </div>
          </div>
        </div>

        {/* ================================================================
            SINGLE CLEAN CATEGORY FILTER BAR
        ================================================================ */}
        <div className="gs-shop-fade flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-9 pb-5 border-b border-[#234B35]/12">
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EBE6D8]/80 border border-[#234B35]/10"
            role="tablist"
            aria-label="Filter catalog by category"
          >
            {SHOP_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const tabCount = categoryCounts[category] ?? 0;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap ${
                    active
                      ? 'text-[#F5F2E9]'
                      : 'text-[#152E20]/75 hover:text-[#152E20]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="shop-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#234B35] shadow-sm"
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
                    {tabCount}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 text-xs font-medium text-[#152E20]/70 shrink-0">
            <span>
              Showing <strong className="text-[#152E20]">{count}</strong> of{' '}
              {CATALOG_ITEMS.length} offerings
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#234B35]/10 text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] text-[11px] font-semibold transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* ================================================================
            SPACIOUS 3-COLUMN GRID + FLUSH ADAPTIVE B2B / BOQ CARD
        ================================================================ */}
        <AnimatePresence mode="wait">
          {count === 0 ? (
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
                  Our wholesale nursery stocks seasonal specimen varieties and custom
                  architectural vessels beyond our listed highlights. Send us your requirement directly.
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
                  <span>Ask Nursery Desk on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="shop-grid"
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredAndSorted.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(idx * 0.035, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                  >
                    <ProductCard item={item} />
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Adaptive B2B Wholesale & Custom BOQ Card — keeps every filter tab flush */}
              <motion.div
                layout
                onMouseMove={handleSpotlightMove}
                className={`uiverse-card-dark rounded-[1.75rem] p-7 sm:p-8 text-[#F5F2E9] shadow-xl flex flex-col justify-between gap-6 ${smCtaSpan} ${lgCtaSpan}`}
              >
                <div
                  className={`grid gap-6 items-center ${
                    isWideCtaCard ? 'grid-cols-1 xl:grid-cols-12' : 'grid-cols-1'
                  }`}
                >
                  <div className={isWideCtaCard ? 'xl:col-span-6 space-y-3' : 'space-y-3'}>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D5A04B]/16 border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Custom BOQ &amp; Trade Desk</span>
                    </span>

                    <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold leading-tight">
                      Sourcing for a Villa, Resort, or Commercial Site?
                    </h2>

                    <p className="text-xs sm:text-sm text-[#F5F2E9]/76 leading-relaxed">
                      Send your plant list, planter schedule, or site dimensions directly to
                      our desks for volume-tailored pricing and delivery scheduling.
                    </p>
                  </div>

                  {isWideCtaCard && (
                    <div className="xl:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {PROCUREMENT_ASSURANCES.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.title}
                            className="p-4 rounded-2xl bg-[#F5F2E9]/[0.05] border border-[#F5F2E9]/12 space-y-2"
                          >
                            <div className="w-8 h-8 rounded-xl bg-[#D5A04B]/18 text-[#D5A04B] flex items-center justify-center">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h3 className="text-xs font-bold text-[#F5F2E9]">
                              {item.title}
                            </h3>
                            <p className="text-[11px] text-[#F5F2E9]/68 leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="pt-5 border-t border-[#F5F2E9]/12 flex flex-wrap items-center gap-2.5">
                  <a
                    href={primaryWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uiverse-btn-whatsapp px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Primary Desk</span>
                  </a>

                  <a
                    href={secondaryWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#F5F2E9]/18 border border-[#F5F2E9]/20 text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
                    <span>Desk 2</span>
                  </a>

                  <a
                    href={gmailBoqUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/20 hover:border-[#D5A04B] text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email BOQ</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}