'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Calculator,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CATALOG_ITEMS, SHOP_CATEGORIES } from '@/data/catalog';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';

type ShopCategory = (typeof SHOP_CATEGORIES)[number];

export function ShopCatalogClient() {
  const [activeCategory, setActiveCategory] = useState<ShopCategory>('All');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.unit.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  const bulkWaUrl = getWhatsAppUrl(
    CONTACT.wa1,
    'Hello Gardenscape Agritech! I am browsing your online catalog and would like a quote for plants, planters, or landscaping services in Pune.'
  );

  return (
    <main className="gs-grain relative overflow-hidden bg-[#F5F2E9] min-h-screen pt-8 pb-28 lg:pt-12 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#D5A04B]/12 blur-[120px]" />
        <div className="absolute top-1/2 -left-24 w-[380px] h-[380px] rounded-full bg-[#829B45]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
              <span className="uiverse-pulse-dot" />
              <span>Retail &amp; Wholesale Catalog</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
              Plants, Planters &amp;{' '}
              <span className="italic font-medium gs-text-shimmer pr-1">
                Turnkey Supply
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#152E20]/74 leading-relaxed">
              Explore acclimatized nursery stock, architectural planters, organic
              growing media, and end-to-end Pune landscaping services.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/plant-finder"
              className="uiverse-btn-outline px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-[#D5A04B]" />
              <span>Plant Finder</span>
            </Link>
            <Link
              href="/estimator"
              className="uiverse-btn-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              <Calculator className="w-4 h-4 text-[#D5A04B]" />
              <span>Cost Estimator</span>
            </Link>
          </div>
        </div>

        {/* Filter Pills + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {SHOP_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#F5F2E9]'
                      : 'text-[#152E20]/75 hover:text-[#152E20] bg-white/60 border border-[#234B35]/10'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="shop-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#152E20] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#82977A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plants, pots, soil..."
              aria-label="Search catalog"
              className="uiverse-input w-full pl-10 pr-9 py-2.5 rounded-xl bg-white/90 border border-[#234B35]/15 text-sm text-[#152E20] placeholder:text-[#82977A]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#82977A] hover:text-[#152E20]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-[2rem] bg-white/90 border border-[#234B35]/12 p-10 text-center space-y-3">
            <p className="font-serif text-2xl font-semibold text-[#152E20]">
              No matching items found
            </p>
            <p className="text-sm text-[#152E20]/70">
              Try clearing your search or switching to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="uiverse-btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="uiverse-card group overflow-hidden flex flex-col bg-white/92"
                >
                  <Link
                    href={`/shop/${item.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBE6D8] block"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#152E20]/86 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.15em] text-[#D5A04B] border border-[#D5A04B]/30">
                      {item.badge}
                    </span>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#82977A]">
                        {item.category}
                      </p>
                      <Link href={`/shop/${item.slug}`}>
                        <h2 className="font-serif text-2xl font-bold text-[#152E20] leading-snug group-hover:text-[#234B35] transition-colors">
                          {item.name}
                        </h2>
                      </Link>
                      <p className="text-xs sm:text-sm text-[#152E20]/72 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#234B35]/10 flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-[#234B35]">
                        {item.priceLabel}
                      </span>
                      <Link
                        href={`/shop/${item.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#152E20] hover:text-[#D5A04B] transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Bottom Wholesale / Custom Quote Strip */}
        <div className="rounded-[2rem] bg-[#152E20] text-[#F5F2E9] p-6 sm:p-9 border border-[#D5A04B]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
              Bulk Orders &amp; Custom BOQs
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Need Wholesale Rates for a Pune Site?
            </h2>
            <p className="text-xs sm:text-sm text-[#F5F2E9]/72">
              Share your plant list or planter count on WhatsApp for direct nursery pricing.
            </p>
          </div>
          <a
            href={bulkWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="uiverse-btn-whatsapp px-6 py-3.5 rounded-xl text-sm font-semibold whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Request Quote</span>
          </a>
        </div>
      </div>
    </main>
  );
}