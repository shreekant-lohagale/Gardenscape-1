'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { Search, ArrowRight } from 'lucide-react';
import { CATALOG_ITEMS, FILTER_TABS } from '@/data/catalog';
import { ProductCard } from '@/components/shop/ProductCard';

export function CatalogSection() {
  const [activeFilter, setActiveFilter] = useState<string>('All (10)');
  const [searchQuery, setSearchQuery] = useState('');
  const catalogGridRef = useRef<HTMLDivElement>(null);

  const filteredCatalog = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      const matchesTab = activeFilter === 'All (10)' || item.category === activeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  useEffect(() => {
    if (!catalogGridRef.current) return;
    const cards = catalogGridRef.current.querySelectorAll('.catalog-card');
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    }
  }, [activeFilter, searchQuery]);

  return (
    <section id="offerings" className="py-16 sm:py-24 bg-[#F5F2E9] border-t border-[#82977A]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#6F873D] mb-2">
              What We Serve &amp; Supply
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A3A27]">
              Turnkey Services &amp; Plant Storefront
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#1A2820]/75">
              Add plants, designer planters, and organic growing media straight to your bag, or request a custom quote for turnkey landscaping.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            {/* Live Search Bar */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#82977A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plants, planters, soil..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#82977A]/35 text-sm text-[#1A3A27] placeholder:text-[#82977A] focus:outline-none focus:border-[#1A3A27]"
              />
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-xs sm:text-sm font-semibold hover:bg-[#234B35] transition-colors shrink-0"
            >
              <span>Full Shop</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D5A04B]" />
            </Link>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  active
                    ? 'bg-[#1A3A27] text-[#F5F2E9] border-[#1A3A27] shadow-sm'
                    : 'bg-white text-[#1A3A27] border-[#82977A]/30 hover:border-[#1A3A27]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Photography Product & Service Cards */}
        <div
          ref={catalogGridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredCatalog.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
