'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Sparkles,
  Leaf,
  Compass,
  Sprout,
  Layers,
  Copy,
  Check,
  ChevronDown,
  Phone,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { CONTACT } from '@/data/contact';
import { HERO_IMAGES } from '@/data/content';

interface FocusMode {
  id: string;
  label: string;
  eyebrow: string;
  summary: string;
  deliverables: string[];
  badgeTitle: string;
  badgeSub: string;
}

const FOCUS_MODES: FocusMode[] = [
  {
    id: 'turnkey',
    label: 'Turnkey Landscapes',
    eyebrow: 'Concept to Living Space',
    summary:
      'Complete architectural planning, hardscape detailing, irrigation setup, and curated planting for villas, resorts, and commercial spaces.',
    deliverables: ['Site Planning', 'Landscape Execution', 'AMC Maintenance'],
    badgeTitle: 'Signature Courtyard',
    badgeSub: 'Living Architecture, Built to Flourish',
  },
  {
    id: 'nursery',
    label: 'Wholesale & Retail Plants',
    eyebrow: 'Acclimatized Nursery Stock',
    summary:
      'Healthy indoor specimen palms, ornamental outdoor trees, hedges, and bulk project-grade foliage sourced directly for thriving longevity.',
    deliverables: ['Indoor & Outdoor Plants', 'Bulk Wholesale Supply', 'Site Delivery'],
    badgeTitle: 'Specimen Nursery',
    badgeSub: 'Hand-Selected Healthy Botanicals',
  },
  {
    id: 'media',
    label: 'Planters & Growing Media',
    eyebrow: 'Engineered Soil & Vessels',
    summary:
      'Architectural statement planters, artisan pots, precision garden tools, and balanced organic soil, washed cocopeat, and manure mixes.',
    deliverables: ['Statement Planters', 'Washed Cocopeat', 'Enriched Organic Soil'],
    badgeTitle: 'Botanical Craft',
    badgeSub: 'Planters, Tools & Organic Media',
  },
];

const HERO_TICKER = [
  'Landscape Execution',
  'Garden Maintenance',
  'Indoor & Outdoor Plants',
  'Wholesale Nursery Supply',
  'Architectural Pots & Planters',
  'Precision Garden Tools',
  'Enriched Soil & Cocopeat',
  'Organic Manure & Compost',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const archCardRef = useRef<HTMLDivElement | null>(null);

  const [activeFocusId, setActiveFocusId] = useState<string>(FOCUS_MODES[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  const activeFocus =
    FOCUS_MODES.find((mode) => mode.id === activeFocusId) ?? FOCUS_MODES[0];

  // Pointer-driven 3D spring tilt for the tall arched botanical frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);

  const handleArchMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = archCardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleArchLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Magnetic hover for primary CTA
  const handleMagneticMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCtaOffset({
      x: (e.clientX - rect.left - rect.width / 2) * 0.16,
      y: (e.clientY - rect.top - rect.height / 2) * 0.2,
    });
  };

  const resetMagnetic = () => setCtaOffset({ x: 0, y: 0 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore if clipboard permission is unavailable
    }
  };

  // GSAP Entrance Choreography, ScrollTrigger Parallax & Count-Up Metrics
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Masked editorial headline lines rise cleanly
      tl.from('.gs-hero-line', {
        yPercent: 112,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        clearProps: 'transform,opacity',
      })
        // 2. Supporting elements stagger in smoothly
        .from(
          '.hero-stagger',
          {
            y: 26,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        // 3. Tall arched window scales & reveals
        .from(
          '.hero-arch-reveal',
          {
            scale: 0.93,
            y: 36,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.8'
        )
        // 4. Floating glassmorphic badges pop in
        .from(
          '.hero-float-enter',
          {
            y: 24,
            scale: 0.92,
            opacity: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );

      // Continuous slow spin on the circular botanical seal
      gsap.to('.gs-rotating-seal', {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: 'none',
      });

      // Scroll-scrubbed parallax on the hero arch image
      gsap.to('.hero-parallax-img', {
        yPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Ambient topographic contour drift on scroll
      gsap.to('.gs-topo-bg', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Smooth count-up metrics
      gsap.utils.toArray<HTMLElement>('.gs-counter').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.6,
          delay: 0.45,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const waUrl = `https://wa.me/91${CONTACT.phone1Raw}?text=${encodeURIComponent(
    'Hello Gardenscape Agritech! I would like to discuss a landscaping or plant supply inquiry.'
  )}`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT.email
  )}&su=${encodeURIComponent('Landscape & Supply Inquiry — Gardenscape Agritech')}`;

  return (
    <section
      ref={sectionRef}
      className="hero-section gs-grain relative overflow-hidden pt-6 pb-10 sm:pt-10 sm:pb-16"
    >
      {/* Ambient Botanical Glow Orbs & Topographic Architectural Linework */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#829B45]/12 blur-[110px]" />
        <div className="absolute top-1/3 -right-28 w-[520px] h-[520px] rounded-full bg-[#D5A04B]/14 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-[#234B35]/8 blur-[100px]" />

        <svg
          className="gs-topo-bg absolute inset-0 w-full h-full opacity-[0.065] text-[#234B35]"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-80 180 C 260 60, 480 320, 860 190 C 1160 90, 1320 220, 1520 140"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-80 260 C 280 140, 500 400, 880 270 C 1180 170, 1340 300, 1520 220"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-80 620 C 310 510, 580 740, 960 600 C 1220 500, 1360 620, 1520 560"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-80 690 C 330 580, 600 810, 980 670 C 1240 570, 1380 690, 1520 630"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <line x1="120" y1="0" x2="120" y2="820" stroke="currentColor" strokeDasharray="4 8" />
          <line x1="1320" y1="0" x2="1320" y2="820" stroke="currentColor" strokeDasharray="4 8" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* ================================================================
              LEFT COLUMN — EDITORIAL TYPOGRAPHY, INTERACTIVE FOCUS & CTAs
          ================================================================ */}
          <div className="lg:col-span-7 space-y-6">
            {/* Animated Eyebrow Pill */}
            <div className="hero-stagger flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
                <span className="uiverse-pulse-dot" />
                <span>Landscape Architecture &amp; Agritech</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF8F2] border border-[#D5A04B]/35 text-[11px] font-semibold text-[#152E20]/80 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>Where Nature Meets Innovation</span>
              </span>
            </div>

            {/* Masked Split-Line Editorial Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold text-[#152E20] leading-[1.01] tracking-tight">
              <span className="gs-reveal-mask block">
                <span className="gs-hero-line block">
                  Designing{' '}
                  <span className="italic font-medium text-[#829B45]">Living</span>
                </span>
              </span>
              <span className="gs-reveal-mask block">
                <span className="gs-hero-line block">Architecture, From</span>
              </span>
              <span className="gs-reveal-mask block">
                <span className="gs-hero-line block">
                  Blueprint to{' '}
                  <span className="italic font-semibold gs-text-shimmer pr-1">
                    Bloom.
                  </span>
                </span>
              </span>
            </h1>

            {/* Interactive Capability Switcher (Motion layoutId + AnimatePresence) */}
            <div className="hero-stagger space-y-3.5 max-w-xl">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[#EBE6D8]/75 border border-[#234B35]/10"
                role="tablist"
                aria-label="Explore Gardenscape Agritech capabilities"
              >
                {FOCUS_MODES.map((mode) => {
                  const isActive = mode.id === activeFocus.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFocusId(mode.id)}
                      className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        isActive
                          ? 'text-[#F5F2E9]'
                          : 'text-[#152E20]/75 hover:text-[#152E20]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-focus-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#234B35] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[94px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFocus.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3"
                  >
                    <p className="text-base sm:text-lg text-[#152E20]/78 leading-relaxed">
                      {activeFocus.summary}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {activeFocus.deliverables.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-[#234B35]/12 text-[11px] font-semibold text-[#234B35]"
                        >
                          <Leaf className="w-3 h-3 text-[#829B45]" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Action Cluster: Magnetic Uiverse Primary + Architectural Outline + WhatsApp */}
            <div className="hero-stagger flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <motion.div
                animate={{ x: ctaOffset.x, y: ctaOffset.y }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="sm:w-auto"
              >
                <Link
                  href="/shop"
                  onMouseMove={handleMagneticMove}
                  onMouseLeave={resetMagnetic}
                  className="uiverse-btn-primary group w-full sm:w-auto px-7 py-4 rounded-xl text-sm sm:text-base font-semibold shadow-md"
                >
                  <span>Explore Store &amp; Services</span>
                  <span className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-[#D5A04B] transition-all duration-300 group-hover:translate-x-5 group-hover:text-[#152E20]" />
                    <ArrowRight className="w-4 h-4 text-[#152E20] absolute -translate-x-5 transition-all duration-300 group-hover:translate-x-0" />
                  </span>
                </Link>
              </motion.div>

              <a
                href="#contact"
                className="uiverse-btn-outline px-7 py-4 rounded-xl text-sm sm:text-base font-semibold"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-btn-whatsapp px-5 py-4 rounded-xl text-sm font-semibold"
                aria-label="Chat directly on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Upgraded Trust Metrics Bar (Uiverse Hover Cards + GSAP Counters) */}
            <div className="hero-stagger pt-6 mt-2 border-t border-[#82977A]/30 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="uiverse-card p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#234B35]/10 text-[#234B35] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#152E20] leading-none">
                    <span className="gs-counter" data-target="10" data-suffix="+">
                      10+
                    </span>
                  </p>
                  <p className="text-xs text-[#152E20]/70 mt-1 font-medium">
                    Core Solutions
                  </p>
                </div>
              </div>

              <div className="uiverse-card p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#829B45]/15 text-[#234B35] flex items-center justify-center shrink-0">
                  <Sprout className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#152E20] leading-none">
                    <span className="gs-counter" data-target="100" data-suffix="%">
                      100%
                    </span>
                  </p>
                  <p className="text-xs text-[#152E20]/70 mt-1 font-medium">
                    Turnkey Delivery
                  </p>
                </div>
              </div>

              <div className="uiverse-card p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#D5A04B]/18 text-[#234B35] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#152E20] leading-none pt-0.5">
                    4-Stage
                  </p>
                  <p className="text-xs text-[#152E20]/70 mt-1.5 font-medium">
                    Consult to Maintain
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================================================================
              RIGHT COLUMN — 3D TILT ARCHED BOTANICAL WINDOW & FLOATING STUDIO CARDS
          ================================================================ */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div
              ref={archCardRef}
              onMouseMove={handleArchMove}
              onMouseLeave={handleArchLeave}
              style={{ perspective: 1200 }}
              className="hero-arch-frame hero-arch-reveal relative w-full max-w-[440px]"
            >
              {/* Rotating Circular Botanical Studio Stamp (Top-Right Overlap) */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="hero-float-enter hidden sm:flex items-center justify-center w-24 h-24 rounded-full bg-[#152E20] text-[#F5F2E9] border border-[#D5A04B]/50 shadow-2xl absolute -top-5 -right-5 z-30 group"
                aria-label="Book a landscape consultation"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="gs-rotating-seal w-[88px] h-[88px] text-[#F5F2E9]/90"
                >
                  <defs>
                    <path
                      id="gsHeroSealPath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current text-[8.3px] font-bold uppercase tracking-[0.23em]">
                    <textPath href="#gsHeroSealPath">
                      • BLUEPRINT TO BLOOM • GARDENSCAΡE
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 text-[#D5A04B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.a>

              {/* 3D Spring-Tilting Tall Arched Window */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative"
              >
                {/* Outer Architectural Double Arch Frame */}
                <div className="p-2.5 sm:p-3 rounded-t-[15rem] rounded-b-[2rem] border border-[#D5A04B]/65 bg-gradient-to-b from-[#FAF8F2] to-[#EBE6D8]/85 shadow-[0_28px_70px_-20px_rgba(21,46,32,0.34)]">
                  <div className="relative h-[450px] sm:h-[520px] rounded-t-[14rem] rounded-b-[1.45rem] overflow-hidden bg-[#152E20]">
                    <SafeImage
                      src={HERO_IMAGES.mainArch}
                      alt="Sunlit luxury architectural garden courtyard by Gardenscape Agritech"
                      className="hero-parallax-img w-full h-[116%] -mt-[8%] object-cover"
                    />

                    {/* Deep editorial vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E2016]/85 via-[#152E20]/15 to-transparent" />

                    {/* Top-Center Arch Pill */}
                    <div className="absolute top-6 inset-x-0 flex justify-center">
                      <span className="px-3.5 py-1 rounded-full bg-[#152E20]/65 backdrop-blur-md border border-[#F5F2E9]/20 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5F2E9]">
                        {activeFocus.eyebrow}
                      </span>
                    </div>

                    {/* Dynamic Bottom Arch Caption Synced with Focus Tabs */}
                    <div className="absolute bottom-6 left-5 right-5 text-[#F5F2E9]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeFocus.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.28 }}
                        >
                          <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#D5A04B]">
                            {activeFocus.badgeTitle}
                          </p>
                          <p className="font-serif text-2xl sm:text-[1.7rem] font-semibold leading-snug mt-0.5">
                            {activeFocus.badgeSub}
                          </p>
                        </motion.div>
                      </AnimatePresence>

                      {/* Mini 4-Stage Process Strip Inside Arch */}
                      <div className="mt-3 pt-3 border-t border-[#F5F2E9]/15 flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F5F2E9]/80">
                        <span>Consult</span>
                        <span className="text-[#D5A04B]">→</span>
                        <span>Design</span>
                        <span className="text-[#D5A04B]">→</span>
                        <span>Execute</span>
                        <span className="text-[#D5A04B]">→</span>
                        <span>Maintain</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Glassmorphic Card 1 — Turnkey Studio Thumbnail */}
              <div className="hero-float hero-float-enter animate-gs-float hidden sm:flex items-center gap-3 absolute -left-10 top-24 z-20 gs-glass rounded-2xl p-3 shadow-[0_18px_40px_rgba(21,46,32,0.16)] border border-[#234B35]/15">
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 ring-1 ring-[#234B35]/15">
                  <SafeImage
                    src={HERO_IMAGES.floatingDetail}
                    alt="Architectural terrace greenery"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pr-2">
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#829B45]">
                    Turnkey Studio
                  </p>
                  <p className="text-xs font-bold text-[#152E20]">Blueprint to Bloom</p>
                  <p className="text-[10px] text-[#152E20]/65 mt-0.5">
                    Residential • Commercial
                  </p>
                </div>
              </div>

              {/* Floating Dark Card 2 — Interactive Direct Desk (Working Gmail + Copy + Call) */}
              <div className="hero-float hero-float-enter animate-gs-float-delayed uiverse-card-dark absolute -bottom-6 right-1 sm:-right-6 z-20 text-[#F5F2E9] rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#D5A04B]/20 text-[#D5A04B] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-left min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#D5A04B] font-bold">
                    Direct Studio Desk
                  </p>
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xs font-semibold hover:text-[#D5A04B] transition-colors truncate max-w-[190px]"
                    title="Compose Email in Gmail"
                  >
                    {CONTACT.email}
                  </a>
                </div>
                <div className="flex items-center gap-1 pl-1 border-l border-[#F5F2E9]/15">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] transition-colors"
                    aria-label="Copy Email Address"
                    title="Copy Email"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-[#829B45]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={`tel:+91${CONTACT.phone1Raw}`}
                    className="p-1.5 rounded-lg bg-[#F5F2E9]/10 hover:bg-[#829B45] hover:text-[#152E20] transition-colors"
                    aria-label={`Call ${CONTACT.phone1Display}`}
                    title={`Call ${CONTACT.phone1Display}`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            BOTTOM KINETIC CAPABILITY RIBBON + SCROLL CUE
        ================================================================ */}
        <div className="hero-stagger mt-16 sm:mt-20 pt-5 border-t border-[#234B35]/12 flex flex-col gap-5">
          <div className="relative overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-gs-marquee items-center gap-8">
              {[...HERO_TICKER, ...HERO_TICKER].map((label, idx) => (
                <div
                  key={`${label}-${idx}`}
                  className="inline-flex items-center gap-8 text-xs sm:text-sm font-medium tracking-wide text-[#152E20]/75 whitespace-nowrap"
                >
                  <span>{label}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D5A04B]" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <motion.a
              href="#showcase"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#234B35]/65 hover:text-[#234B35] transition-colors"
            >
              <span>Scroll to Explore</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#D5A04B]" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}