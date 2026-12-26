'use client';

import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Copy,
  Check,
  Eye,
  EyeOff,
  Mail,
  ShieldCheck,
  Leaf,
  CheckCircle2,
  Send,
  RotateCcw,
  FileText,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { CONTACT } from '@/data/contact';
import { buildWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';
import { useCart } from '@/context/CartContext';

interface DispatchedSnapshot {
  message: string;
  itemCount: number;
  openedDesks: string[];
}

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cartItems,
    cartCount,
    updateQty,
    removeFromBag,
    clearBag,
    clientType,
    selectedOfferings,
    proceedBagToInquiry,
    showToast,
  } = useCart();

  const emptyEmblemRef = useRef<HTMLDivElement | null>(null);

  const [quickNote, setQuickNote] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [dispatched, setDispatched] = useState<DispatchedSnapshot | null>(null);

  // Lock background scroll & support Escape key while drawer is open
  useEffect(() => {
    if (!cartOpen) {
      setConfirmClear(false);
      setShowPreview(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCartOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cartOpen, setCartOpen]);

  // Reset dispatched confirmation screen if the user adds new items later
  useEffect(() => {
    if (cartItems.length > 0 && dispatched) {
      setDispatched(null);
    }
  }, [cartItems.length, dispatched]);

  // Subtle GSAP ambient float for the empty-bag emblem
  useEffect(() => {
    if (!cartOpen || cartItems.length > 0 || dispatched || !emptyEmblemRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to('.gs-empty-bag-orb', {
        y: -8,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, emptyEmblemRef);

    return () => ctx.revert();
  }, [cartOpen, cartItems.length, dispatched]);

  // Live formatted WhatsApp quote message preview
  const liveBagMessage = useMemo(() => {
    const trimmedNote = quickNote.trim();
    return buildWhatsAppMessage(
      {
        name: 'Direct Inquiry Bag Customer',
        phone: 'Will share on chat',
        email: '',
        city: '',
        notes: trimmedNote
          ? `${trimmedNote} (Sent directly from Gardenscape Agritech Inquiry Bag)`
          : 'Sent directly from the Gardenscape Agritech Inquiry Bag.',
      },
      clientType,
      selectedOfferings,
      cartItems
    );
  }, [quickNote, clientType, selectedOfferings, cartItems]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast('Copied quote summary text');
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore silently if clipboard is unavailable
    }
  };

  // Snapshot the bag, open WhatsApp, and clear the bag so it resets cleanly
  const openDirectBagWhatsApp = (phoneDigits: string, label: string) => {
    const messageSnapshot = liveBagMessage;
    const countSnapshot = cartCount;

    window.open(getWhatsAppUrl(phoneDigits, messageSnapshot), '_blank', 'noopener,noreferrer');
    showToast(`Opening WhatsApp (${label})`);

    setDispatched({
      message: messageSnapshot,
      itemCount: countSnapshot,
      openedDesks: [phoneDigits],
    });
    setQuickNote('');
    setShowPreview(false);

    if (typeof clearBag === 'function') {
      clearBag();
    }
  };

  // Re-open or send the snapshotted quote to the second desk after dispatch
  const dispatchSnapshotToDesk = (phoneDigits: string, label: string) => {
    if (!dispatched) return;
    window.open(getWhatsAppUrl(phoneDigits, dispatched.message), '_blank', 'noopener,noreferrer');
    showToast(`Opening WhatsApp (${label})`);
    setDispatched((prev) =>
      prev
        ? {
            ...prev,
            openedDesks: prev.openedDesks.includes(phoneDigits)
              ? prev.openedDesks
              : [...prev.openedDesks, phoneDigits],
          }
        : null
    );
  };

  const handleClearBagClick = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3200);
      return;
    }
    if (typeof clearBag === 'function') {
      clearBag();
    }
    setConfirmClear(false);
    showToast('Inquiry bag cleared');
  };

  const handleHeaderSpotlight = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const activeMessageForEmail = dispatched ? dispatched.message : liveBagMessage;
  const gmailDraftHref = getGmailComposeUrl(
    CONTACT.email,
    `Gardenscape Agritech Quote Bag (${dispatched ? dispatched.itemCount : cartCount} items)`,
    activeMessageForEmail
  );

  const uniqueLineCount = cartItems.length;

  return (
    <AnimatePresence>
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Gardenscape Agritech Inquiry Bag"
        >
          {/* Blurred Forest Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#0E2016]/60 backdrop-blur-md"
          />

          {/* Slide-Over Botanical Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            className="gs-grain relative z-10 w-full max-w-[460px] bg-[#F5F2E9] h-full shadow-[-20px_0_60px_rgba(14,32,22,0.38)] flex flex-col border-l border-[#D5A04B]/30 overflow-hidden"
          >
            {/* ==============================================================
                HEADER BAND — DEEP FOREST SPOTLIGHT HEADER
            ============================================================== */}
            <div
              onMouseMove={handleHeaderSpotlight}
              className="group/hdr relative overflow-hidden px-5 sm:px-6 py-5 bg-gradient-to-r from-[#152E20] via-[#1C3D2B] to-[#152E20] text-[#F5F2E9] border-b border-[#D5A04B]/30 shrink-0"
            >
              {/* Cursor Warm Ochre Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/hdr:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    'radial-gradient(280px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(213, 160, 75, 0.22), transparent 65%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D5A04B]/18 border border-[#D5A04B]/40 text-[#D5A04B] flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-2xl font-semibold leading-none text-[#F5F2E9]">
                        Inquiry Bag
                      </h3>
                      <motion.span
                        key={cartCount}
                        initial={{ scale: 0.65, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                        className={`inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full text-xs font-bold ${
                          cartCount > 0
                            ? 'bg-[#D5A04B] text-[#152E20]'
                            : 'bg-[#F5F2E9]/15 text-[#F5F2E9]'
                        }`}
                      >
                        {cartCount}
                      </motion.span>
                    </div>
                    <p className="text-[11px] text-[#F5F2E9]/70 mt-1">
                      Custom quotes for retail &amp; wholesale orders
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {cartItems.length > 0 && (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={handleClearBagClick}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-colors border ${
                        confirmClear
                          ? 'bg-red-500/90 text-white border-red-400'
                          : 'bg-[#F5F2E9]/8 text-[#F5F2E9]/80 border-[#F5F2E9]/15 hover:bg-[#F5F2E9]/16 hover:text-white'
                      }`}
                      title={confirmClear ? 'Click again to clear bag' : 'Clear all items'}
                    >
                      {confirmClear ? 'Confirm Clear?' : 'Clear'}
                    </motion.button>
                  )}

                  <motion.button
                    type="button"
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setCartOpen(false)}
                    className="w-9 h-9 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] flex items-center justify-center transition-colors"
                    aria-label="Close Inquiry Bag"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Quote-Only Policy Sub-Bar */}
            <div className="px-5 sm:px-6 py-2.5 bg-[#EBE6D8]/85 border-b border-[#234B35]/12 text-xs font-semibold text-[#152E20] flex items-center justify-between gap-2 shrink-0">
              <span className="inline-flex items-center gap-2">
                <span className="uiverse-pulse-dot" />
                <span>Quote-Only • Bulk &amp; Retail Nursery</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#234B35]/10 text-[#234B35] uppercase text-[10px] font-bold tracking-wider">
                Custom Quote
              </span>
            </div>

            {/* ==============================================================
                BODY — DISPATCHED STATE / EMPTY STATE / ANIMATED ITEMS LIST
            ============================================================== */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
              <AnimatePresence mode="wait">
                {dispatched && cartItems.length === 0 ? (
                  /* ----------------------------------------------------------
                     STATE 1: QUOTE DISPATCHED CONFIRMATION (BAG CLEARED)
                  ---------------------------------------------------------- */
                  <motion.div
                    key="bag-dispatched"
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5 py-2"
                  >
                    <div className="rounded-2xl bg-white border border-[#234B35]/14 p-5 text-center space-y-3 shadow-xs">
                      <motion.div
                        initial={{ scale: 0.5, rotate: -14 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                        className="w-14 h-14 rounded-2xl bg-[#168A46]/14 border border-[#168A46]/25 text-[#168A46] flex items-center justify-center mx-auto"
                      >
                        <CheckCircle2 className="w-7 h-7" />
                      </motion.div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#829B45]">
                          Bag Cleared &amp; Ready
                        </p>
                        <h4 className="font-serif text-3xl font-semibold text-[#152E20] mt-0.5">
                          WhatsApp Quote Launched
                        </h4>
                        <p className="text-xs text-[#152E20]/70 mt-1.5 leading-relaxed">
                          Your {dispatched.itemCount}-item quote summary has been prepared. You can
                          also dispatch it to our second desk or Gmail below.
                        </p>
                      </div>
                    </div>

                    {/* Dual Desk Re-Send / Secondary Dispatch Buttons */}
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          dispatchSnapshotToDesk(CONTACT.wa1, CONTACT.phone1Display)
                        }
                        className="uiverse-btn-whatsapp w-full px-4 py-3 rounded-xl justify-between text-xs font-bold"
                      >
                        <span className="inline-flex items-center gap-2">
                          <MessageCircle className="w-4 h-4" />
                          <span>Primary: {CONTACT.phone1Display}</span>
                        </span>
                        {dispatched.openedDesks.includes(CONTACT.wa1) ? (
                          <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px]">
                            Opened ✓
                          </span>
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          dispatchSnapshotToDesk(CONTACT.wa2, CONTACT.phone2Display)
                        }
                        className="uiverse-btn-primary w-full px-4 py-3 rounded-xl justify-between text-xs font-bold"
                      >
                        <span className="inline-flex items-center gap-2">
                          <MessageCircle className="w-4 h-4 text-[#D5A04B]" />
                          <span>Secondary: {CONTACT.phone2Display}</span>
                        </span>
                        {dispatched.openedDesks.includes(CONTACT.wa2) ? (
                          <span className="px-2 py-0.5 rounded-full bg-[#D5A04B] text-[#152E20] text-[10px]">
                            Opened ✓
                          </span>
                        ) : (
                          <Send className="w-3.5 h-3.5 text-[#D5A04B]" />
                        )}
                      </button>
                    </div>

                    {/* Snapshotted Message Box */}
                    <div className="rounded-2xl bg-white border border-[#234B35]/14 p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#234B35]/10">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#234B35]">
                          <FileText className="w-3.5 h-3.5 text-[#D5A04B]" />
                          <span>Sent Quote Summary</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(dispatched.message, 'dispatched')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F5F2E9] text-[11px] font-semibold text-[#152E20] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
                        >
                          {copiedKey === 'dispatched' ? (
                            <>
                              <Check className="w-3 h-3 text-[#829B45]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-[11px] text-[#152E20]/80 leading-relaxed max-h-40 overflow-y-auto">
                        {dispatched.message}
                      </pre>
                    </div>

                    {/* Gmail Fallback + Browse Again */}
                    <div className="flex flex-col gap-2">
                      <a
                        href={gmailDraftHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uiverse-btn-outline w-full py-2.5 px-4 rounded-xl text-xs font-semibold"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#D5A04B]" />
                        <span>Also Send via Gmail ({CONTACT.email})</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setDispatched(null);
                          setCartOpen(false);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-[#234B35] hover:text-[#829B45] transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Continue Exploring</span>
                      </button>
                    </div>
                  </motion.div>
                ) : cartItems.length === 0 ? (
                  /* ----------------------------------------------------------
                     STATE 2: EDITORIAL EMPTY BAG STATE
                  ---------------------------------------------------------- */
                  <motion.div
                    key="bag-empty"
                    ref={emptyEmblemRef}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="h-full flex flex-col items-center justify-center text-center py-10 px-2 space-y-6"
                  >
                    <div className="relative">
                      <div className="gs-empty-bag-orb w-24 h-28 rounded-t-[4rem] rounded-b-2xl bg-gradient-to-b from-[#FAF8F2] to-[#EBE6D8] border border-[#D5A04B]/55 shadow-lg flex flex-col items-center justify-center gap-1.5">
                        <ShoppingBag className="w-8 h-8 text-[#234B35]" />
                        <span className="w-6 h-[2px] rounded-full bg-[#D5A04B]" />
                      </div>
                      <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl bg-[#234B35] text-[#D5A04B] flex items-center justify-center shadow-md">
                        <Leaf className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="space-y-2 max-w-xs">
                      <p className="font-serif text-3xl font-semibold text-[#152E20]">
                        Your Inquiry Bag is Empty
                      </p>
                      <p className="text-xs sm:text-sm text-[#152E20]/70 leading-relaxed">
                        Shortlist indoor &amp; outdoor plants, architectural planters, or organic
                        growing media to generate a tailored WhatsApp quote.
                      </p>
                    </div>

                    <div className="w-full max-w-xs space-y-2.5">
                      <Link
                        href="/shop"
                        onClick={() => setCartOpen(false)}
                        className="uiverse-btn-primary w-full py-3.5 px-5 rounded-xl text-xs sm:text-sm font-semibold"
                      >
                        <Sparkles className="w-4 h-4 text-[#D5A04B]" />
                        <span>Explore Plants &amp; Planters</span>
                        <ArrowRight className="w-4 h-4 text-[#D5A04B]" />
                      </Link>

                      <Link
                        href="/#contact"
                        onClick={() => setCartOpen(false)}
                        className="uiverse-btn-outline w-full py-3 px-5 rounded-xl text-xs sm:text-sm font-semibold"
                      >
                        <span>Book Turnkey Landscape Consult</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <div className="pt-4 border-t border-[#234B35]/12 w-full max-w-xs flex items-center justify-center gap-2 text-[11px] font-medium text-[#82977A]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#829B45]" />
                      <span>Zero upfront checkout • Direct transparent quotes</span>
                    </div>
                  </motion.div>
                ) : (
                  /* ----------------------------------------------------------
                     STATE 3: ANIMATED SHORTLISTED ITEMS LIST
                  ---------------------------------------------------------- */
                  <motion.div
                    key="bag-items"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3.5"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#82977A] px-0.5">
                      <span>
                        {uniqueLineCount} {uniqueLineCount === 1 ? 'Selection' : 'Selections'}
                      </span>
                      <span>{cartCount} Total Units</span>
                    </div>

                    <AnimatePresence initial={false} mode="popLayout">
                      {cartItems.map((item) => (
                        <motion.div
                          key={`${item.id}-${item.variant}`}
                          layout
                          initial={{ opacity: 0, y: 16, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 48, scale: 0.94 }}
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className="uiverse-card group bg-white/95 rounded-2xl p-3.5 flex items-center gap-3.5"
                        >
                          {/* Arched-Feel Botanical Thumbnail */}
                          <div className="w-18 h-18 rounded-xl overflow-hidden shrink-0 bg-[#152E20]/10 ring-1 ring-[#234B35]/12">
                            <SafeImage
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                            />
                          </div>

                          {/* Item Metadata */}
                          <div className="flex-1 min-w-0 space-y-1">
                            <h4 className="font-serif text-lg font-semibold text-[#152E20] leading-tight truncate">
                              {item.name}
                            </h4>
                            <p className="text-[11px] font-medium text-[#82977A] truncate">
                              {item.variant}
                            </p>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#829B45]/12 text-[10px] font-bold uppercase tracking-wider text-[#234B35]">
                              <Leaf className="w-2.5 h-2.5 text-[#829B45]" />
                              <span>Price on Request</span>
                            </span>
                          </div>

                          {/* Quantity Stepper + Remove */}
                          <div className="flex flex-col items-end gap-2 shrink-0">
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.86 }}
                              onClick={() => removeFromBag(item.id, item.variant)}
                              className="p-1.5 rounded-lg text-[#82977A] hover:text-red-600 hover:bg-red-50 transition-colors"
                              aria-label={`Remove ${item.name}`}
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </motion.button>

                            <div className="inline-flex items-center rounded-xl border border-[#234B35]/18 bg-[#F5F2E9] p-0.5">
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.85 }}
                                onClick={() => updateQty(item.id, -1, item.variant)}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#152E20] hover:bg-white transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </motion.button>

                              <motion.span
                                key={item.qty}
                                initial={{ scale: 0.7, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                                className="min-w-[26px] text-center text-xs font-bold text-[#152E20]"
                              >
                                {item.qty}
                              </motion.span>

                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.85 }}
                                onClick={() => updateQty(item.id, 1, item.variant)}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#152E20] hover:bg-white transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {/* Optional Quick Note Input for Direct WhatsApp Quotes */}
                    <div className="pt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="bag-quick-note"
                          className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#234B35]"
                        >
                          Quick Site / Delivery Note (Optional)
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowPreview((v) => !v)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#234B35] hover:text-[#829B45] transition-colors"
                        >
                          {showPreview ? (
                            <>
                              <EyeOff className="w-3 h-3" />
                              <span>Hide Preview</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3" />
                              <span>Preview Quote</span>
                            </>
                          )}
                        </button>
                      </div>

                      <input
                        id="bag-quick-note"
                        type="text"
                        value={quickNote}
                        onChange={(e) => setQuickNote(e.target.value)}
                        placeholder="e.g., Delivery in Pune, need ceramic finish..."
                        className="uiverse-input w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#234B35]/16 text-xs text-[#152E20] placeholder:text-[#82977A]"
                      />

                      {/* Collapsible Live WhatsApp Text Preview */}
                      <AnimatePresence initial={false}>
                        {showPreview && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-1.5 rounded-xl bg-white border border-[#234B35]/14 p-3 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#82977A]">
                                  Live WhatsApp Summary
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(liveBagMessage, 'live')}
                                  className="inline-flex items-center gap-1 text-[10px] font-bold text-[#234B35] hover:text-[#829B45]"
                                >
                                  {copiedKey === 'live' ? (
                                    <>
                                      <Check className="w-3 h-3 text-[#168A46]" />
                                      <span>Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="whitespace-pre-wrap font-sans text-[11px] text-[#152E20]/80 leading-relaxed max-h-36 overflow-y-auto">
                                {liveBagMessage}
                              </pre>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ==============================================================
                FOOTER DISPATCH ACTIONS (VISIBLE WHEN BAG HAS ITEMS)
            ============================================================== */}
            <AnimatePresence>
              {cartItems.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.28 }}
                  className="p-5 sm:p-6 bg-white/95 backdrop-blur-md border-t border-[#234B35]/14 space-y-3 shrink-0 shadow-[0_-10px_30px_rgba(21,46,32,0.06)]"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#82977A] block">
                        Total Selected Units
                      </span>
                      <p className="text-[11px] text-[#152E20]/65 mt-0.5">
                        Custom pricing &amp; bulk discounts shared on WhatsApp
                      </p>
                    </div>
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                      className="font-serif text-3xl font-bold text-[#152E20]"
                    >
                      {cartCount}
                    </motion.span>
                  </div>

                  {/* Primary Action: Fill Full Inquiry Form */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={proceedBagToInquiry}
                    className="uiverse-btn-primary group w-full px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold shadow-md"
                  >
                    <span>Fill Details &amp; Send via WhatsApp</span>
                    <span className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-[#D5A04B] transition-all duration-300 group-hover:translate-x-5 group-hover:text-[#152E20]" />
                      <ArrowRight className="w-4 h-4 text-[#152E20] absolute -translate-x-5 transition-all duration-300 group-hover:translate-x-0" />
                    </span>
                  </motion.button>

                  {/* Direct Instant WhatsApp Desks */}
                  <div className="grid grid-cols-1 gap-2 pt-0.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() =>
                        openDirectBagWhatsApp(CONTACT.wa1, CONTACT.phone1Display)
                      }
                      className="uiverse-btn-whatsapp w-full px-4 py-2.5 rounded-xl text-xs font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Direct WhatsApp ({CONTACT.phone1Display})</span>
                    </motion.button>

                    <div className="grid grid-cols-12 gap-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          openDirectBagWhatsApp(CONTACT.wa2, CONTACT.phone2Display)
                        }
                        className="col-span-9 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#F5F2E9] border border-[#168A46]/35 text-[#152E20] text-xs font-semibold hover:bg-[#168A46] hover:text-white hover:border-[#168A46] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span className="truncate">Desk 2 ({CONTACT.phone2Display})</span>
                      </motion.button>

                      <a
                        href={gmailDraftHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="col-span-3 inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-xl bg-[#F5F2E9] border border-[#234B35]/18 text-[#152E20] text-xs font-semibold hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
                        title={`Send Quote Bag via Gmail (${CONTACT.email})`}
                        aria-label="Send Quote Bag via Gmail"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#D5A04B]" />
                        <span className="hidden sm:inline">Mail</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}