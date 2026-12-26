'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'motion/react';
import {
  MessageCircle,
  Phone,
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

export function QuickActionDock() {
  const { cartCount, setCartOpen } = useCart();

  const dockContainerRef = useRef<HTMLDivElement | null>(null);
  const [waDockOpen, setWaDockOpen] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<string>(QUICK_TOPICS[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const activeTopic =
    QUICK_TOPICS.find((t) => t.id === activeTopicId) ?? QUICK_TOPICS[0];

  // Scroll-linked progress for the integrated Back-to-Top circular ring
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowTopBtn(latest > 300);
  });

  // GSAP subtle entrance lift on mount (runs on outer non-motion wrapper)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gs-dock-entrance', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        delay: 0.35,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, dockContainerRef);

    return () => ctx.revert();
  }, []);

  // Close concierge popover on outside click or Escape
  useEffect(() => {
    if (!waDockOpen) return;

    const handleOutsideClick = (event: globalThis.MouseEvent) => {
      if (
        dockContainerRef.current &&
        !dockContainerRef.current.contains(event.target as Node)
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

  // Cursor-tracking warm ochre spotlight inside the floating pill
  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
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

  return (
    <div
      ref={dockContainerRef}
      className="fixed bottom-4 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3 pointer-events-none"
    >
      {/* ================================================================
          EXPANDABLE WHATSAPP CONCIERGE POPOVER (MOTION ANIMATEPRESENCE)
      ================================================================ */}
      <AnimatePresence>
        {waDockOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="pointer-events-auto w-[calc(100vw-1.5rem)] max-w-[330px] rounded-[1.6rem] bg-[#FAF8F2]/96 backdrop-blur-xl border border-[#234B35]/18 shadow-[0_28px_70px_-16px_rgba(14,32,22,0.42)] overflow-hidden"
            role="dialog"
            aria-label="Gardenscape Agritech WhatsApp Concierge"
          >
            {/* Dark Forest Header Band */}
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

            <div className="p-4 space-y-3.5">
              {/* Interactive Quick Topic Selector (Motion layoutId Pills) */}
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

              {/* Dual WhatsApp Desk Launch Cards + Copy Buttons */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                  2. Choose Desk
                </p>

                {/* Primary Desk */}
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
                    title="Copy Primary Number"
                  >
                    {copiedKey === 'p1' ? (
                      <Check className="w-4 h-4 text-[#829B45]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </motion.button>
                </div>

                {/* Secondary Desk */}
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
                    title="Copy Secondary Number"
                  >
                    {copiedKey === 'p2' ? (
                      <Check className="w-4 h-4 text-[#829B45]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Smart Bag Shortcut if Items are Shortlisted */}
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

              {/* Footer Row: Gmail Compose & Instagram */}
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================
          FLOATING GLASSMORPHIC ACTION PILL + SCROLL PROGRESS TOP RING
      ================================================================ */}
      <div className="gs-dock-entrance pointer-events-auto flex items-center gap-2">
        {/* Scroll-Aware Circular Back-to-Top Ring Button */}
        <AnimatePresence>
          {showTopBtn && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.65, x: 12 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.65, x: 12 }}
              whileHover={{ y: -2, scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              onClick={scrollToTop}
              className="relative w-11 h-11 rounded-full bg-[#152E20]/95 backdrop-blur-xl text-[#F5F2E9] border border-[#D5A04B]/35 shadow-[0_12px_30px_rgba(14,32,22,0.45)] flex items-center justify-center group"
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

        {/* Main Cursor-Spotlight Floating Pill Dock */}
        <div
          onMouseMove={handleSpotlightMove}
          className="group/dock relative overflow-hidden flex items-center gap-1 sm:gap-1.5 gs-glass-dark text-[#F5F2E9] border border-[#D5A04B]/40 rounded-full p-1.5 shadow-[0_18px_45px_rgba(10,24,16,0.48)]"
        >
          {/* Warm Ochre Cursor Spotlight Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover/dock:opacity-100 transition-opacity duration-400"
            style={{
              background:
                'radial-gradient(180px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(213, 160, 75, 0.25), transparent 68%)',
            }}
          />

          {/* 1. Primary WhatsApp Concierge Toggle Pill */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setWaDockOpen((v) => !v)}
            className={`relative z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
              waDockOpen
                ? 'bg-[#D5A04B] text-[#152E20] shadow-sm'
                : 'bg-[#168A46] hover:bg-[#1DA856] text-white shadow-[0_4px_14px_rgba(22,138,70,0.45)]'
            }`}
            aria-expanded={waDockOpen}
            aria-label="Open WhatsApp Concierge"
          >
            <span className="relative flex h-2 w-2">
              {!waDockOpen && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  waDockOpen ? 'bg-[#152E20]' : 'bg-white'
                }`}
              />
            </span>
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </motion.button>

          {/* 2. Instagram Quick Icon */}
          <motion.a
            whileHover={{ scale: 1.08, rotate: -4 }}
            whileTap={{ scale: 0.92 }}
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-[#F5F2E9]/90 hover:bg-[#F5F2E9]/14 hover:text-[#D5A04B] transition-colors"
            aria-label="Follow Gardenscape Agritech on Instagram"
            title={CONTACT.instagramHandle}
          >
            <Instagram className="w-4 h-4 text-[#D5A04B]" />
          </motion.a>

          {/* 3. Direct Phone Call Pill */}
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            href={`tel:+91${CONTACT.phone1Raw}`}
            className="relative z-10 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-full text-xs font-semibold text-[#F5F2E9]/90 hover:bg-[#F5F2E9]/14 hover:text-[#D5A04B] transition-colors"
            title={`Call ${CONTACT.phone1Display}`}
            aria-label={`Call ${CONTACT.phone1Display}`}
          >
            <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span className="hidden sm:inline tracking-wide">{CONTACT.phone1Raw}</span>
          </motion.a>

          {/* Hairline Divider */}
          <span aria-hidden="true" className="relative z-10 h-5 w-[1px] bg-[#F5F2E9]/16 mx-0.5" />

          {/* 4. Inquiry Bag Button with Spring Pop Counter */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => {
              setWaDockOpen(false);
              setCartOpen(true);
            }}
            className="relative z-10 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F5F2E9]/10 hover:bg-[#F5F2E9]/18 text-xs font-semibold text-[#F5F2E9] transition-colors"
            title="Open Inquiry Bag"
            aria-label="Open Inquiry Bag"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D5A04B]" />
            <motion.span
              key={cartCount}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 20 }}
              className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold ${
                cartCount > 0
                  ? 'bg-[#D5A04B] text-[#152E20]'
                  : 'bg-[#F5F2E9]/18 text-[#F5F2E9]'
              }`}
            >
              {cartCount}
            </motion.span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}