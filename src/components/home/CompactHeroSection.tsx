'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Calculator, MessageCircle, Sparkles } from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { CATALOG_ITEMS } from '@/data/catalog';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function CompactHeroSection() {
  const heroImage =
    CATALOG_ITEMS.find((i) => i.slug === 'landscape-execution')?.image ||
    '/images/landscape-execution.png';

  const waUrl = getWhatsAppUrl(
    CONTACT.wa1,
    'Hello Gardenscape Agritech! I saw your website and would like to discuss landscaping or plant supply in Pune.'
  );

  return (
    <section className="gs-grain relative overflow-hidden bg-[#F5F2E9] pt-4 pb-10 sm:pt-8 sm:pb-16">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-20 -right-20 w-[340px] h-[340px] rounded-full bg-[#D5A04B]/14 blur-[110px]" />
        <div className="absolute bottom-0 -left-20 w-[320px] h-[320px] rounded-full bg-[#829B45]/12 blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left: Punchy Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-4 sm:space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#234B35]/8 border border-[#234B35]/14 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#234B35]">
              <span className="uiverse-pulse-dot" />
              <span>Pune Turnkey Landscapes &amp; Nursery</span>
            </div>

            <h1 className="font-serif text-[2.6rem] sm:text-6xl lg:text-[4.25rem] font-semibold text-[#152E20] leading-[0.98] tracking-tight">
              Living Spaces,{' '}
              <span className="italic font-medium gs-text-shimmer pr-1">Built to Endure.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#152E20]/74 max-w-lg leading-relaxed">
              Turnkey gardens, AMC care, and wholesale nursery supply for Pune villas, hotels,
              cafes, and housing societies.
            </p>

            {/* Two Focused Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/estimator"
                className="uiverse-btn-primary px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold shadow-sm"
              >
                <Calculator className="w-4 h-4 text-[#D5A04B]" />
                <span>Estimate Site Cost</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-btn-whatsapp px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>

            {/* Ultra-Compact Trust Strip */}
            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] sm:text-xs font-semibold text-[#234B35]/80">
              <span>• MPLA Design Synergy</span>
              <span>• 100% Acclimatized Stock</span>
              <span>• Pune &amp; PCMC</span>
            </div>
          </motion.div>

          {/* Right: Editorial Arch Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[5/4] rounded-t-[4.5rem] sm:rounded-t-[7.5rem] rounded-b-[1.75rem] overflow-hidden border border-[#234B35]/15 shadow-[0_24px_60px_-24px_rgba(21,46,32,0.35)] bg-[#EBE6D8]">
                <img
                  src={heroImage}
                  alt="Gardenscape Agritech turnkey landscape in Pune"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2016]/70 via-transparent to-transparent" />

                {/* Floating Bottom Glass Bar */}
                <div className="absolute inset-x-3 sm:inset-x-5 bottom-3 sm:bottom-5 gs-glass-dark rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-[#F5F2E9]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-[#D5A04B]/20 text-[#D5A04B] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D5A04B]">
                        Blueprint to Bloom
                      </p>
                      <p className="text-xs font-semibold truncate">
                        Design • Nursery • Execution • AMC
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/projects"
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-[#D5A04B] text-[#152E20] text-[11px] font-bold hover:bg-[#F5F2E9] transition-colors"
                  >
                    Projects
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}