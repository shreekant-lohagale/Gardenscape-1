'use client';

import { useState, useEffect, useRef, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'motion/react';
import {
  ShoppingBag,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  Instagram,
  MessageCircle,
  ChevronDown,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { GardenscapeLogo } from '@/components/brand/GardenscapeLogo';
import { CONTACT } from '@/data/contact';
import { useCart } from '@/context/CartContext';

interface NavItem {
  id: string;
  label: string;
  mobileLabel: string;
  href: string;
  tag?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'showcase', label: 'Showcase', mobileLabel: 'Project Showcase', href: '/#showcase' },
  { id: 'shop', label: 'Shop', mobileLabel: 'Plants & Services', href: '/shop', tag: 'Catalog' },
  {
    id: 'blueprint',
    label: 'Blueprint to Bloom',
    mobileLabel: 'Blueprint to Bloom',
    href: '/#blueprint-to-bloom',
  },
  { id: 'process', label: 'Process', mobileLabel: 'Our 4-Step Process', href: '/#process' },
  { id: 'contact', label: 'Contact', mobileLabel: 'Book Consultation', href: '/#contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, setCartOpen } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deskOpen, setDeskOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>('showcase');
  const [isScrolled, setIsScrolled] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Magnetic button offset for primary CTA
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  const headerRef = useRef<HTMLElement | null>(null);
  const deskRef = useRef<HTMLDivElement | null>(null);

  // Scroll progress hairline via motion.dev
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 36);
  });

  // Sync active pill with current route
  useEffect(() => {
    if (pathname?.startsWith('/shop')) {
      setActiveNav('shop');
    } else {
      setActiveNav('showcase');
    }
  }, [pathname]);

  // GSAP initial entrance choreography (runs on non-motion wrapper nodes to avoid transform conflicts)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gs-nav-shell', {
        y: -26,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gs-nav-stagger', {
        y: -10,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        delay: 0.18,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  // Close Contact Desk dropdown on outside click or Escape
  useEffect(() => {
    const handleOutsideClick = (event: globalThis.MouseEvent) => {
      if (deskRef.current && !deskRef.current.contains(event.target as Node)) {
        setDeskOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDeskOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored silently if clipboard is unavailable
    }
  };

  const handleMagneticMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setCtaOffset({ x, y });
  };

  const resetMagnetic = () => setCtaOffset({ x: 0, y: 0 });

  const waUrl1 = `https://wa.me/91${CONTACT.phone1Raw}?text=${encodeURIComponent(
    'Hello Gardenscape Agritech! I would like to inquire about landscaping & plant supply.'
  )}`;
  const waUrl2 = `https://wa.me/91${CONTACT.phone2Raw}?text=${encodeURIComponent(
    'Hello Gardenscape Agritech! I would like to inquire about landscaping & plant supply.'
  )}`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT.email
  )}&su=${encodeURIComponent('Project & Supply Inquiry — Gardenscape Agritech')}`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 px-3 sm:px-6 pt-2.5 pb-2 pointer-events-none"
    >
      {/* Top Studio Announcement Strip — smoothly collapses on scroll */}
      <AnimatePresence initial={false}>
        {!isScrolled && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: 8 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block max-w-7xl mx-auto overflow-hidden pointer-events-auto"
          >
            <div className="flex items-center justify-between px-4 py-1.5 rounded-full bg-[#152E20] text-[#F5F2E9]/90 text-[11px] tracking-wide border border-[#F5F2E9]/10 shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="uiverse-pulse-dot" />
                <span className="font-medium">
                  End-to-End Landscape Architecture, Execution &amp; Wholesale Nursery
                </span>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={waUrl1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D5A04B] hover:text-[#F5F2E9] transition-colors font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Desk</span>
                </a>
                <span className="text-[#F5F2E9]/25">|</span>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#D5A04B] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{CONTACT.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Navbar Shell */}
      <div
        className={`gs-nav-shell relative max-w-7xl mx-auto pointer-events-auto rounded-2xl transition-all duration-500 ${
          isScrolled
            ? 'gs-glass shadow-[0_14px_40px_rgba(21,46,32,0.14)] border-[#234B35]/18 px-3.5 sm:px-5 py-2'
            : 'bg-[#FAF8F2]/92 backdrop-blur-xl border border-[#1A3A27]/12 shadow-[0_8px_30px_rgba(26,58,39,0.08)] px-4 sm:px-6 py-2.5'
        }`}
      >
        {/* Scroll Progress Hairline at Top Edge */}
        <div className="absolute inset-x-4 top-0 h-[2px] overflow-hidden rounded-full bg-[#234B35]/8">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-gradient-to-r from-[#234B35] via-[#829B45] to-[#D5A04B]"
          />
        </div>

        <div className="flex items-center justify-between gap-3 sm:gap-4 min-h-[52px]">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setActiveNav('showcase')}
            className="gs-nav-stagger group focus:outline-none shrink-0 flex items-center transition-transform duration-300 hover:scale-[1.02]"
          >
            <GardenscapeLogo variant="horizontal" theme="light" />
          </Link>

          {/* Center Nav Links with Sliding Motion Pill */}
          <nav
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#F5F2E9]/80 border border-[#234B35]/10"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isHighlighted = hoveredNav === item.id || (!hoveredNav && activeNav === item.id);
              const isCurrent = activeNav === item.id;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  onClick={() => setActiveNav(item.id)}
                  className={`gs-nav-stagger relative px-3.5 py-2 rounded-full text-sm transition-colors duration-200 flex items-center gap-1.5 ${
                    isCurrent
                      ? 'text-[#152E20] font-semibold'
                      : 'text-[#1A3A27]/80 hover:text-[#152E20] font-medium'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="gs-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_rgba(35,75,53,0.1)] border border-[#234B35]/10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {item.tag && (
                    <span className="relative z-10 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#829B45]/15 text-[#234B35]">
                      {item.tag}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Interactive Direct Contact Desk Popover */}
            <div ref={deskRef} className="relative hidden xl:block gs-nav-stagger">
              <button
                type="button"
                onClick={() => setDeskOpen((v) => !v)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                  deskOpen
                    ? 'bg-[#234B35] text-[#F5F2E9] border-[#234B35] shadow-md'
                    : 'bg-[#F5F2E9] border-[#1A3A27]/15 text-[#1A3A27] hover:border-[#234B35]/40 hover:bg-white'
                }`}
                aria-expanded={deskOpen}
                aria-label="Open Direct Contact Desk"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#829B45] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#829B45]" />
                </span>
                <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>{CONTACT.phone1Raw}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    deskOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {deskOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute right-0 mt-2.5 w-80 rounded-2xl bg-[#FAF8F2] border border-[#234B35]/15 shadow-[0_24px_50px_rgba(21,46,32,0.2)] p-3.5 space-y-2.5 z-50"
                  >
                    <div className="flex items-center justify-between px-1 pb-1 border-b border-[#234B35]/10">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#234B35]/70">
                        Direct Consultation Desks
                      </span>
                      <span className="text-[10px] font-semibold text-[#829B45] bg-[#829B45]/12 px-2 py-0.5 rounded-full">
                        Fast Reply
                      </span>
                    </div>

                    {/* Desk 1 */}
                    <div className="p-2.5 rounded-xl bg-white border border-[#234B35]/10 hover:border-[#234B35]/30 transition-colors">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#82977A] font-bold">
                            Primary Desk
                          </p>
                          <a
                            href={`tel:+91${CONTACT.phone1Raw}`}
                            className="text-sm font-bold text-[#152E20] hover:text-[#234B35]"
                          >
                            {CONTACT.phone1Display}
                          </a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <a
                            href={waUrl1}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-[#168A46]/10 text-[#168A46] hover:bg-[#168A46] hover:text-white transition-colors"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(CONTACT.phone1Raw, 'p1')}
                            className="p-2 rounded-lg bg-[#F5F2E9] text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
                            title="Copy Number"
                          >
                            {copiedKey === 'p1' ? (
                              <Check className="w-3.5 h-3.5 text-[#829B45]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Desk 2 */}
                    <div className="p-2.5 rounded-xl bg-white border border-[#234B35]/10 hover:border-[#234B35]/30 transition-colors">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#82977A] font-bold">
                            Secondary Desk
                          </p>
                          <a
                            href={`tel:+91${CONTACT.phone2Raw}`}
                            className="text-sm font-bold text-[#152E20] hover:text-[#234B35]"
                          >
                            {CONTACT.phone2Display}
                          </a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <a
                            href={waUrl2}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-[#168A46]/10 text-[#168A46] hover:bg-[#168A46] hover:text-white transition-colors"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(CONTACT.phone2Raw, 'p2')}
                            className="p-2 rounded-lg bg-[#F5F2E9] text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
                            title="Copy Number"
                          >
                            {copiedKey === 'p2' ? (
                              <Check className="w-3.5 h-3.5 text-[#829B45]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Gmail Quick Compose */}
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#152E20] text-[#F5F2E9] text-xs font-semibold hover:bg-[#234B35] transition-colors"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Mail className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
                        <span className="truncate">{CONTACT.email}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Instagram Tactile Icon Button */}
            <motion.a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.07, rotate: -4 }}
              whileTap={{ scale: 0.94 }}
              className="gs-nav-stagger hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F5F2E9] border border-[#1A3A27]/15 text-[#1A3A27] hover:border-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
              aria-label="Follow Gardenscape Agritech on Instagram"
              title={CONTACT.instagramHandle}
            >
              <Instagram className="w-4 h-4" />
            </motion.a>

            {/* Quote / Inquiry Bag Button with Spring Pop Counter */}
            <motion.button
              type="button"
              onClick={() => setCartOpen(true)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="gs-nav-stagger group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#1A3A27]/20 text-xs sm:text-sm font-semibold text-[#1A3A27] hover:border-[#234B35] hover:shadow-md transition-all"
              aria-label="Open Quote Bag"
            >
              <ShoppingBag className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" />
              <span className="hidden sm:inline">Bag</span>
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 520, damping: 20 }}
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold ${
                  cartCount > 0
                    ? 'bg-[#D5A04B] text-[#152E20] shadow-sm'
                    : 'bg-[#234B35]/10 text-[#234B35]'
                }`}
              >
                {cartCount}
              </motion.span>
            </motion.button>

            {/* Magnetic Uiverse Primary CTA with Kinetic Dual-Arrow Hover */}
            <motion.div
              animate={{ x: ctaOffset.x, y: ctaOffset.y }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="gs-nav-stagger hidden sm:block"
            >
              <Link
                href="/#contact"
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
                className="uiverse-btn-primary group px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-sm"
              >
                <span>Book Consult</span>
                <span className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 text-[#D5A04B] transition-all duration-300 group-hover:translate-x-5 group-hover:text-[#152E20]" />
                  <ArrowRight className="w-3.5 h-3.5 text-[#152E20] absolute -translate-x-5 transition-all duration-300 group-hover:translate-x-0" />
                </span>
              </Link>
            </motion.div>

            {/* Animated Morphing Hamburger Button (Mobile) */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden relative w-10 h-10 rounded-xl bg-white border border-[#1A3A27]/20 text-[#1A3A27] flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-5 h-[2px] bg-[#152E20] rounded-full"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
                className="block w-5 h-[2px] bg-[#152E20] rounded-full"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-5 h-[2px] bg-[#152E20] rounded-full"
              />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Drawer + Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 top-0 bg-[#0E2016]/45 backdrop-blur-sm pointer-events-auto -z-10"
            />

            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="lg:hidden max-w-7xl mx-auto mt-2.5 pointer-events-auto bg-[#FAF8F2] border border-[#234B35]/18 rounded-2xl p-4 shadow-[0_24px_60px_rgba(14,32,22,0.28)] space-y-3"
            >
              {/* Brand Tagline */}
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#234B35]/6 text-[11px] font-semibold text-[#234B35]">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#D5A04B]" />
                  Where Nature Meets Innovation
                </span>
                <span className="uiverse-pulse-dot" />
              </div>

              {/* Staggered Nav Links */}
              <div className="space-y-1">
                {NAV_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.28 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className="group flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold text-[#152E20] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-serif text-xs text-[#82977A] group-hover:text-[#D5A04B]">
                          0{index + 1}
                        </span>
                        <span>{item.mobileLabel}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Quick WhatsApp + Direct Contact Grid */}
              <div className="pt-3 border-t border-[#82977A]/25 space-y-2 text-xs">
                <a
                  href={waUrl1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp w-full py-2.5 px-4 rounded-xl font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Consultation</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={`tel:+91${CONTACT.phone1Raw}`}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/15 font-semibold text-[#1A3A27]"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
                      <span>{CONTACT.phone1Display}</span>
                    </span>
                    <span className="text-[10px] text-[#82977A]">Desk 1</span>
                  </a>

                  <a
                    href={`tel:+91${CONTACT.phone2Raw}`}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/15 font-semibold text-[#1A3A27]"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
                      <span>{CONTACT.phone2Display}</span>
                    </span>
                    <span className="text-[10px] text-[#82977A]">Desk 2</span>
                  </a>

                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#152E20] text-[#F5F2E9] font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
                    <span className="truncate">{CONTACT.email}</span>
                  </a>

                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/15 font-semibold text-[#1A3A27]"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
                    <span className="truncate">{CONTACT.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}