import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  Calculator,
  Check,
  Compass,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'About Gardenscape Agritech | Pune Landscape & Nursery Studio',
  description:
    'Where Nature Meets Innovation — From Blueprint to Bloom. Learn about Gardenscape Agritech, our MPLA architectural collaboration, nursery acclimatization standards, and Pune service zones.',
  alternates: { canonical: '/about' },
};

const PUNE_SERVICE_ZONES = [
  'Baner',
  'Balewadi',
  'Hinjawadi',
  'Wakad',
  'Aundh',
  'Pimple Saudagar',
  'Pimpri-Chinchwad',
  'Bavdhan',
] as const;

export default function AboutPage() {
  const waUrl = getWhatsAppUrl(
    CONTACT.wa1,
    'Hello Gardenscape Agritech! I would like to connect with your Pune team regarding a landscape or nursery project.'
  );

  return (
    <main className="gs-grain bg-[#F5F2E9] min-h-screen pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span>View Case Studies</span>
          </Link>
        </div>

        {/* Brand Story Hero */}
        <section className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
            <Sparkles className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span>Our Story &amp; Standards</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
            Where Nature Meets Innovation —{' '}
            <span className="italic font-medium gs-text-shimmer pr-1">
              From Blueprint to Bloom
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#152E20]/76 leading-relaxed">
            Gardenscape Agritech bridges architectural landscape planning with hands-on agritech
            execution. From residential courtyards and rooftop cafes to large-scale housing
            societies and corporate campuses in Pune, we ensure every living space is engineered from
            the root zone up.
          </p>
        </section>

        {/* Two Pillars: MPLA Collaboration + Acclimatization Standards */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <div className="uiverse-card-dark rounded-[2rem] p-7 sm:p-9 text-[#F5F2E9] space-y-5 shadow-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D5A04B]/18 border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
              <Compass className="w-3.5 h-3.5" />
              <span>Architectural Synergy</span>
            </span>
            <h2 className="font-serif text-3xl font-semibold">
              MPLA Architectural Collaboration
            </h2>
            <p className="text-sm text-[#F5F2E9]/76 leading-relaxed">
              Working alongside <strong>MPLA (Mrugaja Pawar Landscape Architect)</strong>, we
              translate 2D/3D spatial concepts into resilient living landscapes without losing design
              intent between drawing board and site handover.
            </p>
            <ul className="space-y-2.5 text-sm text-[#F5F2E9]/88 pt-1">
              {[
                'Site-specific microclimate & sun-path planning',
                'Integrated hardscape, lighting & drip zoning',
                'Single-point accountability from design to AMC',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="uiverse-card rounded-[2rem] p-7 sm:p-9 bg-white/92 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#234B35]/8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#234B35]">
              <Leaf className="w-3.5 h-3.5 text-[#829B45]" />
              <span>Agritech Quality</span>
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#152E20]">
              Nursery Acclimatization Standards
            </h2>
            <p className="text-sm text-[#152E20]/76 leading-relaxed">
              Plants fail when moved straight from coastal shade houses into harsh Pune terraces.
              Our stock is hardened for local sun, wind, and water conditions and planted into
              screened, low-EC organic growing media.
            </p>
            <ul className="space-y-2.5 text-sm text-[#152E20]/86 pt-1">
              {[
                'Root-checked, pest-free nursery grading',
                'Triple-washed low-EC cocopeat & aged vermicompost',
                '100% chemical-free ongoing AMC nutrition',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pune Service Zones */}
        <section className="rounded-[2rem] bg-white/92 border border-[#234B35]/14 p-7 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#82977A]">
                <MapPin className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>Coverage Across West &amp; North Pune</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20]">
                Pune Service Zones
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#152E20]/70 max-w-md">
              Rapid site visits, nursery dispatch, and scheduled AMC crews across Pune &amp; PCMC.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PUNE_SERVICE_ZONES.map((zone) => (
              <div
                key={zone}
                className="flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-[#FAF8F2] border border-[#234B35]/12 text-sm font-semibold text-[#152E20]"
              >
                <MapPin className="w-4 h-4 text-[#D5A04B] shrink-0" />
                <span>{zone}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn-whatsapp px-6 py-3.5 rounded-xl text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat with Pune Desk</span>
            </a>
            <Link
              href="/estimator"
              className="uiverse-btn-primary px-6 py-3.5 rounded-xl text-sm font-semibold"
            >
              <Calculator className="w-4 h-4 text-[#D5A04B]" />
              <span>Open Cost Estimator</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
