'use client';

import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { BEFORE_AFTER_IMAGE } from '@/data/content';

export function BlueprintToBloomSection() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section
      id="blueprint-to-bloom"
      className="collab-section py-16 sm:py-24 bg-[#F5F2E9] border-y border-[#82977A]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#162C3B]/10 text-[#162C3B] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            End-to-End Expertise
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#162C3B]">
            From Blueprint <span className="italic font-medium text-[#6F873D]">to Bloom</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#1A2820]/75">
            Plan it with precision. Grow it with care. Every <strong className="text-[#1A3A27]">Gardenscape Agritech</strong> project moves seamlessly from architectural vision to living garden. Drag the arched slider below to experience the transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Phase 1 — Landscape Architecture & Planning (Deep Architectural Navy) */}
          <div className="collab-reveal lg:col-span-4 bg-[#162C3B] text-[#F5F2E9] rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="navy-bp-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#F5F2E9" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#navy-bp-grid)" />
              </svg>
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full border border-[#D5A04B]/50 text-[10px] font-bold tracking-[0.2em] uppercase text-[#D5A04B] mb-4">
                Phase 1 — We Design
              </span>
              <h3 className="font-serif text-3xl font-semibold">Landscape Architecture &amp; Planning</h3>
              <p className="mt-2 text-xs sm:text-sm text-[#F5F2E9]/75">
                Architectural planning that fits the site, the structure, and the people who inhabit it.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#F5F2E9]/90">
                {[
                  'Landscape Architecture',
                  'Garden Design & Themes',
                  'Residential & Commercial',
                  'Resort & Rooftop Gardens',
                  '3D Visualization',
                  'Project Consultation',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D5A04B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CENTER: Interactive Arched Before / After Slider */}
          <div className="collab-reveal lg:col-span-4 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm p-2 rounded-t-[12rem] rounded-b-3xl border border-[#D5A04B]/60 bg-[#FAF8F2] shadow-xl">
              <div className="relative h-[380px] sm:h-[420px] rounded-t-[11.4rem] rounded-b-2xl overflow-hidden select-none bg-[#162C3B]">
                {/* AFTER (Full Color Vibrant Sunlit Garden) */}
                <SafeImage
                  src={BEFORE_AFTER_IMAGE}
                  alt="Vibrant sunlit living garden"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* BEFORE (Monochrome Blueprint Architectural Feel) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <SafeImage
                    src={BEFORE_AFTER_IMAGE}
                    alt="Architectural monochrome blueprint view"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-75"
                  />
                  <div className="absolute inset-0 bg-[#162C3B]/45 mix-blend-multiply" />
                </div>

                {/* Vertical Divider Handle */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#D5A04B] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#FAF8F2] border-2 border-[#D5A04B] shadow-lg flex items-center justify-center text-[#1A3A27]">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                {/* Labels */}
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#162C3B]/85 text-[10px] font-bold uppercase tracking-wider text-[#F5F2E9]">
                  Blueprint
                </span>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#1A3A27]/85 text-[10px] font-bold uppercase tracking-wider text-[#D5A04B]">
                  Bloom
                </span>

                {/* Accessible Invisible Range Input Overlay for Smooth Touch & Mouse Drag */}
                <input
                  type="range"
                  min="5"
                  max="95"
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Drag to compare Blueprint and Bloom"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>
            </div>
            <p className="mt-3 text-xs font-semibold text-[#82977A] tracking-wider uppercase">
              ← Drag to Compare →
            </p>
          </div>

          {/* RIGHT: Gardenscape Agritech (Warm Ivory & Deep Forest Green) */}
          <div className="collab-reveal lg:col-span-4 bg-[#FAF8F2] border border-[#1A3A27]/15 text-[#1A2820] rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#1A3A27] text-[#F5F2E9] text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
                Phase 2 — We Grow
              </span>
              <h3 className="font-serif text-3xl font-semibold text-[#1A3A27]">
                Execution &amp; Nursery Supply
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#1A2820]/75">
                We supply, plant, and maintain—ensuring every architectural design flourishes.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#1A2820]/90">
                {[
                  'Landscape Execution',
                  'Garden Maintenance (AMC)',
                  'Indoor, Outdoor & Wholesale Plants',
                  'Designer Pots & Statement Planters',
                  'Precision Garden Tools',
                  'Soil, Cocopeat & Organic Manure',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6F873D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
