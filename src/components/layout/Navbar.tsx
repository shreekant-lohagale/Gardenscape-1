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
  Phone,
  Mail,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import { GardenscapeLogo } from '@/components/brand/GardenscapeLogo';
import { CONTACT } from '@/data/contact';
import { useCart } from '@/context/CartContext';

interface NavItem {
  id: string;
  label: string;
  mobileLabel: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'projects', label: 'Projects', mobileLabel: 'Projects & Case Studies', href: '/projects' },
  { id: 'shop', label: 'Shop', mobileLabel: 'Plants & Supplies', href: '/shop' },
  { id: 'estimator', label: 'Estimator', mobileLabel: 'Cost Estimator', href: '/estimator' },
  { id: 'finder', label: 'Plant Finder', mobileLabel: 'Plant & Planter Finder', href: '/plant-finder' },
  { id: 'contact', label: 'Contact', mobileLabel: 'Book Consultation', href: '/#contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, setCartOpen } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>('showcase');
  const [isScrolled, setIsScrolled] = useState(false);
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  const headerRef = useRef<HTMLElement | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 28);
  });

  useEffect(() => {
    if (pathname?.startsWith('/shop')) {
      setActiveNav('shop');
    } else if (pathname?.startsWith('/estimator')) {
      setActiveNav('estimator');
    } else if (pathname?.startsWith('/projects')) {
      setActiveNav('projects');
    } else if (pathname?.startsWith('/plant-finder')) {
      setActiveNav('finder');
    } else {
      setActiveNav('projects');
    }
  }, [pathname]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gs-nav-shell', {
        y: -20,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleMagneticMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    setCtaOffset({ x, y });
  };

  const resetMagnetic = () => setCtaOffset({ x: 0, y: 0 });

  const waUrl1 = `https://wa.me/91${CONTACT.phone1Raw}?text=${encodeURIComponent(
    'Hello Gardenscape Agritech! I would like to inquire about landscaping & plant supply.'
  )}`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT.email
  )}&su=${encodeURIComponent('Project & Supply Inquiry — Gardenscape Agritech')}`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 px-3 sm:px-6 pt-3 pb-2 pointer-events-none"
    >
      {/* Single Clean Floating Navbar Shell */}
      <div
        className={`gs-nav-shell relative max-w-7xl mx-auto pointer-events-auto rounded-2xl transition-all duration-500 ${
          isScrolled
            ? 'gs-glass shadow-[0_14px_38px_rgba(21,46,32,0.12)] border-[#234B35]/16 px-4 sm:px-5 py-2'
            : 'bg-[#FAF8F2]/92 backdrop-blur-xl border border-[#1A3A27]/10 shadow-[0_8px_26px_rgba(26,58,39,0.06)] px-4 sm:px-6 py-2.5'
        }`}
      >
        {/* Scroll Progress Hairline */}
        <div className="absolute inset-x-4 top-0 h-[2px] overflow-hidden rounded-full bg-[#234B35]/8">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-gradient-to-r from-[#234B35] via-[#829B45] to-[#D5A04B]"
          />
        </div>

        <div className="flex items-center justify-between gap-4 min-h-[48px]">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setActiveNav('showcase')}
            className="focus:outline-none shrink-0 flex items-center transition-transform duration-300 hover:scale-[1.02]"
          >
            <GardenscapeLogo variant="horizontal" theme="light" />
          </Link>

          {/* Center Nav Links — Single-Line Sliding Pill */}
          <nav
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#F5F2E9]/85 border border-[#234B35]/10"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isHighlighted =
                hoveredNav === item.id || (!hoveredNav && activeNav === item.id);
              const isCurrent = activeNav === item.id;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  onClick={() => setActiveNav(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors duration-200 ${
                    isCurrent
                      ? 'text-[#152E20] font-semibold'
                      : 'text-[#1A3A27]/75 hover:text-[#152E20] font-medium'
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
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster — Minimal Bag + Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <motion.button
              type="button"
              onClick={() => setCartOpen(true)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#1A3A27]/18 text-xs sm:text-sm font-semibold text-[#1A3A27] hover:border-[#234B35] hover:shadow-sm transition-all whitespace-nowrap"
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
                    ? 'bg-[#D5A04B] text-[#152E20]'
                    : 'bg-[#234B35]/10 text-[#234B35]'
                }`}
              >
                {cartCount}
              </motion.span>
            </motion.button>

            <motion.div
              animate={{ x: ctaOffset.x, y: ctaOffset.y }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="hidden sm:block"
            >
              <Link
                href="/#contact"
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
                className="uiverse-btn-primary group px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shadow-sm"
              >
                <span>Book Consult</span>
                <span className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 text-[#D5A04B] transition-all duration-300 group-hover:translate-x-5 group-hover:text-[#152E20]" />
                  <ArrowRight className="w-3.5 h-3.5 text-[#152E20] absolute -translate-x-5 transition-all duration-300 group-hover:translate-x-0" />
                </span>
              </Link>
            </motion.div>

            {/* Mobile Hamburger Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden relative w-10 h-10 rounded-xl bg-white border border-[#1A3A27]/18 text-[#1A3A27] flex flex-col items-center justify-center gap-1.5"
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

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 bg-[#0E2016]/45 backdrop-blur-sm pointer-events-auto -z-10"
            />

            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="lg:hidden max-w-7xl mx-auto mt-2.5 pointer-events-auto bg-[#FAF8F2] border border-[#234B35]/16 rounded-2xl p-4 shadow-[0_24px_60px_rgba(14,32,22,0.28)] space-y-3"
            >
              <div className="space-y-1">
                {NAV_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className="group flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold text-[#152E20] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
                    >
                      <span>{item.mobileLabel}</span>
                      <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#82977A]/20 space-y-2 text-xs">
                <a
                  href={waUrl1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp w-full py-2.5 px-4 rounded-xl font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Consultation</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={`tel:+91${CONTACT.phone1Raw}`}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/14 font-semibold text-[#1A3A27]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
                    <span>{CONTACT.phone1Display}</span>
                  </a>

                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/14 font-semibold text-[#1A3A27]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
                    <span className="truncate">{CONTACT.email}</span>
                  </a>

                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/14 font-semibold text-[#1A3A27] sm:col-span-2"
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