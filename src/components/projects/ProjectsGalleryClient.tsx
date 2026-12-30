'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  CalendarClock,
  Compass,
  MapPin,
  MessageCircle,
  Ruler,
} from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory } from '@/data/projects';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function ProjectsGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const customBriefUrl = getWhatsAppUrl(
    CONTACT.wa1,
    'Hello Gardenscape Agritech! I viewed your Pune project portfolio and would like to discuss a landscaping project.'
  );

  return (
    <main className="gs-grain relative overflow-hidden bg-[#F5F2E9] min-h-screen pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-20 -right-24 w-[460px] h-[460px] rounded-full bg-[#D5A04B]/12 blur-[130px]" />
        <div className="absolute bottom-12 -left-24 w-[420px] h-[420px] rounded-full bg-[#829B45]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-7">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
              <Compass className="w-3.5 h-3.5 text-[#D5A04B]" />
              <span>Pune Landscape Portfolio &amp; Case Studies</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#152E20] leading-[1.03] tracking-tight">
              Living Spaces{' '}
              <span className="italic font-medium gs-text-shimmer pr-1">Crafted to Endure</span>
            </h1>

            <p className="text-sm sm:text-base text-[#152E20]/74 leading-relaxed">
              Explore turnkey villa gardens, hospitality terraces, housing society revivals, and
              corporate landscapes engineered for Pune’s climate with MPLA design precision.
            </p>
          </div>

          <Link
            href="/estimator"
            className="uiverse-btn-primary px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold self-start lg:self-end whitespace-nowrap"
          >
            <Calculator className="w-4 h-4 text-[#D5A04B]" />
            <span>Estimate Your Site</span>
          </Link>
        </div>

        {/* Single-Row Sliding Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  active ? 'text-[#F5F2E9]' : 'text-[#152E20]/75 hover:text-[#152E20]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#152E20] shadow-sm"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Editorial Case Study Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="uiverse-card group overflow-hidden flex flex-col bg-white/90"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBE6D8] block"
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E2016]/75 via-[#0E2016]/15 to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#152E20]/88 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.16em] text-[#D5A04B] border border-[#D5A04B]/30">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-[#F5F2E9]">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#F5F2E9]/90">
                      <MapPin className="w-3.5 h-3.5 text-[#D5A04B]" />
                      <span>{project.locality}</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D5A04B]">
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#82977A]">
                      {project.collaboration}
                    </p>
                    <Link href={`/projects/${project.slug}`}>
                      <h2 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#152E20] leading-tight group-hover:text-[#234B35] transition-colors">
                        {project.title}
                      </h2>
                    </Link>
                    <p className="text-sm text-[#152E20]/74 leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-[#234B35]/10 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#234B35]">
                    <span className="inline-flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5 text-[#D5A04B]" />
                      <span>{project.areaSqFt}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarClock className="w-3.5 h-3.5 text-[#829B45]" />
                      <span>{project.timeline}</span>
                    </span>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-[#152E20] hover:text-[#D5A04B] transition-colors ml-auto"
                    >
                      <span>View Blueprint</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Site Visit CTA */}
        <div className="mt-14 rounded-[2rem] bg-[#152E20] text-[#F5F2E9] p-7 sm:p-10 border border-[#D5A04B]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
              Have a Site in Pune or PCMC?
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
              Book a Site Walkthrough &amp; Concept Proposal
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F2E9]/74">
              Share your site photos or architectural layout on WhatsApp and get a tailored
              execution scope from Gardenscape Agritech.
            </p>
          </div>
          <a
            href={customBriefUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="uiverse-btn-whatsapp px-6 py-3.5 rounded-xl text-sm font-semibold whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Discuss Your Site</span>
          </a>
        </div>
      </div>
    </main>
  );
}
