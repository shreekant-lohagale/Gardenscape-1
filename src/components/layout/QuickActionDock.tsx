'use client';

import { useEffect, useRef, useState } from 'react';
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
  Home,
  Calculator,
  MessageCircle,
  ShoppingBag,
  Instagram,
  Mail,
  X,
  ArrowUp,
  ArrowUpRight,
  Copy,
  Check,
  Sparkles,
  Leaf,
  Compass,
  Sprout,
  Wrench,
} from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';
import { useCart } from '@/context/CartContext';

interface QuickTopic {
  id: string;
  label: string;
  icon: typeof Leaf;
  message: string;
}

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: 'general',
    label: 'General',
    icon: Sparkles,
    message:
      'Hello Gardenscape Agritech! I would like to discuss a landscape project or plant order.',
  },
  {
    id: 'landscape',
    label: 'Landscaping',
    icon: Compass,
    message:
      'Hello Gardenscape Agritech! I am looking for turnkey landscape design & execution for my space.',
  },
  {
    id: 'plants',
    label: 'Bulk Plants',
    icon: Leaf,
    message:
      'Hello Gardenscape Agritech! I would like a quote for indoor, outdoor, or wholesale nursery plants.',
  },
  {
    id: 'media',
    label: 'Pots & Soil',
    icon: Sprout,
    message:
      'Hello Gardenscape Agritech! I need details on architectural planters, enriched soil, cocopeat, or organic manure.',
  },
  {
    id: 'amc',
    label: 'Garden AMC',
    icon: Wrench,
    message:
      'Hello Gardenscape Agritech! I would like to inquire about ongoing garden maintenance (AMC).',
  },
];

const MOBILE_NAV_LINKS = [
  { id: 'home', label: 'Home', href: '/', icon: Home },
  { id: 'projects', label: 'Projects', href: '/projects', icon: Compass },
  { id: 'estimator', label: 'Estimate', href: '/estimator', icon: Calculator },
  { id: 'shop', label: 'Shop', href: '/shop', icon: ShoppingBag },
] as const;

export function QuickActionDock() {
  const pathname = usePathname();
  const { cartCount, setCartOpen } = useCart();

  const desktopDockRef = useRef<HTMLDivElement | null>(null);
  const lastScrollYRef = useRef(0);

  const [waDockOpen, setWaDockOpen] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<string>(QUICK_TOPICS[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [mobileDockVisible, setMobileDockVisible] = useState(true);

  const activeTopic =
    QUICK_TOPICS.find((t) => t.id === activeTopicId) ?? QUICK_TOPICS[0];

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowTopBtn(latest > 320);

    const prev = lastScrollYRef.current;
    const delta = latest - prev;
    if (latest < 90 || delta < -8) {
      setMobileDockVisible(true);
    } else if (delta > 12 && latest > 160 && !waDockOpen) {
      setMobileDockVisible(false);
    }
    lastScrollYRef.current = latest;
  });

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      '(min-width: 1024px)',
      () => {
        gsap.from('.gs-dock-entrance', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          delay: 0.35,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      },
      desktopDockRef
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!waDockOpen) return;

    const handleOutsideClick = (event: globalThis.MouseEvent) => {
      if (
        window.innerWidth >= 1024 &&
        desktopDockRef.current &&
        !desktopDockRef.current.contains(event.target as Node)
      ) {
        setWaDockOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setWaDockOpen(false);
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [waDockOpen]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore silently if clipboard API is unavailable
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const waUrl1 = getWhatsAppUrl(CONTACT.wa1, activeTopic.message);
  const waUrl2 = getWhatsAppUrl(CONTACT.wa2, activeTopic.message);
  const gmailComposeUrl = getGmailComposeUrl(
    CONTACT.email,
    `${activeTopic.label} Inquiry — Gardenscape Agritech`,
    activeTopic.message
  );

  const isNavActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  // Shared Concierge Inner Content (Used in Desktop Popover + Mobile Bottom Sheet)
  const conciergeBody = (
    <div className="p-4 space-y-3.5">
      {/* Quick Topic Selector */}
      <div className="space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
          1. Pick Inquiry Topic
        </p>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_TOPICS.map((topic) => {
            const Icon = topic.icon;
            const isActive = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveTopicId(topic.id)}
                className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors ${
                  isActive
                    ? 'text-[#F5F2E9]'
                    : 'bg-[#EBE6D8]/75 text-[#152E20]/80 hover:text-[#152E20] hover:bg-[#EBE6D8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-topic-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#234B35]"
                  />
                )}
                <Icon
                  className={`relative z-10 w-3 h-3 ${
                    isActive ? 'text-[#D5A04B]' : 'text-[#829B45]'
                  }`}
                />
                <span className="relative z-10">{topic.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dual WhatsApp Desk Launch Cards */}
      <div className="space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
          2. Choose Desk
        </p>

        <div className="flex items-center gap-1.5">
          <a
            href={waUrl1}
            target="_blank"
            rel="noopener noreferrer"
            className="uiverse-btn-whatsapp flex-1 px-3.5 py-2.5 rounded-xl justify-between text-left"
          >
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/80">
                Primary Desk
              </p>
              <p className="text-xs font-bold">{CONTACT.phone1Display}</p>
            </div>
            <MessageCircle className="w-4 h-4 shrink-0" />
          </a>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => handleCopy(CONTACT.phone1Raw, 'p1')}
            className="w-10 h-11 rounded-xl bg-white border border-[#234B35]/15 text-[#234B35] hover:border-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] flex items-center justify-center transition-colors shrink-0"
            aria-label="Copy Primary Number"
          >
            {copiedKey === 'p1' ? (
              <Check className="w-4 h-4 text-[#829B45]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </motion.button>
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href={waUrl2}
            target="_blank"
            rel="noopener noreferrer"
            className="uiverse-btn-primary flex-1 px-3.5 py-2.5 rounded-xl justify-between text-left"
          >
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#D5A04B]">
                Secondary Desk
              </p>
              <p className="text-xs font-bold">{CONTACT.phone2Display}</p>
            </div>
            <MessageCircle className="w-4 h-4 text-[#D5A04B] shrink-0" />
          </a>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => handleCopy(CONTACT.phone2Raw, 'p2')}
            className="w-10 h-11 rounded-xl bg-white border border-[#234B35]/15 text-[#234B35] hover:border-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] flex items-center justify-center transition-colors shrink-0"
            aria-label="Copy Secondary Number"
          >
            {copiedKey === 'p2' ? (
              <Check className="w-4 h-4 text-[#829B45]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </motion.button>
        </div>
      </div>

      {cartCount > 0 && (
        <button
          type="button"
          onClick={() => {
            setWaDockOpen(false);
            setCartOpen(true);
          }}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#D5A04B]/16 border border-[#D5A04B]/45 text-[#152E20] text-xs font-bold flex items-center justify-between hover:bg-[#D5A04B]/26 transition-colors"
        >
          <span className="inline-flex items-center gap-2">
            <ShoppingBag className="w-3.5 h-3.5 text-[#234B35]" />
            <span>
              Send {cartCount} Bag {cartCount === 1 ? 'Item' : 'Items'} Quote
            </span>
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#234B35]" />
        </button>
      )}

      <div className="pt-2.5 border-t border-[#234B35]/12 grid grid-cols-2 gap-2">
        <a
          href={gmailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#234B35]/14 text-[11px] font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-[#D5A04B]" />
          <span>Gmail Draft</span>
        </a>
        <a
          href={CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#234B35]/14 text-[11px] font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
        >
          <Instagram className="w-3.5 h-3.5 text-[#D5A04B]" />
          <span>Instagram</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* ====================================================================
          MOBILE SMART BOTTOM THUMB DOCK + NATIVE BOTTOM SHEET (< 1024px)
      ==================================================================== */}
      <div className="lg:hidden">
        {/* Slide-Up WhatsApp Bottom Sheet */}
        <AnimatePresence>
          {waDockOpen && (
            <div className="fixed inset-0 z-50 flex flex-col justify-end">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setWaDockOpen(false)}
                className="absolute inset-0 bg-[#0B1911]/55 backdrop-blur-[3px]"
              />

              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                role="dialog"
                aria-label="Gardenscape Agritech WhatsApp Concierge"
                className="relative z-10 w-full rounded-t-[2rem] bg-[#FAF8F2] border-t border-[#234B35]/16 shadow-[0_-20px_50px_rgba(10,24,16,0.45)] overflow-hidden pb-[calc(env(safe-area-inset-bottom)+0.5rem)]"
              >
                {/* Sheet Drag Indicator + Dark Header */}
                <div className="bg-gradient-to-r from-[#152E20] via-[#1C3D2B] to-[#152E20] text-[#F5F2E9] pt-2.5 pb-3.5 px-5">
                  <div className="w-10 h-1 rounded-full bg-[#F5F2E9]/30 mx-auto mb-3" />
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="uiverse-pulse-dot" />
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                          Direct Studio Concierge
                        </p>
                        <p className="font-serif text-xl font-semibold leading-tight">
                          Chat on WhatsApp
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWaDockOpen(false)}
                      className="w-9 h-9 rounded-xl bg-[#F5F2E9]/10 text-[#F5F2E9] flex items-center justify-center active:scale-90 transition-transform"
                      aria-label="Close WhatsApp Sheet"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {conciergeBody}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Floating Auto-Hiding Frosted Thumb Dock */}
        <motion.nav
          aria-label="Mobile Quick Navigation"
          initial={false}
          animate={{
            y: mobileDockVisible || waDockOpen ? 0 : 108,
            opacity: mobileDockVisible || waDockOpen ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
          className="fixed bottom-3 inset-x-3 z-40 pointer-events-none"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="pointer-events-auto max-w-md mx-auto grid grid-cols-5 items-center gap-1 p-1.5 rounded-[1.5rem] bg-[#152E20]/94 backdrop-blur-xl border border-[#D5A04B]/30 shadow-[0_18px_42px_rgba(10,24,16,0.48)]">
            {MOBILE_NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(item.href);
              const showBagCount = item.id === 'shop' && cartCount > 0;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setWaDockOpen(false)}
                  className={`relative flex flex-col items-center justify-center gap-0.5 py-2 rounded-2xl transition-colors active:scale-95 ${
                    active ? 'text-[#152E20]' : 'text-[#F5F2E9]/76'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-dock-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[#D5A04B]"
                    />
                  )}
                  <span className="relative z-10">
                    <Icon className="w-[18px] h-[18px]" />
                    {showBagCount && (
                      <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#6EE79A] text-[#0E2016] text-[9px] font-extrabold flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </span>
                  <span className="relative z-10 text-[10px] font-bold tracking-wide leading-none">
                    {item.label}
                  </span>
                </Link>
              );
            })}

            {/* 5th Slot: Direct WhatsApp Sheet Trigger */}
            <button
              type="button"
              onClick={() => setWaDockOpen((v) => !v)}
              aria-expanded={waDockOpen}
              aria-label="Open WhatsApp Concierge"
              className={`relative flex flex-col items-center justify-center gap-0.5 py-2 rounded-2xl active:scale-95 transition-all ${
                waDockOpen
                  ? 'bg-[#D5A04B] text-[#152E20]'
                  : 'bg-[#168A46] text-white shadow-sm'
              }`}
            >
              {!waDockOpen && (
                <span className="absolute top-1.5 right-2.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6EE79A] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6EE79A]" />
                </span>
              )}
              {waDockOpen ? (
                <X className="w-[18px] h-[18px]" />
              ) : (
                <MessageCircle className="w-[18px] h-[18px]" />
              )}
              <span className="text-[10px] font-bold tracking-wide leading-none">
                {waDockOpen ? 'Close' : 'Chat'}
              </span>
            </button>
          </div>
        </motion.nav>
      </div>

      {/* ====================================================================
          ORIGINAL LAPTOP / DESKTOP FLOATING DOCK (100% UNCHANGED, 1024px+)
      ==================================================================== */}
      <div
        ref={desktopDockRef}
        className="hidden lg:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-3 pointer-events-none"
      >
        <AnimatePresence>
          {waDockOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="pointer-events-auto w-[330px] rounded-[1.6rem] bg-[#FAF8F2]/96 backdrop-blur-xl border border-[#234B35]/18 shadow-[0_28px_70px_-16px_rgba(14,32,22,0.42)] overflow-hidden"
              role="dialog"
              aria-label="Gardenscape Agritech WhatsApp Concierge"
            >
              <div className="relative px-4 py-3.5 bg-gradient-to-r from-[#152E20] via-[#1C3D2B] to-[#152E20] text-[#F5F2E9] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="uiverse-pulse-dot" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                      Direct Studio Concierge
                    </p>
                    <p className="font-serif text-lg font-semibold leading-tight">
                      Chat on WhatsApp
                    </p>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setWaDockOpen(false)}
                  className="w-8 h-8 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] flex items-center justify-center transition-colors"
                  aria-label="Close WhatsApp Desk"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {conciergeBody}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="gs-dock-entrance pointer-events-auto flex items-center gap-2.5">
          <AnimatePresence>
            {showTopBtn && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.65, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.65, x: 10 }}
                whileHover={{ y: -2, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                onClick={scrollToTop}
                className="relative w-11 h-11 rounded-full bg-[#152E20]/92 backdrop-blur-xl text-[#F5F2E9] border border-[#D5A04B]/35 shadow-[0_12px_30px_rgba(14,32,22,0.42)] flex items-center justify-center group"
                aria-label="Scroll to top"
                title="Back to Top"
              >
                <svg
                  className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                  viewBox="0 0 44 44"
                >
                  <circle
                    cx="22"
                    cy="22"
                    r="19"
                    fill="none"
                    stroke="rgba(245, 242, 233, 0.12)"
                    strokeWidth="2"
                  />
                  <motion.circle
                    cx="22"
                    cy="22"
                    r="19"
                    fill="none"
                    stroke="#D5A04B"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress }}
                  />
                </svg>
                <ArrowUp className="w-4 h-4 text-[#D5A04B] transition-transform duration-300 group-hover:-translate-y-0.5" />
              </motion.button>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {cartCount > 0 && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.7, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.7, x: 10 }}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setWaDockOpen(false);
                  setCartOpen(true);
                }}
                className="inline-flex items-center gap-1.5 h-11 px-3.5 rounded-full bg-[#152E20]/95 backdrop-blur-xl border border-[#D5A04B]/45 text-[#F5F2E9] text-xs font-bold shadow-[0_14px_32px_rgba(14,32,22,0.42)]"
                aria-label="Open Inquiry Bag"
                title="Open Inquiry Bag"
              >
                <ShoppingBag className="w-4 h-4 text-[#D5A04B]" />
                <span>{cartCount}</span>
              </motion.button>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            whileHover={{ scale: 1.07, y: -2 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => setWaDockOpen((v) => !v)}
            className={`relative w-12 h-12 rounded-full flex items-center justify-center shadow-[0_14px_34px_rgba(14,32,22,0.45)] border transition-colors ${
              waDockOpen
                ? 'bg-[#D5A04B] text-[#152E20] border-[#D5A04B]'
                : 'bg-[#168A46] hover:bg-[#1DA856] text-white border-[#F5F2E9]/20'
            }`}
            aria-expanded={waDockOpen}
            aria-label="Open WhatsApp Concierge"
            title="Chat on WhatsApp"
          >
            {!waDockOpen && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6EE79A] opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#6EE79A] border-2 border-[#152E20]" />
              </span>
            )}
            {waDockOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <MessageCircle className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </div>
    </>
  );
}