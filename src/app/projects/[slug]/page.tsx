import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  Check,
  Leaf,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '@/data/projects';
import { getCatalogItemBySlug } from '@/data/catalog';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found | GARDENSCAPE AGRITECH' };

  return {
    title: `${project.title} (${project.locality}) | GARDENSCAPE AGRITECH`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const relatedItems = project.relatedCatalogSlugs
    .map((s) => getCatalogItemBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const waUrl = getWhatsAppUrl(
    CONTACT.wa1,
    `Hello Gardenscape Agritech! I loved the "${project.title}" (${project.locality}) case study and would like to discuss a similar scope for my property.`
  );

  return (
    <main className="gs-grain bg-[#F5F2E9] min-h-screen pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>All Case Studies</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold uppercase tracking-[0.16em] text-[#234B35]">
            <MapPin className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span>{project.locality}</span>
          </span>
        </div>

        {/* Hero Title & Image */}
        <div className="space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#82977A]">
              {project.category} • {project.collaboration}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#152E20] leading-[1.04]">
              {project.title}
            </h1>
            <p className="text-base text-[#152E20]/75 leading-relaxed">{project.summary}</p>
          </div>

          <div className="relative aspect-[16/9] rounded-[2rem] overflow-hidden border border-[#234B35]/14 shadow-xl bg-[#EBE6D8]">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 3-Stat Architectural Metric Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-white/90 border border-[#234B35]/12 p-5"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                  {m.label}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#152E20] mt-1">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Challenge, Solution & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                  01 / Site Challenge
                </p>
                <p className="text-sm sm:text-base text-[#152E20]/80 mt-2 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div className="pt-5 border-t border-[#234B35]/10">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#829B45]">
                  02 / Gardenscape Execution
                </p>
                <p className="text-sm sm:text-base text-[#152E20]/80 mt-2 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-6 sm:p-8 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                Botanical Plant Palette Used
              </p>
              <div className="flex flex-wrap gap-2">
                {project.plantPalette.map((plant) => (
                  <span
                    key={plant}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5F2E9] border border-[#234B35]/14 text-xs font-semibold text-[#152E20]"
                  >
                    <Leaf className="w-3.5 h-3.5 text-[#829B45]" />
                    <span>{plant}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[1.75rem] bg-[#152E20] text-[#F5F2E9] p-6 sm:p-8 border border-[#D5A04B]/30 space-y-5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Scope Delivered</span>
              </div>

              <ul className="space-y-3 text-sm text-[#F5F2E9]/88">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#F5F2E9]/14 space-y-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp w-full py-3.5 px-5 rounded-xl text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Build Something Similar</span>
                </a>
                <Link
                  href="/estimator"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/18 text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Calculate Your Site Budget</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Storefront Items */}
        {relatedItems.length > 0 && (
          <section className="pt-6 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#152E20]">
              Services &amp; Supplies Featured in This Project
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/shop/${item.slug}`}
                  className="uiverse-card group p-4 flex items-center gap-4 bg-white/90"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#EBE6D8]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#82977A]">
                      {item.category}
                    </p>
                    <p className="text-sm font-bold text-[#152E20] truncate group-hover:text-[#234B35]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#234B35]/75">{item.priceLabel}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#D5A04B] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
