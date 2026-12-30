'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Home,
  Hotel,
  Sparkles,
  Trees,
} from 'lucide-react';
import { CATALOG_ITEMS } from '@/data/catalog';

const STEPS = [
  {
    id: '01',
    label: '01 Design',
    title: 'Site Walk & MPLA Concept',
    line: 'Soil checks, sun mapping, and architectural zoning built for your Pune plot.',
  },
  {
    id: '02',
    label: '02 Source',
    title: 'Acclimatized Nursery & Vessels',
    line: 'Direct wholesale plants, FRP/ceramic planters, and organic soil from our nursery.',
  },
  {
    id: '03',
    label: '03 Execute',
    title: 'Turnkey Planting & Irrigation',
    line: 'Clean grading, drainage, drip lines, and supervised execution on schedule.',
  },
  {
    id: '04',
    label: '04 Care',
    title: 'Scheduled Monthly AMC',
    line: 'Chemical-free pruning, compost refills, and seasonal rotation year-round.',
  },
] as const;

const QUICK_ESTIMATE_TYPES = [
  { id: 'villa', label: 'Villa', icon: Home },
  { id: 'hospitality', label: 'Cafe / Hotel', icon: Hotel },
  { id: 'society', label: 'Society', icon: Trees },
  { id: 'commercial', label: 'IT Park', icon: Building2 },
] as const;

const FEATURED_SLUGS = [
  'indoor-outdoor-plants',
  'statement-planters',
  'designer-pots',
  'enriched-garden-soil',
  'washed-cocopeat-blocks',
];

export function StudioEngineSection() {
  const shopReelRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [shopProgress, setShopProgress] = useState(0);
  const [activeShopIdx, setActiveShopIdx] = useState(0);

  const current = STEPS[activeStep];

  const featuredShop = FEATURED_SLUGS.map((slug) =>
    CATALOG_ITEMS.find((item) => item.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const handleShopScroll = () => {
    const el = shopReelRef.current;
    if (!el || featuredShop.length <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = Math.max(0, Math.min(1, el.scrollLeft / maxScroll));
    setShopProgress(ratio);
    setActiveShopIdx(Math.round(ratio * (featuredShop.length - 1)));
  };

  return (
    <section className="py-10 bg-[#EBE6D8]/55 border-y border-[#234B35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* CHAPTER 3: Compact Dark Studio Switcher + Inline Mini-Estimator Hook */}
        <div className="rounded-[1.75rem] bg-[#152E20] text-[#F5F2E9] p-5 border border-[#D5A04B]/28 shadow-xl space-y-5">
          {/* 4-Step Pill Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {STEPS.map((step, idx) => {
              const isSelected = idx === activeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'text-[#152E20]'
                      : 'text-[#F5F2E9]/72 bg-[#F5F2E9]/[0.06]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="home-step-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D5A04B]"
                    />
                  )}
                  <span className="relative z-10">{step.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-1.5 min-h-[76px]"
            >
              <h2 className="font-serif text-[1.75rem] font-semibold leading-tight">
                {current.title}
              </h2>
              <p className="text-xs text-[#F5F2E9]/74 leading-relaxed">
                {current.line}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Inline Mini-Estimator Quick-Launch Grid */}
          <div className="pt-4 border-t border-[#F5F2E9]/12 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                <Calculator className="w-3.5 h-3.5" />
                <span>Quick Budget Check</span>
              </span>
              <span className="text-[10px] font-medium text-[#F5F2E9]/60">
                Tap property type
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {QUICK_ESTIMATE_TYPES.map((prop) => {
                const Icon = prop.icon;
                return (
                  <Link
                    key={prop.id}
                    href={`/estimator?property=${prop.id}`}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F5F2E9]/[0.07] border border-[#F5F2E9]/14 text-xs font-semibold text-[#F5F2E9] active:scale-95 transition-transform"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Icon className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
                      <span className="truncate">{prop.label}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]/80 shrink-0" />
                  </Link>
                );
              })}
            </div>

            <Link
              href="/plant-finder"
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#829B45]/18 border border-[#829B45]/35 text-xs font-semibold text-[#D9F0B2] active:scale-[0.98] transition-transform"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>Not sure what plants fit? Try 3-Tap Plant Finder</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* CHAPTER 4: Aesop-Style Peek-Edge Shop Swipe Strip + Progress Hairline */}
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#82977A]">
                Nursery &amp; Supplies
              </p>
              <h2 className="font-serif text-[2rem] font-semibold text-[#152E20] leading-none mt-1">
                Curated <span className="italic font-medium text-[#234B35]">Essentials</span>
              </h2>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#234B35]/14 text-xs font-bold text-[#152E20] active:scale-95 transition-transform whitespace-nowrap"
            >
              <span>Shop All {CATALOG_ITEMS.length}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]" />
            </Link>
          </div>

          {/* Peek-Edge Shop Track (68vw shows next card clearly) */}
          <div
            ref={shopReelRef}
            onScroll={handleShopScroll}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-1 scroll-pl-4"
          >
            {featuredShop.map((item) => (
              <Link
                key={item.id}
                href={`/shop/${item.slug}`}
                className="group shrink-0 w-[68vw] sm:w-[42vw] snap-start rounded-[1.5rem] overflow-hidden bg-white border border-[#234B35]/10 shadow-[0_10px_28px_-16px_rgba(21,46,32,0.2)] active:scale-[0.985] transition-transform"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EBE6D8]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Minimal 2-Line Caption (No Badge Clutter) */}
                <div className="p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-bold text-[#152E20] truncate leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-[11px] font-medium text-[#82977A] truncate">
                      {item.priceLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#D5A04B] shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          {/* Continuous Swipe Progress Hairline + Slide Counter */}
          <div className="flex items-center gap-3 px-0.5">
            <div className="flex-1 h-[3px] rounded-full bg-[#234B35]/12 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#152E20] transition-[width] duration-150"
                style={{
                  width: `${Math.max(20, Math.round(shopProgress * 100))}%`,
                }}
              />
            </div>
            <span className="text-[11px] font-bold tracking-[0.16em] text-[#82977A] tabular-nums">
              0{activeShopIdx + 1} / 0{featuredShop.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}