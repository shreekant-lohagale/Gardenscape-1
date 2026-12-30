import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  CalendarClock,
  Check,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';

export const metadata: Metadata = {
  title: 'Garden Maintenance (AMC) in Pune | GARDENSCAPE AGRITECH',
  description:
    'Scheduled Annual Maintenance Contracts (AMC) for Pune housing societies, hotels, cafes, villas, and IT parks—100% organic inputs & trained horticulturists.',
  alternates: { canonical: '/services/garden-maintenance-amc' },
};

const AMC_TIERS = [
  {
    name: 'Residential Villa Care',
    audience: 'Private bungalows, terraces & courtyard homes',
    cadence: '4 Visits / Month (Weekly)',
    highlights: [
      'Lawn mowing, edging & weed control',
      'Organic vermicompost & neem preventive spray',
      'Seasonal pruning & pot soil top-ups',
    ],
  },
  {
    name: 'Hospitality & Cafe Upkeep',
    audience: 'Restaurants, boutique hotels & outdoor lounges',
    cadence: '8 Visits / Month (Twice Weekly)',
    featured: true,
    highlights: [
      'Zero-clutter morning upkeep before guest hours',
      'Seasonal flowering rotation & foliage polish',
      '100% odor-free organic nutrition & pest care',
    ],
  },
  {
    name: 'Housing Society & Commercial AMC',
    audience: 'Gated townships, podiums & corporate campuses',
    cadence: 'Dedicated Crew + Weekly Horticulturist Audit',
    highlights: [
      'Trained on-site gardening staff & supervision',
      'Bulk compost, cocopeat & seasonal bed swaps',
      'Priority storm/monsoon & summer stress audit',
    ],
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Scheduled Visits / Month',
    villa: '4 Visits (Weekly)',
    hospitality: '8 Visits (Twice Weekly)',
    society: 'Daily / Dedicated Crew',
  },
  {
    feature: 'Organic Inputs & Compost Top-Ups',
    villa: 'Monthly Top-Up',
    hospitality: 'Bi-Weekly + Leaf Shine',
    society: 'Bulk Quarterly + Monthly',
  },
  {
    feature: 'Seasonal Flowering Rotation',
    villa: 'Optional Add-On',
    hospitality: 'Included (Quarterly)',
    society: 'Included (Seasonal)',
  },
  {
    feature: 'Dedicated On-Site Staff',
    villa: 'Visiting Crew',
    hospitality: 'Visiting Specialist Team',
    society: 'Dedicated Mali + Supervisor',
  },
  {
    feature: 'Emergency Pest / Stress Audit',
    villa: '48-Hr Response',
    hospitality: '24-Hr Priority',
    society: 'Same-Day / Next-Day',
  },
];

export default function GardenMaintenanceAmcPage() {
  const waMessage =
    'Hello Gardenscape Agritech! I would like a custom Garden Maintenance (AMC) quote in Pune.';
  const waUrl = getWhatsAppUrl(CONTACT.wa1, waMessage);
  const gmailUrl = getGmailComposeUrl(
    CONTACT.email,
    'Garden Maintenance (AMC) Quote Request — Pune',
    waMessage
  );

  return (
    <main className="gs-grain bg-[#F5F2E9] min-h-screen pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Nav */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/estimator"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
          >
            <Calculator className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span>Estimate Monthly AMC</span>
          </Link>
        </div>

        {/* Hero */}
        <section className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
            <CalendarClock className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span>Scheduled Horticulture Care • Pune &amp; PCMC</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
            Garden Maintenance{' '}
            <span className="italic font-medium gs-text-shimmer pr-1">(AMC) Plans</span>
          </h1>

          <p className="text-sm sm:text-base text-[#152E20]/75 leading-relaxed">
            Protect your living landscape year-round with trained gardeners, 100% organic
            fertilization, seasonal flower rotations, and proactive pest prevention across Pune
            villas, cafes, housing societies, and IT parks.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn-whatsapp px-6 py-3.5 rounded-xl text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Request AMC Site Audit</span>
            </a>
            <Link
              href="/estimator"
              className="uiverse-btn-primary px-6 py-3.5 rounded-xl text-sm font-semibold"
            >
              <Calculator className="w-4 h-4 text-[#D5A04B]" />
              <span>Calculate Monthly Retainer</span>
            </Link>
          </div>
        </section>

        {/* 3 Tier Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AMC_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                tier.featured
                  ? 'uiverse-card-dark text-[#F5F2E9] shadow-2xl'
                  : 'uiverse-card bg-white/92 text-[#152E20]'
              }`}
            >
              <div className="space-y-4">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] ${
                    tier.featured
                      ? 'bg-[#D5A04B]/18 border border-[#D5A04B]/40 text-[#D5A04B]'
                      : 'bg-[#234B35]/8 text-[#234B35]'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{tier.cadence}</span>
                </span>

                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold">{tier.name}</h2>
                  <p
                    className={`text-xs sm:text-sm mt-1.5 ${
                      tier.featured ? 'text-[#F5F2E9]/72' : 'text-[#152E20]/70'
                    }`}
                  >
                    {tier.audience}
                  </p>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm pt-2">
                  {tier.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  CONTACT.wa1,
                  `Hello Gardenscape Agritech! I would like an AMC quote for "${tier.name}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  tier.featured
                    ? 'uiverse-btn-whatsapp w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold'
                    : 'uiverse-btn-primary w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold'
                }
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get {tier.name} Quote</span>
              </a>
            </div>
          ))}
        </section>

        {/* 3-Tier AMC Comparison Table */}
        <section className="space-y-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#82977A]">
              Side-by-Side Scope
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20]">
              AMC Plan Comparison
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[1.75rem] bg-white/95 border border-[#234B35]/14 shadow-sm">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-[#152E20] text-[#F5F2E9] text-xs uppercase tracking-[0.14em]">
                  <th className="p-4 sm:p-5 font-bold">Deliverable</th>
                  <th className="p-4 sm:p-5 font-bold">Residential Villa Care</th>
                  <th className="p-4 sm:p-5 font-bold text-[#D5A04B]">
                    Hospitality &amp; Cafe Upkeep
                  </th>
                  <th className="p-4 sm:p-5 font-bold">Housing Society &amp; Commercial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#234B35]/10 text-xs sm:text-sm text-[#152E20]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#FAF8F2] transition-colors">
                    <td className="p-4 sm:p-5 font-semibold text-[#152E20]">{row.feature}</td>
                    <td className="p-4 sm:p-5 text-[#152E20]/80">{row.villa}</td>
                    <td className="p-4 sm:p-5 font-semibold text-[#234B35]">{row.hospitality}</td>
                    <td className="p-4 sm:p-5 text-[#152E20]/80">{row.society}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-[2rem] bg-[#152E20] text-[#F5F2E9] p-7 sm:p-10 border border-[#D5A04B]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Organic &amp; Reliable Care</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Schedule a Free Pune Garden Health Audit
            </h2>
            <p className="text-xs sm:text-sm text-[#F5F2E9]/74">
              Share your property size and society/cafe location on WhatsApp or Email for a tailored
              AMC proposal.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn-whatsapp px-5 py-3.5 rounded-xl text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp AMC Desk</span>
            </a>
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/20 text-sm font-semibold text-[#F5F2E9] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email AMC Brief</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
