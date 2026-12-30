'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Instagram,
  Copy,
  Check,
  Sparkles,
  Leaf,
  Compass,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { GardenscapeLogo } from '@/components/brand/GardenscapeLogo';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';

const EXPLORE_LINKS = [
  { label: 'Projects & Case Studies', href: '/projects', featured: true },
  { label: 'Cost Estimator', href: '/estimator', featured: true },
  { label: 'Plant & Planter Finder', href: '/plant-finder' },
  { label: 'Shop & Services', href: '/shop' },
  { label: 'About & Pune Zones', href: '/about' },
];

const SOLUTION_LINKS = [
  { label: 'Turnkey Landscape Execution', href: '/services/turnkey-landscaping' },
  { label: 'Garden Maintenance (AMC)', href: '/services/garden-maintenance-amc' },
  { label: 'Wholesale Nursery Supply', href: '/wholesale-nursery' },
  { label: 'Landscape Architecture (MPLA)', href: '/projects' },
  { label: 'Indoor, Outdoor & Planters', href: '/shop' },
  { label: 'Soil, Cocopeat & Organic Manure', href: '/shop' },
];

const FOOTER_TRUST_PILLS = [
  { icon: Compass, text: 'End-to-End Turnkey Studio' },
  { icon: Leaf, text: 'Acclimatized Nursery Stock' },
  { icon: ShieldCheck, text: 'Custom Project Quotes' },
];

type MobileAccordionKey = 'explore' | 'solutions' | 'connect' | null;

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const footerRef = useRef<HTMLElement | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<MobileAccordionKey>(null);

  // Main GSAP ScrollTrigger Choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 1024px)',
      () => {
        gsap.from('.gs-footer-col', {
          y: 28,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.gs-footer-grid',
            start: 'top 86%',
            once: true,
          },
        });
      },
      footerRef
    );

    const ctx = gsap.context(() => {
      gsap.from('.gs-footer-wordmark', {
        y: 44,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-footer-wordmark',
          start: 'top 95%',
          once: true,
        },
      });

      gsap.to('.gs-footer-seal', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.gs-footer-bg-contours', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, footerRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Pre-footer CTA headline animation (matches visibility: Desktop always, Mobile on inner pages)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      isHome ? '(min-width: 1024px)' : '(min-width: 0px)',
      () => {
        gsap.fromTo(
          '.gs-footer-cta-line',
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.gs-footer-cta',
              start: 'top 86%',
              once: true,
            },
          }
        );
        ScrollTrigger.refresh();
      },
      footerRef
    );

    return () => mm.revert();
  }, [isHome]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore silently if clipboard is unavailable
    }
  };

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleAccordion = (key: Exclude<MobileAccordionKey, null>) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const primaryWaUrl = getWhatsAppUrl(
    CONTACT.wa1,
    'Hello Gardenscape Agritech! I would like to connect regarding a landscaping project or nursery order.'
  );
  const secondaryWaUrl = getWhatsAppUrl(
    CONTACT.wa2,
    'Hello Gardenscape Agritech! I would like to connect regarding a landscaping project or nursery order.'
  );
  const gmailComposeUrl = getGmailComposeUrl(
    CONTACT.email,
    'Project & Supply Inquiry — Gardenscape Agritech',
    'Hello Gardenscape Agritech,\n\nI would like to discuss a landscape project or nursery supply requirement.\n'
  );

  return (
    <footer
      ref={footerRef}
      className="gs-grain relative overflow-hidden bg-gradient-to-b from-[#152E20] via-[#13291D] to-[#0D1D14] text-[#F5F2E9] border-t border-[#D5A04B]/30"
    >
      {/* Top Metallic Ochre Accent Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D5A04B]/80 to-transparent"
      />

      {/* Ambient Botanical Glow Orbs & Topographic Architectural Contours */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#829B45]/10 blur-[130px]" />
        <div className="absolute bottom-16 -right-24 w-[500px] h-[500px] rounded-full bg-[#D5A04B]/10 blur-[140px]" />

        <svg
          className="gs-footer-bg-contours absolute inset-0 w-full h-full opacity-[0.06] text-[#F5F2E9]"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-80 190 C 310 70, 590 330, 980 180 C 1220 90, 1380 190, 1520 140"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-80 540 C 340 420, 680 680, 1080 510 C 1280 430, 1400 520, 1520 480"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line x1="160" y1="0" x2="160" y2="820" stroke="currentColor" strokeDasharray="4 10" />
          <line x1="1280" y1="0" x2="1280" y2="820" stroke="currentColor" strokeDasharray="4 10" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-18 pb-28 lg:pb-10">
        {/* ================================================================
            PRE-FOOTER ARCHITECTURAL CTA BANNER (Hidden on Mobile Home Only)
        ================================================================ */}
        <div
          onMouseMove={handleSpotlightMove}
          className={`gs-footer-cta uiverse-card-dark relative rounded-[2rem] p-7 sm:p-10 lg:p-12 mb-12 lg:mb-16 border border-[#D5A04B]/30 shadow-[0_28px_70px_-20px_rgba(6,15,10,0.65)] overflow-hidden ${
            isHome ? 'hidden lg:block' : ''
          }`}
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="footer-cta-grid"
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="#F5F2E9"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#footer-cta-grid)" />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F5F2E9]/8 border border-[#D5A04B]/40 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                <span className="uiverse-pulse-dot" />
                <span>Start Your Living Architecture</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#F5F2E9] leading-[1.06] tracking-tight">
                <span className="gs-reveal-mask block">
                  <span className="gs-footer-cta-line block">
                    Ready to Move Your Space From
                  </span>
                </span>
                <span className="gs-reveal-mask block">
                  <span className="gs-footer-cta-line block">
                    Blueprint to{' '}
                    <span className="italic font-medium text-[#D5A04B]">Bloom?</span>
                  </span>
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#F5F2E9]/74 max-w-2xl leading-relaxed">
                Whether you are planning a private courtyard, a resort landscape, or a wholesale
                nursery order, our team handles design, sourcing, execution, and long-term care.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={primaryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp group px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <Link
                  href="/estimator"
                  className="uiverse-btn-primary px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#D5A04B]/45"
                >
                  <Sparkles className="w-4 h-4 text-[#D5A04B]" />
                  <span>Cost Estimator</span>
                </Link>

                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl bg-[#F5F2E9]/8 hover:bg-[#F5F2E9]/16 border border-[#F5F2E9]/18 text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors"
                >
                  <span>Browse Catalog</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D5A04B]" />
                </Link>
              </div>
            </div>

            {/* Right Rotating Botanical Studio Seal */}
            <div className="lg:col-span-4 hidden sm:flex lg:justify-end items-center">
              <motion.a
                href="/#contact"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex items-center justify-center w-32 h-32 rounded-full bg-[#0E2016]/90 border border-[#D5A04B]/45 shadow-2xl"
                aria-label="Start a project with Gardenscape Agritech"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="gs-footer-seal w-28 h-28 text-[#F5F2E9]/90"
                >
                  <defs>
                    <path
                      id="gsFooterSealPath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current text-[7.8px] font-bold uppercase tracking-[0.23em]">
                    <textPath href="#gsFooterSealPath">
                      • GARDENSCAPE AGRITECH • EST. TURNKEY
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 flex flex-col items-center justify-center">
                  <ArrowUpRight className="w-6 h-6 text-[#D5A04B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.a>
            </div>
          </div>
        </div>

        {/* ================================================================
            MOBILE APPLE-STYLE ACCORDION FOOTER (< 1024px)
        ================================================================ */}
        <div className="lg:hidden space-y-6">
          {/* Compact Brand Row */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <Link href="/" className="inline-block focus:outline-none">
                <GardenscapeLogo variant="horizontal" theme="dark" />
              </Link>

              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F5F2E9]/[0.07] border border-[#D5A04B]/35 text-[11px] font-semibold text-[#F5F2E9] active:scale-95 transition-transform"
              >
                <Instagram className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>Instagram</span>
              </a>
            </div>

            <p className="text-xs text-[#F5F2E9]/72 leading-relaxed">
              Turnkey landscape design &amp; execution, wholesale &amp; retail nursery, planters,
              and organic growing media across Pune.
            </p>
          </div>

          {/* 3 Collapsible Accordions */}
          <div className="divide-y divide-[#F5F2E9]/12 border-y border-[#F5F2E9]/12">
            {/* Accordion 1: Explore */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('explore')}
                aria-expanded={openAccordion === 'explore'}
                className="w-full py-3.5 flex items-center justify-between text-left"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                  Explore
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F5F2E9]/70 transition-transform duration-300 ${
                    openAccordion === 'explore' ? 'rotate-180 text-[#D5A04B]' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openAccordion === 'explore' && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden pb-4 space-y-2.5 text-sm text-[#F5F2E9]/85"
                  >
                    {EXPLORE_LINKS.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="flex items-center justify-between py-0.5 hover:text-[#D5A04B]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]/80" />
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Accordion 2: What We Offer */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('solutions')}
                aria-expanded={openAccordion === 'solutions'}
                className="w-full py-3.5 flex items-center justify-between text-left"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                  What We Offer
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F5F2E9]/70 transition-transform duration-300 ${
                    openAccordion === 'solutions' ? 'rotate-180 text-[#D5A04B]' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openAccordion === 'solutions' && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden pb-4 space-y-2.5 text-sm text-[#F5F2E9]/82"
                  >
                    {SOLUTION_LINKS.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="flex items-center gap-2 py-0.5 hover:text-[#D5A04B]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#829B45]" />
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Accordion 3: Connect Directly */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('connect')}
                aria-expanded={openAccordion === 'connect'}
                className="w-full py-3.5 flex items-center justify-between text-left"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                  Connect Directly
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F5F2E9]/70 transition-transform duration-300 ${
                    openAccordion === 'connect' ? 'rotate-180 text-[#D5A04B]' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openAccordion === 'connect' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden pb-4 space-y-2.5 text-xs"
                  >
                    <div className="p-3 rounded-xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 flex items-center justify-between gap-2">
                      <a href={`tel:+91${CONTACT.phone1Raw}`} className="font-semibold text-[#F5F2E9]">
                        Primary: {CONTACT.phone1Display}
                      </a>
                      <a
                        href={primaryWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-[#25D366]/20 text-[#6EE79A] font-bold"
                      >
                        WhatsApp
                      </a>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 flex items-center justify-between gap-2">
                      <a href={`tel:+91${CONTACT.phone2Raw}`} className="font-semibold text-[#F5F2E9]">
                        Secondary: {CONTACT.phone2Display}
                      </a>
                      <a
                        href={secondaryWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-[#25D366]/20 text-[#6EE79A] font-bold"
                      >
                        WhatsApp
                      </a>
                    </div>

                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 font-semibold text-[#F5F2E9]"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
                      <span className="truncate">{CONTACT.email}</span>
                    </a>

                    <div className="flex items-center gap-2 px-1 pt-1 text-[#F5F2E9]/70">
                      <MapPin className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
                      <span>{CONTACT.location}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ================================================================
            MAIN 4-COLUMN ARCHITECTURAL FOOTER GRID (DESKTOP 1024px+ UNCHANGED)
        ================================================================ */}
        <div className="gs-footer-grid hidden lg:grid lg:grid-cols-12 gap-8">
          {/* Column 1: Brand & Ethos */}
          <div className="gs-footer-col lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block focus:outline-none transition-transform duration-300 hover:scale-[1.02]"
            >
              <GardenscapeLogo variant="horizontal" theme="dark" />
            </Link>

            <p className="text-sm text-[#F5F2E9]/75 max-w-sm leading-relaxed">
              Where Nature Meets Innovation. Turnkey landscape design &amp; execution, curated
              retail &amp; wholesale plants, architectural planters, and organic growing
              media—all under one roof.
            </p>

            {/* Trust Micro-Pills */}
            <div className="flex flex-wrap gap-2">
              {FOOTER_TRUST_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <span
                    key={pill.text}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 text-[11px] font-semibold text-[#F5F2E9]/85"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#D5A04B]" />
                    <span>{pill.text}</span>
                  </span>
                );
              })}
            </div>

            {/* Signature Instagram Showcase Pill */}
            <div className="pt-1">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#F5F2E9]/[0.07] hover:bg-[#F5F2E9]/[0.13] border border-[#D5A04B]/35 text-xs font-semibold text-[#F5F2E9] transition-all"
              >
                <span className="w-7 h-7 rounded-lg bg-[#D5A04B]/20 text-[#D5A04B] flex items-center justify-center">
                  <Instagram className="w-4 h-4" />
                </span>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#D5A04B] font-bold">
                    Follow Our Work
                  </p>
                  <p className="text-xs font-semibold text-white group-hover:text-[#D5A04B] transition-colors">
                    {CONTACT.instagramHandle}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#D5A04B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </div>
          </div>

          {/* Column 2: Explore Navigation */}
          <div className="gs-footer-col lg:col-span-2 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D5A04B]">
              Explore
            </p>
            <ul className="space-y-3 text-sm text-[#F5F2E9]/82">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 hover:text-[#D5A04B] transition-colors"
                  >
                    <span
                      className={
                        item.featured
                          ? 'font-semibold text-[#F5F2E9] group-hover:text-[#D5A04B]'
                          : ''
                      }
                    >
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B] opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Solutions */}
          <div className="gs-footer-col lg:col-span-3 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D5A04B]">
              What We Offer
            </p>
            <ul className="space-y-3 text-sm text-[#F5F2E9]/78">
              {SOLUTION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 hover:text-[#F5F2E9] transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#829B45] transition-transform duration-300 group-hover:scale-125 group-hover:bg-[#D5A04B]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & WhatsApp Desks */}
          <div className="gs-footer-col lg:col-span-3 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D5A04B]">
              Connect Directly
            </p>

            <div className="space-y-2.5 text-xs sm:text-sm">
              {/* Email Card */}
              <div className="p-3 rounded-2xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 hover:border-[#D5A04B]/45 transition-colors flex items-center justify-between gap-2">
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 min-w-0 flex-1 group"
                >
                  <span className="w-8 h-8 rounded-xl bg-[#D5A04B]/18 text-[#D5A04B] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                      Email Studio
                    </p>
                    <p className="text-xs font-semibold text-[#F5F2E9] truncate group-hover:text-[#D5A04B] transition-colors">
                      {CONTACT.email}
                    </p>
                  </div>
                </a>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleCopy(CONTACT.email, 'email')}
                  className="p-2 rounded-lg bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] transition-colors shrink-0"
                  aria-label="Copy Email Address"
                  title="Copy Email"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedKey === 'email' ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              {/* Primary Phone Desk */}
              <div className="p-3 rounded-2xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 hover:border-[#829B45]/50 transition-colors flex items-center justify-between gap-2">
                <a
                  href={`tel:+91${CONTACT.phone1Raw}`}
                  className="flex items-center gap-2.5 min-w-0 flex-1 group"
                >
                  <span className="w-8 h-8 rounded-xl bg-[#829B45]/22 text-[#B6D984] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#B6D984]">
                      Primary Desk
                    </p>
                    <p className="text-xs font-semibold text-[#F5F2E9] group-hover:text-[#D5A04B] transition-colors">
                      {CONTACT.phone1Display}
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-1 shrink-0">
                  <motion.a
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.92 }}
                    href={primaryWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366] text-[#6EE79A] hover:text-[#0E2016] transition-colors"
                    aria-label="WhatsApp Primary Desk"
                    title="WhatsApp Primary Desk"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </motion.a>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleCopy(CONTACT.phone1Raw, 'p1')}
                    className="p-2 rounded-lg bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] transition-colors"
                    aria-label="Copy Primary Phone"
                    title="Copy Number"
                  >
                    {copiedKey === 'p1' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Secondary Phone Desk */}
              <div className="p-3 rounded-2xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 hover:border-[#D5A04B]/50 transition-colors flex items-center justify-between gap-2">
                <a
                  href={`tel:+91${CONTACT.phone2Raw}`}
                  className="flex items-center gap-2.5 min-w-0 flex-1 group"
                >
                  <span className="w-8 h-8 rounded-xl bg-[#D5A04B]/22 text-[#F0C173] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#F0C173]">
                      Secondary Desk
                    </p>
                    <p className="text-xs font-semibold text-[#F5F2E9] group-hover:text-[#D5A04B] transition-colors">
                      {CONTACT.phone2Display}
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-1 shrink-0">
                  <motion.a
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.92 }}
                    href={secondaryWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366] text-[#6EE79A] hover:text-[#0E2016] transition-colors"
                    aria-label="WhatsApp Secondary Desk"
                    title="WhatsApp Secondary Desk"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </motion.a>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleCopy(CONTACT.phone2Raw, 'p2')}
                    className="p-2 rounded-lg bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] transition-colors"
                    aria-label="Copy Secondary Phone"
                    title="Copy Number"
                  >
                    {copiedKey === 'p2' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Location Row */}
              <div className="flex items-center gap-2.5 px-2 pt-1.5 text-xs text-[#F5F2E9]/72">
                <MapPin className="w-4 h-4 text-[#D5A04B] shrink-0" />
                <span>{CONTACT.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            OVERSIZED EDITORIAL BRAND SIGNATURE WORDMARK
        ================================================================ */}
        <div
          aria-hidden="true"
          className="gs-footer-wordmark mt-8 lg:mt-16 pt-4 lg:pt-6 border-t border-[#F5F2E9]/10 select-none overflow-hidden text-center"
        >
          <p className="font-serif font-semibold tracking-[0.14em] uppercase text-[clamp(2.5rem,9.8vw,8.25rem)] leading-[0.88] bg-gradient-to-b from-[#F5F2E9]/22 via-[#F5F2E9]/10 to-transparent bg-clip-text text-transparent">
            GARDENSCAPE
          </p>
        </div>

        {/* ================================================================
            BOTTOM LEGAL BAR + TACTILE BACK-TO-TOP CONTROL
        ================================================================ */}
        <div className="mt-5 lg:mt-6 pt-5 lg:pt-6 border-t border-[#F5F2E9]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F2E9]/65">
          <p>© {new Date().getFullYear()} GARDENSCAPE AGRITECH. All rights reserved.</p>

          <p className="text-[#D5A04B] font-medium text-center">
            Where Nature Meets Innovation — From Blueprint to Bloom.
          </p>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F5F2E9]/[0.07] hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/15 hover:border-[#D5A04B] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F2E9] transition-colors"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}