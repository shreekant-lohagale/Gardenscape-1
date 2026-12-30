'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Calculator, Sparkles } from 'lucide-react';
import { CATALOG_ITEMS } from '@/data/catalog';

const STEPS = [
  {
    id: '01',
    label: '01 Design',
    title: 'Site Walk & MPLA Concept',
    line: 'Soil checks, sun mapping, and architectural zoning tailored to your Pune plot.',
    tag: '2D / 3D Concept',
  },
  {
    id: '02',
    label: '02 Source',
    title: 'Acclimatized Nursery & Vessels',
    line: 'Direct wholesale plants, FRP/ceramic planters, and organic soil from our nursery.',
    tag: 'Direct B2B Rates',
  },
  {
    id: '03',
    label: '03 Execute',
    title: 'Turnkey Planting & Irrigation',
    line: 'Clean grading, drainage, drip lines, and supervised planting handed over on schedule.',
    tag: 'End-to-End Site',
  },
  {
    id: '04',
    label: '04 Care',
    title: 'Scheduled Monthly AMC',
    line: 'Chemical-free pruning, compost top-ups, and seasonal plant rotation year-round.',
    tag: 'Predictable AMC',
  },
] as const;

const FEATURED_SLUGS = [
  'indoor-outdoor-plants',
  'statement-planters',
  'designer-pots',
  'enriched-garden-soil',
  'washed-cocopeat-blocks',
];

export function StudioEngineSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = STEPS[activeStep];

  const featuredShop = FEATURED_SLUGS.map((slug) =>
    CATALOG_ITEMS.find((item) => item.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section id="process" className="py-12 sm:py-18 bg-[#EBE6D8]/50 border-y border-[#234B35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* CHAPTER 3: Compact Dark Process Switcher + Interactive Tools */}
        <div className="rounded-[2rem] bg-[#152E20] text-[#F5F2E9] p-5 sm:p-8 lg:p-10 border border-[#D5A04B]/28 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left: 1-Screen Interactive 4-Step Switcher */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {STEPS.map((step, idx) => {
                const isSelected = idx === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'text-[#152E20]'
                        : 'text-[#F5F2E9]/70 hover:text-[#F5F2E9] bg-[#F5F2E9]/[0.06]'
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
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-2 min-h-[104px]"
              >
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                  {current.tag}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                  {current.title}
                </h2>
                <p className="text-sm text-[#F5F2E9]/75 max-w-xl leading-relaxed">
                  {current.line}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: 2 Interactive Sales Tools */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <Link
              href="/estimator"
              className="group p-4 rounded-2xl bg-[#F5F2E9]/[0.07] hover:bg-[#F5F2E9]/[0.13] border border-[#D5A04B]/35 transition-colors flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#D5A04B] text-[#152E20] flex items-center justify-center shrink-0">
                  <Calculator className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#F5F2E9] truncate">
                    Landscape &amp; AMC Estimator
                  </p>
                  <p className="text-[11px] text-[#F5F2E9]/68 truncate">
                    Get a Pune budget range in 30 sec
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#D5A04B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/plant-finder"
              className="group p-4 rounded-2xl bg-[#F5F2E9]/[0.05] hover:bg-[#F5F2E9]/[0.11] border border-[#F5F2E9]/14 transition-colors flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#829B45]/25 text-[#B6D984] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#F5F2E9] truncate">
                    Plant &amp; Planter Finder
                  </p>
                  <p className="text-[11px] text-[#F5F2E9]/68 truncate">
                    Match space &amp; sunlight in 3 taps
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#D5A04B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* CHAPTER 4: Curated Shop Horizontal Swipe Reel */}
        <div className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#82977A]">
                Nursery &amp; Supplies
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20] leading-tight mt-1">
                Curated <span className="italic font-medium text-[#234B35]">Essentials</span>
              </h2>
            </div>

            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#234B35]/14 text-xs font-bold text-[#152E20] hover:bg-[#152E20] hover:text-[#F5F2E9] transition-colors whitespace-nowrap"
            >
              <span>Shop All {CATALOG_ITEMS.length}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]" />
            </Link>
          </div>

          <div className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 pb-1">
            {featuredShop.map((item) => (
              <Link
                key={item.id}
                href={`/shop/${item.slug}`}
                className="uiverse-card group shrink-0 w-[64vw] sm:w-[38vw] lg:w-auto snap-start overflow-hidden flex flex-col bg-white/95"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EBE6D8]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#152E20]/85 text-[9px] font-bold uppercase tracking-[0.14em] text-[#D5A04B]">
                    {item.badge}
                  </span>
                </div>

                <div className="p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#152E20] truncate group-hover:text-[#234B35]">
                      {item.name}
                    </h3>
                    <p className="text-[11px] font-medium text-[#82977A] truncate">
                      {item.priceLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#D5A04B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}