'use client';

import Link from 'next/link';
import { ArrowUpRight, Calculator, Compass, Sparkles } from 'lucide-react';

const STUDIO_TOOLS = [
  {
    eyebrow: 'Interactive Planner',
    title: 'Landscape & AMC Cost Estimator',
    description:
      'Dial in your property type, Pune locality, and sq. ft. area to generate an instant turnkey or monthly AMC budget range.',
    href: '/estimator',
    cta: 'Open Estimator',
    icon: Calculator,
  },
  {
    eyebrow: 'Curated Portfolio',
    title: 'Pune Case Studies & MPLA Spaces',
    description:
      'Inspect real site challenges, plant palettes, and execution specs across villas, cafes, societies, and IT parks.',
    href: '/projects',
    cta: 'Explore Projects',
    icon: Compass,
  },
  {
    eyebrow: '3-Step Matcher',
    title: 'Plant & Planter Bundle Finder',
    description:
      'Pair your room or terrace sunlight with acclimatized species, architectural vessels, and organic soil media.',
    href: '/plant-finder',
    cta: 'Launch Matcher',
    icon: Sparkles,
  },
] as const;

export function InteractiveToolsBanner() {
  return (
    <section className="py-16 sm:py-22 bg-[#EBE6D8]/55 border-y border-[#234B35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#82977A]">
              Plan Before You Plant
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#152E20] leading-[1.08]">
              Interactive Tools Built for{' '}
              <span className="italic font-medium text-[#234B35]">Pune Spaces</span>
            </h2>
          </div>
          <p className="text-sm text-[#152E20]/72 max-w-md">
            Skip the guesswork—estimate site budgets, inspect case studies, or match your exact
            plant and planter bundle in under a minute.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDIO_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="uiverse-card group p-6 sm:p-7 flex flex-col justify-between gap-6 bg-white/92"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-[#152E20] text-[#D5A04B] flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                      {tool.eyebrow}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-[#152E20] leading-snug group-hover:text-[#234B35] transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-[#152E20]/72 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#234B35]/10 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#234B35] group-hover:text-[#152E20]">
                  <span>{tool.cta}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D5A04B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
