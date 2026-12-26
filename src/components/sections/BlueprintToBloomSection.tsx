'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  MoveHorizontal,
  Compass,
  Sprout,
  Play,
  Pause,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Sparkles,
  Ruler,
  Droplets,
  Sun,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { BEFORE_AFTER_IMAGE } from '@/data/content';

interface PhaseDeliverable {
  title: string;
  detail: string;
}

const PHASE_1_DELIVERABLES: PhaseDeliverable[] = [
  {
    title: 'Landscape Architecture',
    detail: 'Spatial zoning, circulation paths, and structural grading tailored to your site.',
  },
  {
    title: 'Garden Design & Themes',
    detail: 'Tropical courtyard, minimalist zen, native meadow, or resort-inspired palettes.',
  },
  {
    title: 'Residential & Commercial',
    detail: 'Private bungalows, villa courtyards, corporate campuses, and retail plazas.',
  },
  {
    title: 'Resort & Rooftop Gardens',
    detail: 'Lightweight terrace waterproofing, wind-resilient planting, and hospitality lounges.',
  },
  {
    title: '3D Visualization',
    detail: 'Walkthrough renders so you preview sunlight, textures, and plant scale before execution.',
  },
  {
    title: 'Project Consultation',
    detail: 'Sunlight mapping, drainage guidance, soil testing, and phased execution planning.',
  },
];

const PHASE_2_DELIVERABLES: PhaseDeliverable[] = [
  {
    title: 'Landscape Execution',
    detail: 'Turnkey civil hardscaping, lighting conduits, irrigation lines, and softscaping.',
  },
  {
    title: 'Garden Maintenance (AMC)',
    detail: 'Scheduled pruning, organic nutrition cycles, pest care, and seasonal refreshes.',
  },
  {
    title: 'Indoor, Outdoor & Wholesale Plants',
    detail: 'Sun-hardened specimen trees, architectural palms, hedges, and bulk nursery supply.',
  },
  {
    title: 'Designer Pots & Statement Planters',
    detail: 'FRP, terracotta, ceramic, and custom-finished vessels scaled to architecture.',
  },
  {
    title: 'Precision Garden Tools',
    detail: 'Ergonomic pruning shears, watering instruments, and maintenance essentials.',
  },
  {
    title: 'Soil, Cocopeat & Organic Manure',
    detail: 'Washed low-EC cocopeat blocks, enriched loam mixes, and nutrient-dense compost.',
  },
];

const SLIDER_PRESETS = [
  { id: 'blueprint', label: 'Blueprint', value: 84 },
  { id: 'split', label: '50 / 50', value: 50 },
  { id: 'bloom', label: 'Full Bloom', value: 16 },
] as const;

const HANDOFF_MILESTONES = [
  { icon: Ruler, step: '01', label: 'Site Survey & CAD Plan', threshold: 75 },
  { icon: Layers, step: '02', label: 'Hardscape & Soil Prep', threshold: 52 },
  { icon: Droplets, step: '03', label: 'Irrigation & Planting', threshold: 30 },
  { icon: Sun, step: '04', label: 'Thriving Living Space', threshold: 0 },
];

export function BlueprintToBloomSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sliderPosRef = useRef<number>(50);
  const sliderTweenRef = useRef<gsap.core.Tween | gsap.core.Timeline | null>(null);
  const hasUserInteractedRef = useRef<boolean>(false);

  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isAutoSweeping, setIsAutoSweeping] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<string>('split');
  const [expandedP1, setExpandedP1] = useState<number>(0);
  const [expandedP2, setExpandedP2] = useState<number>(0);

  // Sync ref for smooth GSAP transitions
  const updateSlider = (val: number) => {
    const clamped = Math.min(95, Math.max(5, val));
    sliderPosRef.current = clamped;
    setSliderPos(clamped);
  };

  // Smooth GSAP glide to a preset slider position
  const glideSliderTo = (target: number, presetId?: string) => {
    hasUserInteractedRef.current = true;
    setIsAutoSweeping(false);
    sliderTweenRef.current?.kill();

    if (presetId) setActivePreset(presetId);

    const proxy = { val: sliderPosRef.current };
    sliderTweenRef.current = gsap.to(proxy, {
      val: target,
      duration: 0.8,
      ease: 'power3.inOut',
      onUpdate: () => updateSlider(Number(proxy.val.toFixed(1))),
    });
  };

  // Determine active preset indicator automatically when dragging
  useEffect(() => {
    if (sliderPos >= 70) {
      setActivePreset('blueprint');
    } else if (sliderPos <= 30) {
      setActivePreset('bloom');
    } else {
      setActivePreset('split');
    }
  }, [sliderPos]);

  // Continuous smooth Auto-Sweep mode when toggled by user
  useEffect(() => {
    if (!isAutoSweeping) return;

    sliderTweenRef.current?.kill();
    const proxy = { val: sliderPosRef.current };

    const tl = gsap.timeline({ repeat: -1 });
    tl.to(proxy, {
      val: 84,
      duration: 1.8,
      ease: 'sine.inOut',
      onUpdate: () => updateSlider(Number(proxy.val.toFixed(1))),
    })
      .to(proxy, {
        val: 16,
        duration: 2.4,
        ease: 'sine.inOut',
        onUpdate: () => updateSlider(Number(proxy.val.toFixed(1))),
      })
      .to(proxy, {
        val: 50,
        duration: 1.6,
        ease: 'sine.inOut',
        onUpdate: () => updateSlider(Number(proxy.val.toFixed(1))),
      });

    sliderTweenRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [isAutoSweeping]);

  // GSAP ScrollTrigger Entrance + Subtle Intro Comparison Sweep
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Masked editorial heading reveal
      gsap.from('.gs-btb-line', {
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

      // 2. Subtitle & pill fade in
      gsap.from('.gs-btb-fade', {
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

      // 3. Three-column editorial choreography
      gsap.from('.collab-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-btb-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // 4. Bottom handoff bridge entrance
      gsap.from('.gs-handoff-bar', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-handoff-bar',
          start: 'top 88%',
          once: true,
        },
      });

      // 5. Gentle architectural backdrop drift on scroll
      gsap.to('.gs-btb-bg-drift', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 6. One-time inviting demo glide so visitors immediately notice the draggable arch
      ScrollTrigger.create({
        trigger: '.gs-btb-arch',
        start: 'top 72%',
        once: true,
        onEnter: () => {
          if (hasUserInteractedRef.current) return;
          const proxy = { val: 50 };
          const introTl = gsap.timeline({ delay: 0.35 });
          introTl
            .to(proxy, {
              val: 72,
              duration: 0.9,
              ease: 'power2.inOut',
              onUpdate: () => {
                if (!hasUserInteractedRef.current) {
                  updateSlider(Number(proxy.val.toFixed(1)));
                }
              },
            })
            .to(proxy, {
              val: 28,
              duration: 1.15,
              ease: 'power2.inOut',
              onUpdate: () => {
                if (!hasUserInteractedRef.current) {
                  updateSlider(Number(proxy.val.toFixed(1)));
                }
              },
            })
            .to(proxy, {
              val: 50,
              duration: 0.85,
              ease: 'power2.out',
              onUpdate: () => {
                if (!hasUserInteractedRef.current) {
                  updateSlider(Number(proxy.val.toFixed(1)));
                }
              },
            });
          sliderTweenRef.current = introTl;
        },
      });
    }, sectionRef);

    return () => {
      sliderTweenRef.current?.kill();
      ctx.revert();
    };
  }, []);

  const handleManualRangeChange = (value: number) => {
    hasUserInteractedRef.current = true;
    setIsAutoSweeping(false);
    sliderTweenRef.current?.kill();
    updateSlider(value);
  };

  // Cursor spotlight tracking for dark architectural card
  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  // Derived phase emphasis based on live slider position
  const blueprintPercent = Math.round(sliderPos);
  const bloomPercent = 100 - blueprintPercent;
  const blueprintDominant = sliderPos >= 58;
  const bloomDominant = sliderPos <= 42;

  return (
    <section
      id="blueprint-to-bloom"
      ref={sectionRef}
      className="collab-section gs-grain relative overflow-hidden py-20 sm:py-28 bg-[#F5F2E9] border-y border-[#82977A]/25"
    >
      {/* Subtle Dual-Tone Background Ambient Glows & Drafting Lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-0 w-[440px] h-[440px] rounded-full bg-[#162C3B]/8 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-[#829B45]/12 blur-[120px]" />

        <svg
          className="gs-btb-bg-drift absolute inset-0 w-full h-full opacity-[0.05] text-[#162C3B]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="0" y1="220" x2="1440" y2="220" stroke="currentColor" strokeDasharray="6 10" />
          <line x1="0" y1="680" x2="1440" y2="680" stroke="currentColor" strokeDasharray="6 10" />
          <circle cx="720" cy="460" r="340" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================
            SECTION HEADER — EDITORIAL TYPOGRAPHY & LIVE STATUS PILL
        ================================================================ */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="gs-btb-fade inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#162C3B]/10 border border-[#162C3B]/15 text-[#162C3B] text-[11px] font-bold tracking-[0.2em] uppercase">
            <span className="uiverse-pulse-dot" />
            <span>End-to-End Expertise</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#162C3B] leading-[1.04] tracking-tight">
            <span className="gs-reveal-mask block">
              <span className="gs-btb-line block">
                From Blueprint{' '}
                <span className="italic font-medium gs-text-shimmer pr-1">to Bloom</span>
              </span>
            </span>
          </h2>

          <p className="gs-btb-fade text-sm sm:text-base text-[#152E20]/75 leading-relaxed max-w-2xl mx-auto">
            Plan it with precision. Grow it with care. Every{' '}
            <strong className="text-[#152E20]">Gardenscape Agritech</strong> project moves
            seamlessly from architectural vision to living garden. Drag the arched comparator
            below to watch engineering become ecology.
          </p>
        </div>

        {/* ================================================================
            3-COLUMN INTERACTIVE TRANSFORMATION GRID
        ================================================================ */}
        <div className="gs-btb-grid grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* ==============================================================
              LEFT: PHASE 1 — LANDSCAPE ARCHITECTURE & PLANNING (ARCHITECTURAL NAVY)
          ============================================================== */}
          <div
            onMouseMove={handleSpotlightMove}
            className={`collab-reveal uiverse-card-dark lg:col-span-4 rounded-[1.85rem] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-500 ${
              blueprintDominant
                ? 'ring-2 ring-[#D5A04B]/70 shadow-[0_24px_60px_-14px_rgba(22,44,59,0.55)]'
                : 'shadow-[0_14px_38px_-14px_rgba(22,44,59,0.35)]'
            }`}
            style={{
              background: 'linear-gradient(160deg, #1A3547 0%, #10222E 100%)',
            }}
          >
            {/* Architectural Blueprint Drafting Grid */}
            <div className="absolute inset-0 opacity-[0.11] pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="navy-bp-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#F5F2E9" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#navy-bp-grid)" />
              </svg>
            </div>

            <div className="relative z-10 space-y-5">
              {/* Top Phase Header */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D5A04B]/55 bg-[#D5A04B]/12 text-[10px] font-bold tracking-[0.2em] uppercase text-[#D5A04B]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Phase 1 — We Design</span>
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#F5F2E9]/55">
                  {blueprintPercent}% VIEW
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#F5F2E9] leading-snug">
                  Landscape Architecture &amp; Planning
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#F5F2E9]/72 leading-relaxed">
                  Architectural planning calibrated to site topography, natural light, and the
                  people who inhabit the space.
                </p>
              </div>

              {/* Interactive Expandable Deliverables */}
              <ul className="space-y-2 pt-1">
                {PHASE_1_DELIVERABLES.map((item, idx) => {
                  const isOpen = expandedP1 === idx;
                  return (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() => setExpandedP1(idx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#F5F2E9]/10 border-[#D5A04B]/45'
                            : 'bg-[#F5F2E9]/[0.03] border-[#F5F2E9]/10 hover:bg-[#F5F2E9]/8 hover:border-[#F5F2E9]/20'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-sm font-medium text-[#F5F2E9]">
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-transform duration-300 ${
                                isOpen ? 'bg-[#D5A04B] scale-125' : 'bg-[#D5A04B]/60'
                              }`}
                            />
                            <span>{item.title}</span>
                          </span>
                          <ChevronRight
                            className={`w-3.5 h-3.5 text-[#D5A04B] transition-transform duration-300 ${
                              isOpen ? 'rotate-90' : 'opacity-50'
                            }`}
                          />
                        </div>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.p
                              initial={{ opacity: 0, height: 0, marginTop: 0 }}
                              animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
                              exit={{ opacity: 0, height: 0, marginTop: 0 }}
                              transition={{ duration: 0.25 }}
                              className="text-xs text-[#F5F2E9]/70 pl-4 leading-relaxed overflow-hidden"
                            >
                              {item.detail}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Phase 1 Footer CTA */}
            <div className="relative z-10 mt-6 pt-5 border-t border-[#F5F2E9]/12 flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-[#F5F2E9]/60">CAD • 3D • ZONING</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#D5A04B] hover:text-[#F5F2E9] transition-colors"
              >
                <span>Plan Your Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* ==============================================================
              CENTER: INTERACTIVE ARCHED BLUEPRINT-TO-BLOOM COMPARATOR
          ============================================================== */}
          <div className="collab-reveal gs-btb-arch lg:col-span-4 flex flex-col items-center justify-between gap-4">
            {/* Live Blueprint / Bloom Split Readout */}
            <div className="w-full max-w-sm flex items-center justify-between px-4 py-2 rounded-2xl bg-[#FAF8F2] border border-[#234B35]/12 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#162C3B]" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#162C3B]">
                  Blueprint {blueprintPercent}%
                </span>
              </div>
              <div className="h-3.5 w-[1px] bg-[#234B35]/15" />
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#234B35]">
                  Bloom {bloomPercent}%
                </span>
                <span className="w-2 h-2 rounded-full bg-[#829B45]" />
              </div>
            </div>

            {/* Tall Arched Architectural Comparator Window */}
            <div className="w-full max-w-sm p-2.5 rounded-t-[13rem] rounded-b-[2rem] border border-[#D5A04B]/65 bg-gradient-to-b from-[#FAF8F2] to-[#EBE6D8]/90 shadow-[0_24px_65px_-20px_rgba(21,46,32,0.34)]">
              <div
                className={`relative h-[400px] sm:h-[445px] rounded-t-[12.2rem] rounded-b-[1.45rem] overflow-hidden select-none bg-[#162C3B] transition-shadow duration-300 ${
                  isDragging ? 'ring-2 ring-[#D5A04B]' : ''
                }`}
              >
                {/* AFTER LAYER: Full Color Vibrant Sunlit Garden */}
                <SafeImage
                  src={BEFORE_AFTER_IMAGE}
                  alt="Vibrant sunlit living garden engineered by Gardenscape Agritech"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E2016]/55 via-transparent to-transparent" />

                {/* BEFORE LAYER: Architectural Blueprint CAD Feel */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <SafeImage
                    src={BEFORE_AFTER_IMAGE}
                    alt="Architectural monochrome blueprint view"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-75"
                  />
                  {/* Deep Blueprint Tint */}
                  <div className="absolute inset-0 bg-[#162C3B]/55 mix-blend-multiply" />

                  {/* Crisp CAD Technical Grid + Crosshairs Overlay */}
                  <div className="pointer-events-none absolute inset-0 opacity-35">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern
                          id="arch-cad-grid"
                          width="24"
                          height="24"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 24 0 L 0 0 0 24"
                            fill="none"
                            stroke="#F5F2E9"
                            strokeWidth="0.55"
                          />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#arch-cad-grid)" />
                    </svg>
                  </div>

                  {/* CAD Architectural Drafting Annotations */}
                  <div className="pointer-events-none absolute top-14 left-5 flex flex-col gap-1 font-mono text-[9px] tracking-widest text-[#F5F2E9]/85 uppercase">
                    <span className="px-2 py-0.5 rounded bg-[#10222E]/70 border border-[#F5F2E9]/25 w-fit">
                      CAD-REV 04 • SCALE 1:50
                    </span>
                    <span className="text-[#D5A04B]">SUN PATH: E→W • DRAINAGE +2%</span>
                  </div>
                </div>

                {/* Top Center Arch Pill */}
                <div className="pointer-events-none absolute top-4 inset-x-0 flex justify-center z-10">
                  <span className="px-3 py-1 rounded-full bg-[#10222E]/70 backdrop-blur-md border border-[#F5F2E9]/20 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5F2E9]">
                    Interactive Comparison
                  </span>
                </div>

                {/* Vertical Golden Divider Beam + Tactile Spring Knob */}
                <div
                  className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#D5A04B] via-[#FAF8F2] to-[#D5A04B] pointer-events-none z-10 shadow-[0_0_16px_rgba(213,160,75,0.85)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <motion.div
                    animate={{
                      scale: isDragging ? 1.15 : 1,
                      boxShadow: isDragging
                        ? '0 0 0 8px rgba(213, 160, 75, 0.28)'
                        : '0 8px 24px rgba(14, 32, 22, 0.45)',
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#FAF8F2] border-2 border-[#D5A04B] flex items-center justify-center text-[#152E20]"
                  >
                    <MoveHorizontal className="w-4 h-4" />
                  </motion.div>
                </div>

                {/* Bottom Corner Labels */}
                <span className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-[#162C3B]/88 backdrop-blur-md border border-[#F5F2E9]/20 text-[10px] font-bold uppercase tracking-wider text-[#F5F2E9]">
                  Blueprint
                </span>
                <span className="pointer-events-none absolute bottom-3.5 right-3.5 z-10 px-3 py-1 rounded-full bg-[#152E20]/88 backdrop-blur-md border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-wider text-[#D5A04B]">
                  Bloom
                </span>

                {/* Accessible Full-Area Invisible Range Input */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  step={0.5}
                  value={sliderPos}
                  onPointerDown={() => setIsDragging(true)}
                  onPointerUp={() => setIsDragging(false)}
                  onPointerCancel={() => setIsDragging(false)}
                  onChange={(e) => handleManualRangeChange(Number(e.target.value))}
                  aria-label="Drag to compare Blueprint and Bloom"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>
            </div>

            {/* Interactive Preset Pill Switcher + Auto-Sweep Toggle */}
            <div className="w-full max-w-sm flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#EBE6D8]/90 border border-[#234B35]/12 flex-1">
                {SLIDER_PRESETS.map((preset) => {
                  const isActive = activePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => glideSliderTo(preset.value, preset.id)}
                      className={`relative flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-colors ${
                        isActive
                          ? 'text-[#F5F2E9]'
                          : 'text-[#152E20]/75 hover:text-[#152E20]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="btb-preset-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#234B35] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  hasUserInteractedRef.current = true;
                  setIsAutoSweeping((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-[11px] font-semibold transition-colors shrink-0 ${
                  isAutoSweeping
                    ? 'bg-[#D5A04B] text-[#152E20] border-[#D5A04B]'
                    : 'bg-[#FAF8F2] text-[#152E20] border-[#234B35]/18 hover:border-[#234B35]'
                }`}
                aria-label={isAutoSweeping ? 'Pause Auto-Sweep Preview' : 'Play Auto-Sweep Preview'}
                title={isAutoSweeping ? 'Pause Auto-Sweep' : 'Auto-Sweep Preview'}
              >
                {isAutoSweeping ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Auto</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* ==============================================================
              RIGHT: PHASE 2 — EXECUTION & NURSERY SUPPLY (BOTANICAL IVORY)
          ============================================================== */}
          <div
            className={`collab-reveal uiverse-card lg:col-span-4 bg-[#FAF8F2] text-[#152E20] rounded-[1.85rem] p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 ${
              bloomDominant
                ? 'ring-2 ring-[#829B45]/75 shadow-[0_24px_60px_-16px_rgba(35,75,53,0.28)]'
                : 'shadow-[0_12px_34px_-14px_rgba(21,46,32,0.12)]'
            }`}
          >
            <div className="space-y-5">
              {/* Top Phase Header */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#234B35] text-[#F5F2E9] text-[10px] font-bold tracking-[0.2em] uppercase">
                  <Sprout className="w-3.5 h-3.5 text-[#D5A04B]" />
                  <span>Phase 2 — We Grow</span>
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#82977A]">
                  {bloomPercent}% VIEW
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#152E20] leading-snug">
                  Execution &amp; Nursery Supply
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#152E20]/72 leading-relaxed">
                  We supply, plant, and maintain—ensuring every architectural blueprint flourishes
                  season after season.
                </p>
              </div>

              {/* Interactive Expandable Deliverables */}
              <ul className="space-y-2 pt-1">
                {PHASE_2_DELIVERABLES.map((item, idx) => {
                  const isOpen = expandedP2 === idx;
                  return (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() => setExpandedP2(idx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all duration-300 ${
                          isOpen
                            ? 'bg-white border-[#829B45]/50 shadow-xs'
                            : 'bg-[#F5F2E9]/70 border-[#234B35]/10 hover:bg-white hover:border-[#234B35]/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-sm font-medium text-[#152E20]">
                          <span className="flex items-center gap-2.5">
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                                isOpen ? 'text-[#829B45]' : 'text-[#82977A]/70'
                              }`}
                            />
                            <span>{item.title}</span>
                          </span>
                          <ChevronRight
                            className={`w-3.5 h-3.5 text-[#234B35] transition-transform duration-300 ${
                              isOpen ? 'rotate-90' : 'opacity-45'
                            }`}
                          />
                        </div>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.p
                              initial={{ opacity: 0, height: 0, marginTop: 0 }}
                              animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
                              exit={{ opacity: 0, height: 0, marginTop: 0 }}
                              transition={{ duration: 0.25 }}
                              className="text-xs text-[#152E20]/70 pl-6 leading-relaxed overflow-hidden"
                            >
                              {item.detail}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Phase 2 Footer CTA */}
            <div className="mt-6 pt-5 border-t border-[#234B35]/12 flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-[#82977A]">PLANTS • POTS • MEDIA</span>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#234B35] hover:text-[#829B45] transition-colors"
              >
                <span>Browse Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* ================================================================
            BOTTOM ZERO-GAP HANDOFF TRACKER (SYNCED LIVE TO SLIDER)
        ================================================================ */}
        <div className="gs-handoff-bar mt-10 sm:mt-12 rounded-[1.75rem] bg-[#FAF8F2] border border-[#234B35]/14 p-6 sm:p-7 shadow-[0_14px_40px_rgba(21,46,32,0.08)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Title + Synced Progress Bar */}
            <div className="lg:w-72 shrink-0 space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#829B45]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Zero-Gap Turnkey Handoff</span>
              </div>
              <p className="font-serif text-2xl font-semibold text-[#152E20] leading-tight">
                One Team From CAD to Canopy
              </p>
              <div className="pt-1">
                <div className="h-1.5 w-full rounded-full bg-[#234B35]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#162C3B] via-[#829B45] to-[#D5A04B] transition-all duration-150"
                    style={{ width: `${Math.max(12, bloomPercent)}%` }}
                  />
                </div>
                <p className="text-[10px] font-semibold text-[#82977A] mt-1.5 uppercase tracking-wider">
                  Transformation Progress: {bloomPercent}% Matured
                </p>
              </div>
            </div>

            {/* 4 Live-Highlighted Handoff Milestones */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
              {HANDOFF_MILESTONES.map((milestone) => {
                const Icon = milestone.icon;
                const isReached = bloomPercent >= 100 - milestone.threshold - 15;
                return (
                  <div
                    key={milestone.step}
                    className={`p-3.5 rounded-2xl border transition-all duration-300 ${
                      isReached
                        ? 'bg-[#234B35] text-[#F5F2E9] border-[#234B35] shadow-md'
                        : 'bg-[#F5F2E9]/70 text-[#152E20] border-[#234B35]/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Icon
                        className={`w-4 h-4 ${
                          isReached ? 'text-[#D5A04B]' : 'text-[#82977A]'
                        }`}
                      />
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          isReached ? 'text-[#D5A04B]' : 'text-[#82977A]'
                        }`}
                      >
                        {milestone.step}
                      </span>
                    </div>
                    <p className="text-xs font-semibold leading-snug">{milestone.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Direct CTA */}
            <div className="shrink-0">
              <a
                href="#contact"
                className="uiverse-btn-primary w-full lg:w-auto px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold"
              >
                <Sparkles className="w-4 h-4 text-[#D5A04B]" />
                <span>Start Transformation</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}