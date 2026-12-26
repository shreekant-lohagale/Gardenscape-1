'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Compass,
  Droplets,
  Leaf,
  Layers,
  Pause,
  Play,
  Sparkles,
  Sprout,
  Sun,
  Trees,
} from 'lucide-react';

interface MarqueeCapability {
  id: string;
  label: string;
  serifAccent?: boolean;
  category: string;
  summary: string;
  href: string;
  icon: typeof Leaf;
}

const PRIMARY_TRACK_ITEMS: MarqueeCapability[] = [
  {
    id: 'execution',
    label: 'LANDSCAPE EXECUTION',
    category: 'Turnkey Build',
    summary: 'End-to-end civil hardscaping, drainage, irrigation, lighting, and curated planting.',
    href: '/#showcase',
    icon: Compass,
  },
  {
    id: 'plants',
    label: 'INDOOR & OUTDOOR PLANTS',
    serifAccent: true,
    category: 'Nursery Supply',
    summary: 'Acclimatized specimen palms, architectural foliage, hedges, and ornamental trees.',
    href: '/shop',
    icon: Leaf,
  },
  {
    id: 'design',
    label: 'TURNKEY LANDSCAPE DESIGN',
    category: 'Architecture',
    summary: 'Site-calibrated blueprints, 3D walkthroughs, and climate-smart botanical themes.',
    href: '/#blueprint-to-bloom',
    icon: Layers,
  },
  {
    id: 'wholesale',
    label: 'WHOLESALE NURSERY',
    serifAccent: true,
    category: 'Bulk Sourcing',
    summary: 'Project-scale healthy stock supplied directly for developers, resorts, and campuses.',
    href: '/#contact',
    icon: Trees,
  },
  {
    id: 'resorts',
    label: 'TERRACE & RESORT GARDENS',
    category: 'Signature Spaces',
    summary: 'Lightweight rooftop gardens, villa courtyards, and serene hospitality landscapes.',
    href: '/#showcase',
    icon: Sun,
  },
  {
    id: 'media',
    label: 'ORGANIC SOIL & COCOPEAT',
    serifAccent: true,
    category: 'Growing Media',
    summary: 'Washed low-EC cocopeat blocks, enriched garden loam, and nutrient-dense compost.',
    href: '/shop',
    icon: Sprout,
  },
];

const SECONDARY_PILL_ITEMS: MarqueeCapability[] = [
  {
    id: 'planters',
    label: 'Architectural Pots & Planters',
    category: 'Vessels',
    summary: 'FRP, terracotta, and bespoke sculptural planters sized for interiors and exteriors.',
    href: '/shop',
    icon: Layers,
  },
  {
    id: 'amc',
    label: 'Garden Maintenance (AMC)',
    category: 'Ongoing Care',
    summary: 'Scheduled pruning, organic fertilization, pest protection, and seasonal refreshes.',
    href: '/#process',
    icon: Droplets,
  },
  {
    id: 'tools',
    label: 'Precision Garden Tools',
    category: 'Equipment',
    summary: 'Durable ergonomic pruners, shears, and essential maintenance instruments.',
    href: '/shop',
    icon: Compass,
  },
  {
    id: 'courtyards',
    label: 'Private Villa Courtyards',
    category: 'Residential',
    summary: 'Custom sunlit sanctuaries blending natural stone, water elements, and lush canopy.',
    href: '/#showcase',
    icon: Sun,
  },
  {
    id: 'atriums',
    label: 'Commercial Green Atriums',
    category: 'Commercial',
    summary: 'Biophilic office lobbies and hospitality focal gardens engineered for low upkeep.',
    href: '/#showcase',
    icon: Trees,
  },
  {
    id: 'manure',
    label: 'Organic Manure & Compost',
    category: 'Soil Health',
    summary: 'Microbe-rich organic nutrition designed to sustain vibrant root development.',
    href: '/shop',
    icon: Sprout,
  },
];

export function MarqueeStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const skewTrackRef = useRef<HTMLDivElement | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [activeItem, setActiveItem] = useState<MarqueeCapability>(PRIMARY_TRACK_ITEMS[0]);
  const [hasInteracted, setHasInteracted] = useState(false);

  // GSAP ScrollTrigger: subtle kinetic skew responding to page scroll velocity + entrance reveal
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.gs-marquee-reveal', {
        opacity: 0,
        y: 18,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });

      if (skewTrackRef.current) {
        const setSkew = gsap.quickTo(skewTrackRef.current, 'skewX', {
          duration: 0.45,
          ease: 'power3.out',
        });

        let resetTimer: ReturnType<typeof setTimeout> | null = null;

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const velocity = self.getVelocity();
            const clampedSkew = gsap.utils.clamp(-3.2, 3.2, velocity / 550);
            setSkew(clampedSkew);

            if (resetTimer) clearTimeout(resetTimer);
            resetTimer = setTimeout(() => setSkew(0), 120);
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Cursor-tracking warm ochre spotlight inside the ribbon
  const handleSpotlightMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleSelectItem = (item: MarqueeCapability) => {
    setActiveItem(item);
    setHasInteracted(true);
  };

  const ActiveIcon = activeItem.icon;

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleSpotlightMove}
      aria-label="Gardenscape Agritech Capabilities Ribbon"
      className="gs-grain group/ribbon relative overflow-hidden bg-gradient-to-b from-[#152E20] via-[#1A3A27] to-[#12271B] text-[#F5F2E9] py-6 sm:py-8 border-y border-[#D5A04B]/30 select-none"
    >
      {/* Subtle Top & Bottom Metallic Ochre Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D5A04B]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#829B45]/60 to-transparent"
      />

      {/* Interactive Cursor-Tracking Warm Ochre Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/ribbon:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(520px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(213, 160, 75, 0.16), transparent 65%)',
        }}
      />

      {/* ================================================================
          TOP MICRO-BAR: LIVE CAPABILITY STATUS + MOTION PAUSE CONTROL
      ================================================================ */}
      <div className="gs-marquee-reveal relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#D5A04B]">
          <span className="uiverse-pulse-dot" />
          <span>Gardenscape Agritech • Full-Spectrum Capabilities</span>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F2E9]/8 hover:bg-[#F5F2E9]/16 border border-[#F5F2E9]/15 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5F2E9]/90 transition-colors"
          aria-label={isPaused ? 'Resume capability ticker' : 'Pause capability ticker'}
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3 text-[#D5A04B]" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3 text-[#D5A04B]" />
              <span>Pause</span>
            </>
          )}
        </motion.button>
      </div>

      {/* ================================================================
          DUAL-TRACK KINETIC RIBBONS (SCROLL-VELOCITY SKEW WRAPPER)
      ================================================================ */}
      <div ref={skewTrackRef} className="relative z-10 space-y-3.5 will-change-transform">
        {/* ROW 1 — PRIMARY EDITORIAL TYPOGRAPHY STREAM (FORWARD) */}
        <div className="gs-marquee-reveal relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <div
            className="animate-gs-marquee flex items-center whitespace-nowrap"
            style={isPaused ? { animationPlayState: 'paused' } : undefined}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 sm:gap-9 pr-6 sm:pr-9">
                {PRIMARY_TRACK_ITEMS.map((item) => {
                  const isActive = activeItem.id === item.id && hasInteracted;
                  return (
                    <div key={`${dup}-${item.id}`} className="flex items-center gap-6 sm:gap-9">
                      <button
                        type="button"
                        onMouseEnter={() => handleSelectItem(item)}
                        onFocus={() => handleSelectItem(item)}
                        onClick={() => handleSelectItem(item)}
                        className={`group/item inline-flex items-center gap-2.5 transition-all duration-300 focus:outline-none ${
                          item.serifAccent
                            ? 'font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] font-medium tracking-wide'
                            : 'font-sans text-xs sm:text-sm lg:text-base font-bold tracking-[0.22em] uppercase'
                        } ${
                          isActive
                            ? 'text-[#D5A04B]'
                            : 'text-[#F5F2E9]/90 hover:text-[#D5A04B]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover/item:opacity-100 group-hover/item:translate-x-0 text-[#D5A04B]" />
                      </button>

                      {/* Rotating Botanical Star Separator */}
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center text-[#D5A04B] text-sm transition-transform duration-500 group-hover/ribbon:rotate-90"
                      >
                        ✦
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2 — COUNTER-FLOW INTERACTIVE UIVERSE CAPABILITY PILLS (REVERSE) */}
        <div className="gs-marquee-reveal relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <div
            className="animate-gs-marquee-reverse flex items-center whitespace-nowrap"
            style={isPaused ? { animationPlayState: 'paused' } : undefined}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-3 sm:gap-4 pr-3 sm:pr-4">
                {SECONDARY_PILL_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isSelected = activeItem.id === item.id;

                  return (
                    <button
                      key={`${dup}-${item.id}`}
                      type="button"
                      onMouseEnter={() => handleSelectItem(item)}
                      onFocus={() => handleSelectItem(item)}
                      onClick={() => handleSelectItem(item)}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] sm:text-xs font-semibold tracking-wide transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#D5A04B] text-[#152E20] border-[#D5A04B] shadow-[0_6px_20px_rgba(213,160,75,0.35)]'
                          : 'bg-[#F5F2E9]/[0.06] text-[#F5F2E9]/85 border-[#F5F2E9]/14 hover:bg-[#F5F2E9]/14 hover:border-[#D5A04B]/55 hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-[#152E20]' : 'text-[#829B45]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================================================================
          BOTTOM LIVE CAPABILITY INSPECTOR BAR (MOTION ANIMATEPRESENCE)
      ================================================================ */}
      <div className="gs-marquee-reveal relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-5 pt-4 border-t border-[#F5F2E9]/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-h-[34px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#D5A04B]/18 border border-[#D5A04B]/35 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D5A04B]">
                <ActiveIcon className="w-3 h-3" />
                <span>{activeItem.category}</span>
              </span>
              <span className="font-semibold text-[#F5F2E9]">{activeItem.label}</span>
              <span className="hidden md:inline text-[#F5F2E9]/35">—</span>
              <span className="text-[#F5F2E9]/72 text-xs">{activeItem.summary}</span>
            </motion.div>
          </AnimatePresence>

          <Link
            href={activeItem.href}
            className="group/cta inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D5A04B] hover:text-[#F5F2E9] transition-colors shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}