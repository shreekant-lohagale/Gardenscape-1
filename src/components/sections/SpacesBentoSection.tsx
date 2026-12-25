'use client';

import { ArrowRight } from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { BENTO_SPACES } from '@/data/content';
import { useCart } from '@/context/CartContext';

export function SpacesBentoSection() {
  const { jumpToContactWithSelection } = useCart();

  return (
    <section id="showcase" className="py-16 sm:py-24 bg-[#FAF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#6F873D] mb-2">
              Portfolio &amp; Environments
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A3A27] leading-tight">
              Spaces We <span className="italic font-medium text-[#C86E2D]">Transform</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1A2820]/70 max-w-md">
            From serene private villas to commercial green atriums and destination resorts, every landscape is engineered to mature gracefully.
          </p>
        </div>

        <div className="bento-grid grid grid-cols-1 lg:grid-cols-12 gap-6">
          {BENTO_SPACES.map((space) => (
            <article
              key={space.id}
              className={`bento-card group relative ${space.span} ${space.height} rounded-3xl overflow-hidden bg-[#1A3A27] shadow-md hover:shadow-2xl transition-shadow duration-500`}
            >
              <SafeImage
                src={space.image}
                alt={space.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A3A27]/90 via-[#1A3A27]/35 to-transparent" />

              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex flex-wrap gap-2">
                  {space.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#FAF8F2]/20 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-[#F5F2E9]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F2E9]">
                    {space.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F2E9]/80 max-w-lg leading-relaxed">
                    {space.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToContactWithSelection('Landscape Execution', space.clientType)}
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#D5A04B] hover:text-white transition-colors"
                  >
                    <span>Plan Similar Space</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
