'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Compass, MapPin, MoveHorizontal } from 'lucide-react';
import { PROJECTS } from '@/data/projects';

export function VisualProofSection() {
  const [split, setSplit] = useState(52);
  const featured = PROJECTS[0];

  return (
    <section id="showcase" className="py-12 sm:py-18 bg-[#F5F2E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* PART A: Horizontal Mobile Swipe Reel (4-col Grid on Desktop) */}
        <div className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#82977A]">
                Spaces We Craft
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20] leading-tight mt-1">
                Built Across <span className="italic font-medium text-[#234B35]">Pune</span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#234B35] hover:text-[#152E20] whitespace-nowrap"
            >
              <span>All Projects</span>
              <ArrowUpRight className="w-4 h-4 text-[#D5A04B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group relative shrink-0 w-[76vw] sm:w-[46vw] md:w-auto snap-start aspect-[4/5] rounded-[1.5rem] overflow-hidden border border-[#234B35]/12 bg-[#152E20] shadow-sm"
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2016]/88 via-[#0E2016]/20 to-transparent" />

                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#152E20]/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.14em] text-[#D5A04B] border border-[#D5A04B]/25">
                  {project.category}
                </span>

                <div className="absolute inset-x-4 bottom-4 text-[#F5F2E9] space-y-1">
                  <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F5F2E9]/78">
                    <MapPin className="w-3 h-3 text-[#D5A04B]" />
                    <span>
                      {project.locality} • {project.areaSqFt}
                    </span>
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold leading-snug">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#D5A04B] shrink-0 mb-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* PART B: Interactive Drag-to-Reveal Blueprint -> Bloom Slider */}
        {featured && (
          <div
            id="blueprint-to-bloom"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-[2rem] bg-white/85 border border-[#234B35]/12 p-4 sm:p-6 lg:p-8 shadow-[0_18px_45px_-28px_rgba(21,46,32,0.22)]"
          >
            {/* Interactive Slider Canvas */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden select-none bg-[#152E20]">
                {/* Right Layer: Full Executed Bloom */}
                <img
                  src={featured.coverImage}
                  alt="Executed Gardenscape garden"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Left Clipped Layer: Architectural Blueprint Concept */}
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
                      backgroundSize: '28px 28px',
                    }}
                  />
                </div>

                {/* Labels */}
                <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#152E20]/85 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5F2E9] border border-[#F5F2E9]/20">
                  01 / MPLA Blueprint
                </span>
                <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#D5A04B] text-[10px] font-bold uppercase tracking-[0.16em] text-[#152E20]">
                  02 / Living Execution
                </span>

                {/* Vertical Divider & Thumb Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#D5A04B] shadow-lg"
                  style={{ left: `${split}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#152E20] border-2 border-[#D5A04B] text-[#D5A04B] flex items-center justify-center shadow-xl">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                {/* Invisible Full-Area Range Input (Touch + Mouse Friendly) */}
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={split}
                  onChange={(e) => setSplit(Number(e.target.value))}
                  aria-label="Drag to compare architectural blueprint and finished landscape"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>
            </div>

            {/* Minimal Right Copy */}
            <div className="lg:col-span-5 space-y-4 px-1 sm:px-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                <Compass className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>MPLA × Gardenscape</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20] leading-[1.06]">
                Slide From Paper to <span className="italic text-[#234B35]">Real Foliage.</span>
              </h3>

              <p className="text-sm text-[#152E20]/72 leading-relaxed">
                Architectural drawings by Mrugaja Pawar Landscape Architect—executed on-site with
                our nursery stock, soil engineering, and ongoing AMC.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href="/projects"
                  className="uiverse-btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <span>View Case Studies</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D5A04B]" />
                </Link>
                <span className="text-[11px] font-semibold text-[#82977A]">
                  ← Drag slider to preview
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}