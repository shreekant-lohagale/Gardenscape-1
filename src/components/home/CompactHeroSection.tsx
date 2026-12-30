'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Compass,
  Hotel,
  MessageCircle,
  Package,
  Sparkles,
  Trees,
  Wrench,
} from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { CATALOG_ITEMS } from '@/data/catalog';
import { getWhatsAppUrl } from '@/lib/whatsapp';

const INTENT_CHIPS = [
  { label: 'Villas', href: '/projects', icon: Compass },
  { label: 'Cafes & Hotels', href: '/projects', icon: Hotel },
  { label: 'Societies', href: '/services/garden-maintenance-amc', icon: Trees },
  { label: 'Turnkey', href: '/services/turnkey-landscaping', icon: Building2 },
  { label: 'AMC Care', href: '/services/garden-maintenance-amc', icon: Wrench },
  { label: 'Wholesale', href: '/wholesale-nursery', icon: Package },
  { label: 'Plant Finder', href: '/plant-finder', icon: Sparkles },
] as const;

export function CompactHeroSection() {
  const heroImage =
    CATALOG_ITEMS.find((i) => i.slug === 'landscape-execution')?.image ||
    '/images/landscape-execution.png';

  const waUrl = getWhatsAppUrl(
    CONTACT.wa1,
    'Hello Gardenscape Agritech! I saw your website and would like to discuss landscaping or plant supply in Pune.'
  );

  return (
    <section className="bg-[#F5F2E9] px-2.5 sm:px-4 pt-1 pb-5 space-y-3.5">
      {/* Full-Bleed Architectural Mobile Hero (Aman / Rivian Thumb-Zone Style) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full min-h-[76svh] max-h-[680px] rounded-[2rem] overflow-hidden bg-[#152E20] shadow-[0_22px_55px_-20px_rgba(14,32,22,0.5)] flex flex-col justify-between"
      >
        {/* Background Image */}
        <img
          src={heroImage}
          alt="Gardenscape Agritech turnkey landscape in Pune"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        />

        {/* Subtle Top & Rich Bottom Editorial Scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C1C13]/55 via-[#0E2016]/15 to-[#0B1810]/94" />

        {/* Top Minimal Frosted Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 p-4">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#152E20]/70 backdrop-blur-md border border-[#F5F2E9]/16 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5F2E9]">
            <span className="uiverse-pulse-dot" />
            <span>Pune • Turnkey &amp; Nursery</span>
          </span>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F5F2E9]/14 backdrop-blur-md border border-[#F5F2E9]/20 text-[11px] font-semibold text-[#F5F2E9] active:scale-95 transition-transform"
          >
            <span>Work</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]" />
          </Link>
        </div>

        {/* Bottom Thumb-Zone Editorial Copy & CTAs */}
        <div className="relative z-10 p-5 pb-6 space-y-4">
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D5A04B]">
              MPLA Design × Gardenscape Execution
            </p>
            <h1 className="font-serif text-[2.55rem] sm:text-5xl font-semibold text-[#F5F2E9] leading-[0.98] tracking-tight">
              Living Spaces,{' '}
              <span className="italic font-medium text-[#E7BE74]">Built to Endure.</span>
            </h1>
            <p className="text-[13px] text-[#F5F2E9]/80 leading-snug max-w-sm">
              Turnkey gardens, monthly AMC &amp; wholesale nursery supply across Pune.
            </p>
          </div>

          {/* 2 Equal Thumb-Friendly Primary Actions */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <Link
              href="/estimator"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#D5A04B] text-[#152E20] text-xs font-bold shadow-lg active:scale-95 transition-transform"
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <span>Estimate Cost</span>
            </Link>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn-whatsapp py-3.5 px-4 rounded-2xl text-xs font-bold active:scale-95"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* 1-Tap Intent Quick-Jump Strip */}
      <div className="-mx-2.5 sm:-mx-4 px-2.5 sm:px-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 w-max py-0.5">
          {INTENT_CHIPS.map((chip) => {
            const Icon = chip.icon;
            return (
              <Link
                key={chip.label}
                href={chip.href}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] shadow-[0_2px_10px_rgba(21,46,32,0.05)] active:scale-95 transition-transform whitespace-nowrap"
              >
                <Icon className="w-3.5 h-3.5 text-[#829B45]" />
                <span>{chip.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}