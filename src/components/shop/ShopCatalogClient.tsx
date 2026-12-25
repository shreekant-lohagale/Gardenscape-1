'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, ArrowLeft, Sparkles } from 'lucide-react';
import { CATALOG_ITEMS, SHOP_CATEGORIES } from '@/data/catalog';
import { ProductCard } from '@/components/shop/ProductCard';

type SortOption = 'featured' | 'name-asc';

export function ShopCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = CATALOG_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'featured') return filtered;

    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <main className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb + Header */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6F873D] hover:text-[#1A3A27] transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A3A27]/8 border border-[#1A3A27]/15 text-[11px] font-bold tracking-[0.18em] uppercase text-[#1A3A27] mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>Retail &amp; B2B Wholesale</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1A3A27] leading-tight">
                Shop &amp; <span className="italic font-medium text-[#C86E2D]">Services</span>
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-[#1A2820]/75 max-w-2xl">
                Explore nursery-fresh plants, architectural planters, organic growing media, and turnkey landscape execution tailored for Indian climates.
              </p>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-[#82977A] shrink-0">
              Showing {filteredAndSorted.length} of {CATALOG_ITEMS.length} offerings
            </p>
          </div>
        </div>

        {/* Filter Bar: Search + Sort + Category Chips */}
        <div className="bg-white rounded-3xl border border-[#82977A]/25 p-4 sm:p-6 mb-10 space-y-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#82977A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plants, pots, cocopeat, landscaping..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F2E9] border border-[#82977A]/35 text-sm text-[#1A3A27] placeholder:text-[#82977A] focus:outline-none focus:border-[#1A3A27]"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <SlidersHorizontal className="w-4 h-4 text-[#1A3A27] shrink-0" />
              <label htmlFor="shop-sort" className="text-xs font-semibold text-[#1A3A27] shrink-0">
                Sort by:
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3.5 py-2.5 rounded-xl bg-[#F5F2E9] border border-[#82977A]/35 text-xs sm:text-sm font-semibold text-[#1A3A27] focus:outline-none focus:border-[#1A3A27]"
              >
                <option value="featured">Featured</option>
                <option value="name-asc">Name: A – Z</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {SHOP_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                    active
                      ? 'bg-[#1A3A27] text-[#F5F2E9] border-[#1A3A27] shadow-sm'
                      : 'bg-[#F5F2E9] text-[#1A3A27] border-[#82977A]/30 hover:border-[#1A3A27]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredAndSorted.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#82977A]/25 p-12 text-center space-y-3">
            <p className="font-serif text-3xl font-semibold text-[#1A3A27]">
              No matching products or services
            </p>
            <p className="text-sm text-[#1A2820]/70">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setSortBy('featured');
              }}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-xs font-semibold hover:bg-[#234B35]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSorted.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
