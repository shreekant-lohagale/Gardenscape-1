import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Building2, Check, Leaf } from 'lucide-react';
import { WholesaleInquiryClient } from '@/components/wholesale/WholesaleInquiryClient';

export const metadata: Metadata = {
  title: 'Wholesale Plant Nursery & B2B Bulk Supply Pune | GARDENSCAPE AGRITECH',
  description:
    'Direct-from-nursery B2B wholesale plants, specimen palms, privacy hedges, and bulk soil/cocopeat/compost for builders, architects, and resorts in Pune & PCMC.',
  alternates: { canonical: '/wholesale-nursery' },
};

export default function WholesaleNurseryPage() {
  return (
    <main className="gs-grain bg-[#F5F2E9] min-h-screen pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
          >
            <Leaf className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span>View Full Catalog</span>
          </Link>
        </div>

        <section className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
            <Building2 className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span>B2B Trade &amp; Bulk Supply • Pune &amp; PCMC</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
            Wholesale Plant Nursery &amp;{' '}
            <span className="italic font-medium gs-text-shimmer pr-1">Bulk Growing Media</span>
          </h1>

          <p className="text-sm sm:text-base text-[#152E20]/75 leading-relaxed">
            Built for builders, landscape architects, interior designers, and hospitality projects.
            Source uniformly graded, acclimatized plants alongside tractor/ton-lot soil, washed
            cocopeat, and organic vermicompost directly from our nursery.
          </p>

          <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-[#234B35]">
            {[
              'Trade Wholesale Rates',
              'Acclimatized Pune-Climate Stock',
              'Dedicated Site Delivery',
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-[#234B35]/14"
              >
                <Check className="w-3.5 h-3.5 text-[#829B45]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </section>

        <WholesaleInquiryClient />
      </div>
    </main>
  );
}
