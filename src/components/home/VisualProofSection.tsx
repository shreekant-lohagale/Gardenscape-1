'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, MapPin, MoveHorizontal } from 'lucide-react';
import { PROJECTS } from '@/data/projects';

export function VisualProofSection() {
  const reelRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [split, setSplit] = useState(52);
  const [hasDragged, setHasDragged] = useState(false);

  const featured = PROJECTS[0];

  const handleReelScroll = () => {
    const el = reelRef.current;
    if (!el || PROJECTS.length <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const nextIndex = Math.round(ratio * (PROJECTS.length - 1));
    setActiveSlide(Math.max(0, Math.min(PROJECTS.length - 1, nextIndex)));
  };

  const scrollToSlide = (index: number) => {
    const el = reelRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 16,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-10 bg-[#F5F2E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* PART A: Peek-Edge Gallery Swipe Reel + Live Progress Dots */}
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#82977A]">
                Selected Work
              </p>
              <h2 className="font-serif text-[2rem] font-semibold text-[#152E20] leading-none mt-1">
                Built Across <span className="italic font-medium text-[#234B35]">Pune</span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#234B35] active:scale-95 transition-transform whitespace-nowrap"
            >
              <span>All Work</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]" />
            </Link>
          </div>

          {/* Peek-Edge Horizontal Track (80vw lets next card peek from the right) */}
          <div
            ref={reelRef}
            onScroll={handleReelScroll}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-1 scroll-pl-4"
          >
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group relative shrink-0 w-[80vw] sm:w-[54vw] snap-start aspect-[4/5] rounded-[1.75rem] overflow-hidden bg-[#152E20] shadow-[0_14px_34px_-16px_rgba(14,32,22,0.45)] active:scale-[0.985] transition-transform"
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1911]/90 via-[#0E2016]/15 to-transparent" />

                {/* Clean 2-Element Editorial Caption (Aesop-Style Minimalism) */}
                <div className="absolute inset-x-4 bottom-4 text-[#F5F2E9] space-y-1">
                  <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E7BE74]">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">
                      {project.locality} • {project.areaSqFt}
                    </span>
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="font-serif text-[1.45rem] font-semibold leading-tight">
                      {project.title}
                    </h3>
                    <span className="w-8 h-8 rounded-full bg-[#F5F2E9]/14 backdrop-blur-md border border-[#F5F2E9]/20 flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4 text-[#D5A04B]" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Interactive Swipe Progress Dots + Counter */}
          <div className="flex items-center justify-between px-0.5 pt-0.5">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Project slides">
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${project.title}`}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? 'w-7 bg-[#152E20]' : 'w-1.5 bg-[#234B35]/25'
                    }`}
                  />
                );
              })}
            </div>

            <span className="text-[11px] font-bold tracking-[0.16em] text-[#82977A] tabular-nums">
              0{activeSlide + 1} / 0{PROJECTS.length}
            </span>
          </div>
        </div>

        {/* PART B: Touch-Friendly Blueprint -> Bloom Drag Reveal */}
        {featured && (
          <div className="rounded-[1.75rem] bg-white/92 border border-[#234B35]/12 p-4 shadow-[0_14px_38px_-22px_rgba(21,46,32,0.22)] space-y-4">
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                <Compass className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>MPLA × Gardenscape</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#234B35]">
                {hasDragged ? 'Blueprint → Bloom' : 'Slide to Reveal'}
              </span>
            </div>

            {/* Interactive Slider Canvas */}
            <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden select-none bg-[#152E20] touch-none">
              <img
                src={featured.coverImage}
                alt="Executed Gardenscape garden"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                <img
                  src={featured.coverImage}
                  alt="Architectural landscape blueprint layer"
                  className="w-full h-full object-cover grayscale contrast-125 brightness-75 sepia-[0.25]"
                />
                <div
                  className="absolute inset-0 bg-[#152E20]/55"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(245,242,233,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(245,242,233,0.16) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
              </div>

              <span className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#152E20]/85 text-[9px] font-bold uppercase tracking-[0.16em] text-[#F5F2E9] border border-[#F5F2E9]/20">
                Blueprint
              </span>
              <span className="pointer-events-none absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-[#D5A04B] text-[9px] font-bold uppercase tracking-[0.16em] text-[#152E20]">
                Executed
              </span>

              {/* Vertical Divider & Pulsing First-View Thumb Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#D5A04B]"
                style={{ left: `${split}%` }}
              >
                <motion.div
                  animate={hasDragged ? { scale: 1 } : { scale: [1, 1.1, 1] }}
                  transition={
                    hasDragged
                      ? { duration: 0.2 }
                      : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#152E20] border-2 border-[#D5A04B] text-[#D5A04B] flex items-center justify-center shadow-xl"
                >
                  <MoveHorizontal className="w-4 h-4" />
                </motion.div>
              </div>

              <input
                type="range"
                min={8}
                max={92}
                value={split}
                onChange={(e) => {
                  setSplit(Number(e.target.value));
                  if (!hasDragged) setHasDragged(true);
                }}
                aria-label="Drag to compare architectural blueprint and finished landscape"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 touch-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-1">
              <p className="font-serif text-xl font-semibold text-[#152E20] leading-tight">
                From Paper to <span className="italic text-[#234B35]">Real Foliage.</span>
              </p>
              <Link
                href="/projects"
                className="shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#152E20] text-[#F5F2E9] text-[11px] font-bold active:scale-95 transition-transform"
              >
                <span>Explore</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}