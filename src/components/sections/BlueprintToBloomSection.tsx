'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import {
  MoveHorizontal,
  Compass,
  Sprout,
  Play,
  Pause,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { BEFORE_AFTER_IMAGE } from '@/data/content';

const PHASE_1_ITEMS = [
  'Landscape Architecture & Spatial Zoning',
  'Garden Design & Curated Themes',
  'Residential, Villa & Commercial Masterplans',
  'Resort & Lightweight Rooftop Gardens',
  '3D Visualization & Site Consultation',
];

const PHASE_2_ITEMS = [
  'Turnkey Hardscape & Softscape Execution',
  'Indoor, Outdoor & Wholesale Nursery Supply',
  'Designer Pots & Statement Planters',
  'Enriched Soil, Washed Cocopeat & Manure',
  'Scheduled Garden Maintenance (AMC)',
];

const SLIDER_PRESETS = [
  { id: 'blueprint', label: 'Blueprint', value: 84 },
  { id: 'split', label: '50 / 50', value: 50 },
  { id: 'bloom', label: 'Full Bloom', value: 16 },
] as const;

export function BlueprintToBloomSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sliderPosRef = useRef<number>(50);
  const sliderTweenRef = useRef<gsap.core.Tween | gsap.core.Timeline | null>(null);
  const hasUserInteractedRef = useRef<boolean>(false);

  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isAutoSweeping, setIsAutoSweeping] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<string>('split');

  const updateSlider = (val: number) => {
    const clamped = Math.min(95, Math.max(5, val));
    sliderPosRef.current = clamped;
    setSliderPos(clamped);
  };

  const glideSliderTo = (target: number, presetId?: string) => {
    hasUserInteractedRef.current = true;
    setIsAutoSweeping(false);
    sliderTweenRef.current?.kill();

    if (presetId) setActivePreset(presetId);

    const proxy = { val: sliderPosRef.current };
    sliderTweenRef.current = gsap.to(proxy, {
      val: target,
      duration: 0.75,
      ease: 'power3.inOut',
      onUpdate: () => updateSlider(Number(proxy.val.toFixed(1))),
    });
  };

  useEffect(() => {
    if (sliderPos >= 70) {
      setActivePreset('blueprint');
    } else if (sliderPos <= 30) {
      setActivePreset('bloom');
    } else {
      setActivePreset('split');
    }
  }, [sliderPos]);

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

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.gs-btb-line', {
        yPercent: 112,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.gs-btb-fade', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.collab-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-btb-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // One-time inviting demo glide when the arch scrolls into view
      ScrollTrigger.create({
        trigger: '.gs-btb-arch',
        start: 'top 74%',
        once: true,
        onEnter: () => {
          if (hasUserInteractedRef.current) return;
          const proxy = { val: 50 };
          const introTl = gsap.timeline({ delay: 0.35 });
          introTl
            .to(proxy, {
              val: 72,
              duration: 0.85,
              ease: 'power2.inOut',
              onUpdate: () => {
                if (!hasUserInteractedRef.current) {
                  updateSlider(Number(proxy.val.toFixed(1)));
                }
              },
            })
            .to(proxy, {
              val: 28,
              duration: 1.1,
              ease: 'power2.inOut',
              onUpdate: () => {
                if (!hasUserInteractedRef.current) {
                  updateSlider(Number(proxy.val.toFixed(1)));
                }
              },
            })
            .to(proxy, {
              val: 50,
              duration: 0.8,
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

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const blueprintDominant = sliderPos >= 58;
  const bloomDominant = sliderPos <= 42;

  return (
    <section
      id="blueprint-to-bloom"
      ref={sectionRef}
      className="collab-section gs-grain relative overflow-hidden py-16 sm:py-24 bg-[#F5F2E9] border-y border-[#82977A]/25"
    >
      {/* Subtle Dual-Tone Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-0 w-[420px] h-[420px] rounded-full bg-[#162C3B]/8 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[440px] h-[440px] rounded-full bg-[#829B45]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="gs-btb-fade inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#162C3B]/10 border border-[#162C3B]/15 text-[#162C3B] text-[11px] font-bold tracking-[0.2em] uppercase">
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

          <p className="gs-btb-fade text-sm sm:text-base text-[#152E20]/72 leading-relaxed">
            Drag the arch below to watch architectural engineering become a thriving living garden.
          </p>
        </div>

        {/* 3-Column Interactive Transformation Grid */}
        <div className="gs-btb-grid grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-center">
          {/* LEFT: PHASE 1 — LANDSCAPE ARCHITECTURE (NAVY) */}
          <div
            onMouseMove={handleSpotlightMove}
            className={`collab-reveal uiverse-card-dark lg:col-span-4 rounded-[1.85rem] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-500 ${
              blueprintDominant
                ? 'ring-2 ring-[#D5A04B]/70 shadow-[0_24px_60px_-14px_rgba(22,44,59,0.5)]'
                : 'shadow-[0_14px_38px_-14px_rgba(22,44,59,0.32)]'
            }`}
            style={{
              background: 'linear-gradient(160deg, #1A3547 0%, #10222E 100%)',
            }}
          >
            {/* Subtle Blueprint Grid */}
            <div className="absolute inset-0 opacity-[0.1] pointer-events-none">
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
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D5A04B]/55 bg-[#D5A04B]/12 text-[10px] font-bold tracking-[0.2em] uppercase text-[#D5A04B]">
                <Compass className="w-3.5 h-3.5" />
                <span>Phase 1 — We Design</span>
              </span>

              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#F5F2E9] leading-snug">
                  Landscape Architecture
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#F5F2E9]/72 leading-relaxed">
                  Site-calibrated planning built around natural light, drainage, and architectural flow.
                </p>
              </div>

              <ul className="space-y-2.5 pt-1">
                {PHASE_1_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#F5F2E9]/90 leading-snug"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D5A04B] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-7 pt-5 border-t border-[#F5F2E9]/12 flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-[#F5F2E9]/55">CAD • 3D • ZONING</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#D5A04B] hover:text-[#F5F2E9] transition-colors"
              >
                <span>Plan Your Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* CENTER: CLEAN INTERACTIVE ARCHED COMPARATOR */}
          <div className="collab-reveal gs-btb-arch lg:col-span-4 flex flex-col items-center gap-4">
            <div className="w-full max-w-[390px] p-2.5 rounded-t-[13.5rem] rounded-b-[2rem] border border-[#D5A04B]/65 bg-gradient-to-b from-[#FAF8F2] to-[#EBE6D8]/90 shadow-[0_24px_65px_-20px_rgba(21,46,32,0.32)]">
              <div
                className={`relative h-[420px] sm:h-[465px] rounded-t-[12.6rem] rounded-b-[1.45rem] overflow-hidden select-none bg-[#162C3B] transition-shadow duration-300 ${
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
                  <div className="absolute inset-0 bg-[#162C3B]/55 mix-blend-multiply" />

                  {/* Crisp CAD Technical Grid */}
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

            {/* Compact Preset Pill Switcher + Auto-Sweep Toggle */}
            <div className="w-full max-w-[390px] flex items-center justify-between gap-2">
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

          {/* RIGHT: PHASE 2 — EXECUTION & NURSERY SUPPLY (IVORY) */}
          <div
            className={`collab-reveal uiverse-card lg:col-span-4 bg-[#FAF8F2] text-[#152E20] rounded-[1.85rem] p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 ${
              bloomDominant
                ? 'ring-2 ring-[#829B45]/75 shadow-[0_24px_60px_-16px_rgba(35,75,53,0.26)]'
                : 'shadow-[0_12px_34px_-14px_rgba(21,46,32,0.12)]'
            }`}
          >
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#234B35] text-[#F5F2E9] text-[10px] font-bold tracking-[0.2em] uppercase">
                <Sprout className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>Phase 2 — We Grow</span>
              </span>

              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#152E20] leading-snug">
                  Execution &amp; Nursery
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#152E20]/72 leading-relaxed">
                  We supply, plant, and maintain—so every blueprint flourishes season after season.
                </p>
              </div>

              <ul className="space-y-2.5 pt-1">
                {PHASE_2_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#152E20]/88 leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#829B45] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-[#234B35]/12 flex items-center justify-between gap-3">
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
      </div>
    </section>
  );
}