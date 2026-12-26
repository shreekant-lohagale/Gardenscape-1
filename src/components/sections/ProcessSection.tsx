'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  Compass,
  PenTool,
  Sprout,
  ShieldCheck,
  Sparkles,
  Clock,
  MessageCircle,
  Layers,
  CalendarCheck,
  ChevronRight,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { PROCESS_STEPS } from '@/data/content';
import { CONTACT } from '@/data/contact';

const STAGE_ICONS = [Compass, PenTool, Sprout, ShieldCheck];

const ASSURANCE_STRIP = [
  {
    icon: Layers,
    title: 'Single Point of Contact',
    detail: 'Designers, nursery specialists, and site crews operating under one unified schedule.',
  },
  {
    icon: CalendarCheck,
    title: 'Milestone Sign-Offs',
    detail: 'Clear stage approvals before procurement, civil execution, and final planting begin.',
  },
  {
    icon: ShieldCheck,
    title: 'Post-Handover Support',
    detail: 'Guided acclimatization checklists and optional seasonal AMC care plans.',
  },
];

const AUTO_TOUR_MS = 5500;

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressGlowRef = useRef<HTMLDivElement | null>(null);
  const autoBarRef = useRef<HTMLDivElement | null>(null);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isAutoTour, setIsAutoTour] = useState<boolean>(false);
  const [isPausedByHover, setIsPausedByHover] = useState<boolean>(false);

  const totalSteps = PROCESS_STEPS.length;
  const currentStep = PROCESS_STEPS[activeStep] ?? PROCESS_STEPS[0];
  const CurrentStageIcon = STAGE_ICONS[activeStep % STAGE_ICONS.length];

  const goToStep = (nextIndex: number, stopAuto = false) => {
    const normalized = ((nextIndex % totalSteps) + totalSteps) % totalSteps;
    setDirection(normalized >= activeStep ? 1 : -1);
    setActiveStep(normalized);
    if (stopAuto) setIsAutoTour(false);
  };

  // GSAP animated horizontal timeline fill + glowing milestone head
  useEffect(() => {
    if (!progressBarRef.current || totalSteps === 0) return;
    const pct = ((activeStep + 1) / totalSteps) * 100;

    gsap.to(progressBarRef.current, {
      width: `${pct}%`,
      duration: 0.65,
      ease: 'power3.out',
    });

    if (progressGlowRef.current) {
      gsap.to(progressGlowRef.current, {
        left: `${pct}%`,
        duration: 0.65,
        ease: 'power3.out',
      });
    }
  }, [activeStep, totalSteps]);

  // Optional Auto-Tour timer with GSAP progress indicator bar
  useEffect(() => {
    if (!isAutoTour || isPausedByHover || totalSteps <= 1) {
      if (autoBarRef.current) gsap.killTweensOf(autoBarRef.current);
      return;
    }

    let tween: gsap.core.Tween | null = null;
    if (autoBarRef.current) {
      gsap.set(autoBarRef.current, { scaleX: 0, transformOrigin: 'left center' });
      tween = gsap.to(autoBarRef.current, {
        scaleX: 1,
        duration: AUTO_TOUR_MS / 1000,
        ease: 'none',
        onComplete: () => {
          setDirection(1);
          setActiveStep((prev) => (prev + 1) % totalSteps);
        },
      });
    }

    return () => {
      tween?.kill();
    };
  }, [isAutoTour, isPausedByHover, activeStep, totalSteps]);

  // GSAP ScrollTrigger Entrance Choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.gs-proc-line', {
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

      gsap.from('.gs-proc-fade', {
        y: 22,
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

      gsap.from('.gs-proc-step-wrap', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-proc-steps-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.gs-proc-stage-panel', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-proc-stage-panel',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.gs-assurance-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-assurance-grid',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.to('.gs-proc-bg-lines', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Cursor spotlight updater for dark cards
  const handleCardSpotlight = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  if (!currentStep) return null;

  const stageWhatsAppUrl = `https://wa.me/91${CONTACT.phone1Raw}?text=${encodeURIComponent(
    `Hello Gardenscape Agritech! I would like to learn more about Stage ${currentStep.num} (${currentStep.title} — ${currentStep.headline}) for my upcoming project.`
  )}`;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="gs-grain relative overflow-hidden py-20 sm:py-28 bg-[#FAF8F2]"
    >
      {/* Ambient Architectural Background Glows & Contour Geometry */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-20 -left-24 w-[420px] h-[420px] rounded-full bg-[#829B45]/10 blur-[110px]" />
        <div className="absolute bottom-10 -right-24 w-[460px] h-[460px] rounded-full bg-[#D5A04B]/12 blur-[120px]" />

        <svg
          className="gs-proc-bg-lines absolute inset-0 w-full h-full opacity-[0.05] text-[#234B35]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 280 C 340 160, 620 420, 1020 240 C 1240 140, 1380 220, 1520 180"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 680 C 320 560, 680 800, 1060 640 C 1280 550, 1390 640, 1520 600"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <line x1="360" y1="0" x2="360" y2="900" stroke="currentColor" strokeDasharray="4 10" />
          <line x1="1080" y1="0" x2="1080" y2="900" stroke="currentColor" strokeDasharray="4 10" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================
            SECTION HEADER + INTERACTIVE CONTROLS BAR
        ================================================================ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="gs-proc-fade inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
              <span className="uiverse-pulse-dot" />
              <span>How We Deliver</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-[#152E20] leading-[1.06] tracking-tight">
              <span className="gs-reveal-mask block">
                <span className="gs-proc-line block">
                  Consult <span className="text-[#D5A04B] font-normal">→</span> Design{' '}
                  <span className="text-[#D5A04B] font-normal">→</span>
                </span>
              </span>
              <span className="gs-reveal-mask block">
                <span className="gs-proc-line block">
                  Execute <span className="text-[#D5A04B] font-normal">→</span>{' '}
                  <span className="italic font-medium gs-text-shimmer pr-1">Maintain</span>
                </span>
              </span>
            </h2>
          </div>

          {/* Right Controls: Stage Counter + Auto-Tour + Stepper */}
          <div className="gs-proc-fade flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-2 rounded-xl bg-white border border-[#234B35]/12 text-xs font-semibold text-[#152E20]">
              Stage{' '}
              <span className="font-bold text-[#234B35]">0{activeStep + 1}</span>
              <span className="text-[#82977A]"> / 0{totalSteps}</span>
            </span>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setIsAutoTour((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                isAutoTour
                  ? 'bg-[#D5A04B] text-[#152E20] border-[#D5A04B] shadow-sm'
                  : 'bg-white text-[#152E20] border-[#234B35]/15 hover:border-[#234B35]'
              }`}
              aria-label={isAutoTour ? 'Pause automatic stage tour' : 'Play automatic stage tour'}
            >
              {isAutoTour ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Tour</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Auto Tour</span>
                </>
              )}
            </motion.button>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#234B35]/15">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => goToStep(activeStep - 1, true)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#152E20] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
                aria-label="Previous Stage"
              >
                <ArrowLeft className="w-4 h-4" />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => goToStep(activeStep + 1, true)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#152E20] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
                aria-label="Next Stage"
              >
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* ================================================================
            ANIMATED ARCHITECTURAL TIMELINE TRACK (GSAP WIDTH + GLOW NODE)
        ================================================================ */}
        <div className="gs-proc-fade relative mb-7 px-1">
          <div className="relative h-2 w-full bg-[#234B35]/10 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full bg-gradient-to-r from-[#152E20] via-[#829B45] to-[#D5A04B] rounded-full"
              style={{ width: `${(1 / Math.max(totalSteps, 1)) * 100}%` }}
            />
          </div>

          {/* Glowing Milestone Indicator Dot */}
          <div
            ref={progressGlowRef}
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#FAF8F2] border-2 border-[#D5A04B] shadow-[0_0_16px_rgba(213,160,75,0.85)]"
            style={{ left: `${(1 / Math.max(totalSteps, 1)) * 100}%` }}
          />
        </div>

        {/* ================================================================
            4 INTERACTIVE STAGE CARDS (MOTION LAYOUTID + UIVERSE SPOTLIGHT)
        ================================================================ */}
        <div
          className="gs-proc-steps-grid grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8"
          role="tablist"
          aria-label="Gardenscape Agritech 4-Stage Process"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            const isCompleted = idx < activeStep;
            const StepIcon = STAGE_ICONS[idx % STAGE_ICONS.length];

            return (
              <div key={step.num} className="gs-proc-step-wrap relative">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToStep(idx, true)}
                  onMouseMove={handleCardSpotlight}
                  className={`group relative w-full h-full text-left p-4 sm:p-5 rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isActive
                      ? 'border-[#D5A04B]/60 text-[#F5F2E9] shadow-[0_18px_40px_-14px_rgba(21,46,32,0.45)]'
                      : 'bg-white/90 text-[#152E20] border-[#234B35]/14 hover:border-[#234B35]/40 hover:-translate-y-0.5 hover:shadow-md'
                  }`}
                >
                  {/* Sliding Active Background Layer */}
                  {isActive && (
                    <motion.div
                      layoutId="process-active-card-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-gradient-to-br from-[#1B3B29] via-[#152E20] to-[#0E2016]"
                    />
                  )}

                  {/* Subtle Radial Spotlight on Active Card */}
                  {isActive && (
                    <div
                      className="pointer-events-none absolute inset-0 opacity-75"
                      style={{
                        background:
                          'radial-gradient(280px circle at var(--mouse-x, 50%) var(--mouse-y, 0%), rgba(213, 160, 75, 0.22), transparent 65%)',
                      }}
                    />
                  )}

                  <div className="relative z-10 flex flex-col justify-between h-full space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                            isActive
                              ? 'bg-[#D5A04B]/20 text-[#D5A04B]'
                              : isCompleted
                                ? 'bg-[#829B45]/15 text-[#234B35]'
                                : 'bg-[#F5F2E9] text-[#234B35]/75 group-hover:bg-[#234B35] group-hover:text-[#F5F2E9]'
                          }`}
                        >
                          <StepIcon className="w-4 h-4" />
                        </span>
                        <span
                          className={`font-mono text-xs font-bold tracking-[0.18em] ${
                            isActive ? 'text-[#D5A04B]' : 'text-[#829B45]'
                          }`}
                        >
                          {step.num}
                        </span>
                      </div>

                      <span
                        className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${
                          isActive
                            ? 'bg-[#F5F2E9]/12 text-[#F5F2E9]/90'
                            : 'bg-[#F5F2E9] text-[#82977A]'
                        }`}
                      >
                        <Clock className="w-2.5 h-2.5" />
                        <span>{step.timeline}</span>
                      </span>
                    </div>

                    <div>
                      <span className="font-serif text-2xl sm:text-[1.65rem] font-semibold block leading-tight">
                        {step.title}
                      </span>
                      <span
                        className={`text-[11px] mt-1 block truncate ${
                          isActive ? 'text-[#F5F2E9]/70' : 'text-[#152E20]/55'
                        }`}
                      >
                        {step.partner}
                      </span>
                    </div>
                  </div>

                  {/* Live Auto-Tour Countdown Fill along Active Card Bottom */}
                  {isActive && isAutoTour && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-[#F5F2E9]/15 overflow-hidden">
                      <div
                        ref={autoBarRef}
                        className="h-full w-full bg-gradient-to-r from-[#829B45] to-[#D5A04B]"
                      />
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* ================================================================
            SYNCHRONIZED ARCHED PHOTO + DELIVERABLE SHEET PANEL
        ================================================================ */}
        <div
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          className="gs-proc-stage-panel uiverse-card relative rounded-[2rem] bg-white/90 border border-[#234B35]/14 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-24px_rgba(21,46,32,0.18)] overflow-hidden"
        >
          {/* Decorative Giant Editorial Stage Watermark */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-serif font-bold text-[10rem] sm:text-[13rem] leading-none text-[#234B35]/[0.04] absolute -top-6 right-6"
          >
            {currentStep.num}
          </span>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT: Tall Double-Arched Botanical Photo Window */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px]">
                {/* Outer Warm Gold Hairline Arch Frame */}
                <div className="p-2.5 rounded-t-[12rem] rounded-b-[1.85rem] border border-[#D5A04B]/60 bg-gradient-to-b from-[#FAF8F2] to-[#EBE6D8]/85 shadow-xl">
                  <div className="relative h-[320px] sm:h-[370px] rounded-t-[11.2rem] rounded-b-[1.35rem] overflow-hidden bg-[#152E20]">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={currentStep.num}
                        custom={direction}
                        initial={{ opacity: 0, scale: 1.08, x: direction * 28 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.96, x: direction * -28 }}
                        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <SafeImage
                          src={currentStep.image}
                          alt={currentStep.headline}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0E2016]/85 via-[#152E20]/15 to-transparent" />
                      </motion.div>
                    </AnimatePresence>

                    {/* Top Center Stage Pill Inside Arch */}
                    <div className="absolute top-5 inset-x-0 flex justify-center z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#152E20]/75 backdrop-blur-md border border-[#F5F2E9]/20 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F2E9]">
                        <CurrentStageIcon className="w-3 h-3 text-[#D5A04B]" />
                        <span>Stage {currentStep.num}</span>
                      </span>
                    </div>

                    {/* Bottom Overlay Caption */}
                    <div className="absolute bottom-5 left-5 right-5 z-10 text-[#F5F2E9]">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                        {currentStep.timeline}
                      </p>
                      <p className="font-serif text-xl sm:text-2xl font-semibold leading-snug mt-0.5">
                        {currentStep.title} Phase
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Glassmorphic Deliverable Counter Pill */}
                <motion.div
                  key={`badge-${currentStep.num}`}
                  initial={{ opacity: 0, y: 12, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="gs-glass absolute -bottom-4 -right-2 sm:-right-5 px-4 py-2.5 rounded-2xl shadow-lg border border-[#234B35]/15 flex items-center gap-2.5"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#234B35] text-[#D5A04B] flex items-center justify-center font-mono text-xs font-bold">
                    {currentStep.deliverables.length}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#82977A]">
                      Included
                    </p>
                    <p className="text-xs font-bold text-[#152E20]">Key Deliverables</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* RIGHT: Editorial Stage Breakdown & Staggered Deliverables */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentStep.num}
                  custom={direction}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  {/* Metadata Badges */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#234B35] text-[#F5F2E9] text-xs font-bold">
                      <span>Stage {currentStep.num}</span>
                      <span className="text-[#D5A04B]">•</span>
                      <span>{currentStep.partner}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D5A04B]/18 border border-[#D5A04B]/35 text-[#152E20] text-xs font-bold">
                      <Clock className="w-3.5 h-3.5 text-[#D5A04B]" />
                      <span>{currentStep.timeline}</span>
                    </span>
                  </div>

                  {/* Headline & Narrative */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20] leading-tight">
                      {currentStep.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-[#152E20]/75 leading-relaxed">
                      {currentStep.description}
                    </p>
                  </div>

                  {/* Staggered Deliverables Grid */}
                  <div className="pt-2">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#82977A] mb-3">
                      Stage Deliverables
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentStep.deliverables.map((item, i) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.06 * i,
                            duration: 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF8F2] border border-[#234B35]/10 hover:border-[#829B45]/45 hover:bg-white transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm font-medium text-[#152E20] leading-snug">
                            {item}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Footer: Stage Inquiry + Next Stage Shortcut */}
                  <div className="pt-4 mt-2 border-t border-[#234B35]/12 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href="#contact"
                        className="uiverse-btn-primary px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                      >
                        <Sparkles className="w-4 h-4 text-[#D5A04B]" />
                        <span>Start With Stage {currentStep.num}</span>
                      </a>

                      <a
                        href={stageWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uiverse-btn-whatsapp px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Ask on WhatsApp</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => goToStep(activeStep + 1, true)}
                      className="group inline-flex items-center justify-center sm:justify-end gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#234B35] hover:text-[#829B45] transition-colors py-2"
                    >
                      <span>
                        Next:{' '}
                        {PROCESS_STEPS[(activeStep + 1) % totalSteps]?.title ?? 'Consult'}
                      </span>
                      <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ================================================================
            BOTTOM EXECUTION ASSURANCE STRIP (DARK FOREST SPOTLIGHT PANEL)
        ================================================================ */}
        <div
          onMouseMove={handleCardSpotlight}
          className="gs-assurance-grid uiverse-card-dark mt-8 sm:mt-10 rounded-[1.75rem] p-6 sm:p-8 text-[#F5F2E9] shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {ASSURANCE_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="gs-assurance-item flex items-start gap-3.5 p-4 rounded-2xl bg-[#F5F2E9]/[0.05] border border-[#F5F2E9]/10 hover:border-[#D5A04B]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D5A04B]/18 text-[#D5A04B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#F5F2E9]">{item.title}</h4>
                    <p className="text-xs text-[#F5F2E9]/72 mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}