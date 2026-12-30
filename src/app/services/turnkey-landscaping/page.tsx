import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  Check,
  Compass,
  Droplets,
  Layers,
  Lightbulb,
  Mail,
  MessageCircle,
  Shovel,
  Sparkles,
} from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';

export const metadata: Metadata = {
  title: 'Turnkey Landscaping Execution in Pune | GARDENSCAPE AGRITECH',
  description:
    'End-to-end turnkey landscape design and execution in Pune with MPLA architectural synergy—soil engineering, softscape, drip irrigation, lighting & hardscape.',
  alternates: { canonical: '/services/turnkey-landscaping' },
};

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Site Audit & Concept',
    detail: 'Soil drainage check, sun-path mapping, and architectural zoning with MPLA.',
  },
  {
    step: '02',
    title: '2D/3D Masterplan & BOQ',
    detail: 'Species-by-species planting schedule, hardscape drawings, and transparent BOQ.',
  },
  {
    step: '03',
    title: 'Soil & Infrastructure',
    detail: 'Grading, organic topsoil conditioning, root barriers, drip lines & lighting conduits.',
  },
  {
    step: '04',
    title: 'Planting & Handover',
    detail: 'Acclimatized nursery installation, specimen placement, and site care manual.',
  },
];

const DELIVERABLES = [
  {
    icon: Shovel,
    title: 'Soil Engineering & Grading',
    desc: 'Screened garden soil, triple-washed cocopeat, and aged vermicompost blended for vigorous root establishment.',
  },
  {
    icon: Layers,
    title: 'Layered Softscape & Lawns',
    desc: 'Acclimatized specimen palms, privacy hedges, pollinator beds, and dense Mexican or Bermuda turf.',
  },
  {
    icon: Droplets,
    title: 'Automated Drip Irrigation',
    desc: 'Timer-controlled micro-drip and pop-up sprinkler networks calibrated to cut Pune summer water usage.',
  },
  {
    icon: Lightbulb,
    title: 'Garden Lighting & Hardscape',
    desc: 'Weatherproof canopy uplights, bollard pathways, basalt stepping stones, and custom FRP/stone vessels.',
  },
];

const FAQS = [
  {
    q: 'How does the MPLA (Mrugaja Pawar Landscape Architect) synergy work?',
    a: 'MPLA leads architectural concept planning, spatial zoning, and 3D visualization while Gardenscape Agritech handles agritech soil engineering, wholesale nursery sourcing, and on-site turnkey execution under one coordinated timeline.',
  },
  {
    q: 'How long does a typical Pune villa or terrace project take?',
    a: 'Terrace and courtyard transformations typically complete in 2–4 weeks, while full bungalow or hospitality grounds run 4–8 weeks depending on hardscape and irrigation scope.',
  },
  {
    q: 'Do you serve Pimpri-Chinchwad (PCMC), Baner, Wakad, and Hinjawadi?',
    a: 'Yes—our execution crews and nursery transport cover Baner, Balewadi, Wakad, Hinjawadi, Aundh, Pimple Saudagar, PCMC, Bavdhan, Kothrud, and Lonavala/Mulshi.',
  },
  {
    q: 'Can you maintain the garden after handover?',
    a: 'Yes. Every turnkey handover can transition seamlessly into a monthly or annual Garden Maintenance (AMC) plan with scheduled horticulturist visits.',
  },
];

export default function TurnkeyLandscapingPage() {
  const waMessage =
    'Hello Gardenscape Agritech! I am interested in Turnkey Landscaping Execution in Pune and would like to schedule a site consultation.';
  const waUrl = getWhatsAppUrl(CONTACT.wa1, waMessage);
  const gmailUrl = getGmailComposeUrl(
    CONTACT.email,
    'Turnkey Landscaping Inquiry — Gardenscape Agritech Pune',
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
            <span>Launch Budget Estimator</span>
          </Link>
        </div>

        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
              <Compass className="w-3.5 h-3.5 text-[#D5A04B]" />
              <span>Turnkey Landscape Execution • Pune</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
              From Architectural{' '}
              <span className="italic font-medium gs-text-shimmer pr-1">Blueprint to Bloom</span>
            </h1>

            <p className="text-sm sm:text-base text-[#152E20]/75 leading-relaxed max-w-2xl">
              Single-point landscape execution for Pune villas, cafes, housing societies, and
              corporate campuses—combining <strong>MPLA (Mrugaja Pawar Landscape Architect)</strong>{' '}
              design precision with our acclimatized nursery stock and agritech soil engineering.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-btn-whatsapp px-6 py-3.5 rounded-xl text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Pune Site Visit</span>
              </a>
              <Link
                href="/estimator"
                className="uiverse-btn-primary px-6 py-3.5 rounded-xl text-sm font-semibold"
              >
                <Calculator className="w-4 h-4 text-[#D5A04B]" />
                <span>Estimate Project Cost</span>
              </Link>
            </div>
          </div>

          {/* MPLA Synergy Card */}
          <div className="lg:col-span-5">
            <div className="uiverse-card-dark rounded-[2rem] p-6 sm:p-8 text-[#F5F2E9] space-y-5 shadow-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D5A04B]/16 border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Design + Agritech Synergy</span>
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug">
                MPLA × Gardenscape Agritech
              </h2>

              <p className="text-xs sm:text-sm text-[#F5F2E9]/76 leading-relaxed">
                <strong>Mrugaja Pawar Landscape Architect (MPLA)</strong> crafts the spatial
                architecture, hardscape geometry, and 3D views; our agritech team executes every
                bed, irrigation line, and specimen planting to last.
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#F5F2E9]/90 pt-1">
                {[
                  'Coordinated 2D CAD & 3D concept drawings',
                  'Direct wholesale nursery plant grading',
                  '100% organic soil & drainage engineering',
                  'Smooth handover into optional monthly AMC',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Concept-to-Handover Workflow */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#82977A]">
              Execution Pipeline
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20]">
              Concept-to-Handover Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((s) => (
              <div
                key={s.step}
                className="uiverse-card p-6 bg-white/92 space-y-3"
              >
                <span className="text-xs font-bold tracking-[0.2em] text-[#D5A04B]">
                  STAGE {s.step}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#152E20]">{s.title}</h3>
                <p className="text-xs sm:text-sm text-[#152E20]/74 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Deliverables Grid */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#82977A]">
              What Is Included
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20]">
              Core Execution Deliverables
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DELIVERABLES.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="uiverse-card p-6 sm:p-7 bg-white/92 flex items-start gap-4"
                >
                  <span className="w-11 h-11 rounded-2xl bg-[#152E20] text-[#D5A04B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl font-bold text-[#152E20]">{d.title}</h3>
                    <p className="text-sm text-[#152E20]/74 leading-relaxed">{d.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive FAQ Accordion */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#82977A]">
              Common Questions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20]">
              Turnkey Execution FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl bg-white/92 border border-[#234B35]/14 p-5 sm:p-6 open:border-[#234B35]/40 transition-colors"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-serif text-xl sm:text-2xl font-semibold text-[#152E20]">
                  <span>{faq.q}</span>
                  <span className="text-[#D5A04B] text-xl font-sans transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-[#152E20]/76 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-[2rem] bg-[#152E20] text-[#F5F2E9] p-7 sm:p-10 border border-[#D5A04B]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
              Ready to Start?
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Get a Custom Site Quote or Indicative Budget
            </h2>
            <p className="text-xs sm:text-sm text-[#F5F2E9]/74">
              Explore our Pune case studies, estimate your area online, or message our desk
              directly.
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
              <span>WhatsApp Desk</span>
            </a>
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/20 text-sm font-semibold text-[#F5F2E9] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email Brief</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
