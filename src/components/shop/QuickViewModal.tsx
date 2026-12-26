'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  MessageCircle,
  Mail,
  Phone,
  Sparkles,
  Leaf,
  Compass,
  ShieldCheck,
  Truck,
  Check,
  Share2,
  Sprout,
  Layers,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { CONTACT } from '@/data/contact';
import { buildWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';
import { useCart } from '@/context/CartContext';

type QuickTab = 'specs' | 'assurance';

const QUICK_QTY_PRESETS = [1, 5, 10, 25];

export function QuickViewModal() {
  const {
    quickViewItem,
    quickViewVariant,
    setQuickViewVariant,
    closeQuickView,
    addToBag,
    getCartQty,
    setCartOpen,
    clientType,
    jumpToContactWithSelection,
    showToast,
  } = useCart();

  const modalRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const [qty, setQty] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<QuickTab>('specs');
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Reset local modal controls whenever a new item is opened
  useEffect(() => {
    if (!quickViewItem) return;
    setQty(1);
    setActiveTab('specs');
    setJustAdded(false);
    setCopiedLink(false);
  }, [quickViewItem?.id]);

  // Body scroll lock + Escape key dismissal while modal is open
  useEffect(() => {
    if (!quickViewItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeQuickView();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [quickViewItem, closeQuickView]);

  // GSAP entrance sheen sweep & staggered spec items inside the modal
  useEffect(() => {
    if (!quickViewItem || !modalRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (sheenRef.current) {
        gsap.fromTo(
          sheenRef.current,
          { xPercent: -170, opacity: 0.5 },
          {
            xPercent: 280,
            opacity: 0,
            duration: 1.05,
            delay: 0.18,
            ease: 'power2.inOut',
          }
        );
      }

      gsap.from('.gs-qv-stagger', {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.055,
        delay: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, modalRef);

    return () => ctx.revert();
  }, [quickViewItem?.id]);

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const isProduct = quickViewItem?.type === 'product';
  const activeVariant =
    quickViewVariant || quickViewItem?.variants?.[0] || quickViewItem?.unit || '';
  const qtyInBag = quickViewItem ? getCartQty(quickViewItem.id) : 0;

  const buildQuickWhatsAppMessage = () => {
    if (!quickViewItem) return '';
    return buildWhatsAppMessage(
      {
        name:
          quickViewItem.type === 'product'
            ? 'Quick View Product Quote'
            : 'Quick View Service Quote',
        phone: 'Will share on chat',
        email: '',
        city: '',
        notes: `Quick-view quote request for ${quickViewItem.name}.`,
      },
      clientType,
      [quickViewItem.name],
      quickViewItem.type === 'product'
        ? [
            {
              id: quickViewItem.id,
              name: quickViewItem.name,
              variant: activeVariant,
              price: quickViewItem.price ?? null,
              image: quickViewItem.image,
              qty,
            },
          ]
        : []
    );
  };

  const handleAddToBag = () => {
    if (!quickViewItem || quickViewItem.type !== 'product') return;
    addToBag(quickViewItem, activeVariant, qty);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      closeQuickView();
    }, 620);
  };

  const handleDirectWhatsApp = () => {
    if (!quickViewItem) return;
    const message = buildQuickWhatsAppMessage();
    window.open(getWhatsAppUrl(CONTACT.wa1, message), '_blank', 'noopener,noreferrer');
    showToast(`Opening WhatsApp for ${quickViewItem.name}`);
  };

  const handleCopyItemLink = async () => {
    if (!quickViewItem || typeof window === 'undefined') return;
    try {
      const url = `${window.location.origin}/shop/${quickViewItem.slug}`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      showToast('Copied product link');
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Ignore silently if clipboard is unavailable
    }
  };

  const gmailHref = quickViewItem
    ? getGmailComposeUrl(
        CONTACT.email,
        `Quote Request: ${quickViewItem.name} (${activeVariant}) — Gardenscape Agritech`,
        buildQuickWhatsAppMessage()
      )
    : '#';

  const assurancePoints = isProduct
    ? [
        {
          icon: Sprout,
          title: 'Acclimatized Nursery Stock',
          desc: 'Root-stable, healthy specimens inspected prior to dispatch.',
        },
        {
          icon: Truck,
          title: 'Safe Retail & Bulk Delivery',
          desc: 'Cushioned packaging for single pieces or full site orders.',
        },
        {
          icon: ShieldCheck,
          title: 'Transparent Custom Quote',
          desc: 'Pricing & trade discounts shared directly via WhatsApp or Gmail.',
        },
      ]
    : [
        {
          icon: Compass,
          title: 'Site-Calibrated Planning',
          desc: 'Layouts tailored to sunlight corridors, drainage, and architecture.',
        },
        {
          icon: Layers,
          title: 'Single-Team Turnkey Build',
          desc: 'Design, sourcing, planting, and setup handled end-to-end.',
        },
        {
          icon: ShieldCheck,
          title: 'Optional Ongoing AMC Care',
          desc: 'Scheduled pruning, nutrition, and seasonal refreshes post-handover.',
        },
      ];

  return (
    <AnimatePresence>
      {quickViewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          {/* Blurred Deep-Forest Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-[#0E2016]/68 backdrop-blur-md"
          />

          {/* Spring-Animated Modal Shell */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, y: 26, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="gs-grain relative z-10 w-full max-w-4xl max-h-[92vh] bg-[#FAF8F2] rounded-[2rem] overflow-hidden shadow-[0_36px_95px_rgba(10,24,16,0.58)] border border-[#D5A04B]/40 grid grid-cols-1 md:grid-cols-12"
          >
            {/* ==============================================================
                LEFT COLUMN — FULL-BLEED PHOTOGRAPHY + AMBIENT OVERLAYS
            ============================================================== */}
            <div
              onMouseMove={handleSpotlightMove}
              className="group/qvimg md:col-span-5 relative min-h-[250px] sm:min-h-[300px] md:min-h-[520px] bg-[#152E20] overflow-hidden"
            >
              <SafeImage
                src={quickViewItem.image}
                alt={quickViewItem.name}
                className="w-full h-full object-cover scale-[1.01] group-hover/qvimg:scale-106 transition-transform duration-700 ease-out"
              />

              {/* Layered Editorial Vignette + Cursor Spotlight */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E2016]/88 via-[#152E20]/18 to-[#0E2016]/25" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/qvimg:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    'radial-gradient(360px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(213, 160, 75, 0.22), transparent 65%)',
                }}
              />

              {/* GSAP Diagonal Glass Sheen Sweep */}
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 -skew-x-24 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0"
              />

              {/* Top-Left Type Badge */}
              <span
                className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md border shadow-md ${
                  isProduct
                    ? 'bg-[#FAF8F2]/92 text-[#152E20] border-white/60'
                    : 'bg-[#152E20]/90 text-[#D5A04B] border-[#D5A04B]/45'
                }`}
              >
                {isProduct ? (
                  <Leaf className="w-3 h-3 text-[#829B45]" />
                ) : (
                  <Compass className="w-3 h-3 text-[#D5A04B]" />
                )}
                <span>{quickViewItem.badge}</span>
              </span>

              {/* Mobile Close Button (Top-Right over Image) */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={closeQuickView}
                className="md:hidden absolute top-4 right-4 z-20 w-9 h-9 rounded-xl bg-[#152E20]/80 backdrop-blur-md text-[#F5F2E9] hover:bg-[#D5A04B] hover:text-[#152E20] flex items-center justify-center transition-colors"
                aria-label="Close Quick View"
              >
                <X className="w-4 h-4" />
              </motion.button>

              {/* Bottom In-Image Glass Caption + Live In-Bag Badge */}
              <div className="absolute bottom-4 inset-x-4 z-10 space-y-2.5">
                {qtyInBag > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      closeQuickView();
                      setCartOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#829B45] hover:bg-[#6F873D] text-white text-[10px] font-bold uppercase tracking-wider shadow-md transition-colors"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>{qtyInBag} already in Bag • Open</span>
                  </button>
                )}

                <div className="p-3.5 rounded-2xl bg-[#152E20]/75 backdrop-blur-md border border-[#F5F2E9]/16 text-[#F5F2E9] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                      Selected Configuration
                    </p>
                    <p className="text-xs font-semibold truncate mt-0.5">
                      {activeVariant}
                      {isProduct && qty > 1 ? ` × ${qty}` : ''}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-[#D5A04B]/20 border border-[#D5A04B]/35 text-[10px] font-bold text-[#D5A04B] shrink-0">
                    Quote Only
                  </span>
                </div>
              </div>
            </div>

            {/* ==============================================================
                RIGHT COLUMN — CONFIGURATOR, TABBED SPECS & QUOTE ACTIONS
            ============================================================== */}
            <div className="md:col-span-7 p-5 sm:p-7 lg:p-8 flex flex-col justify-between overflow-y-auto max-h-[62vh] md:max-h-[90vh] space-y-5">
              <div className="space-y-4">
                {/* Top Eyebrow + Share + Desktop Close */}
                <div className="gs-qv-stagger flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#234B35]/8 border border-[#234B35]/14 text-[10px] font-bold uppercase tracking-[0.18em] text-[#234B35]">
                    <span className="uiverse-pulse-dot" />
                    <span>{quickViewItem.category}</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={handleCopyItemLink}
                      className="w-8 h-8 rounded-xl bg-white border border-[#234B35]/14 text-[#152E20] hover:border-[#234B35] flex items-center justify-center transition-colors"
                      aria-label="Copy offering link"
                      title="Copy Link"
                    >
                      {copiedLink ? (
                        <Check className="w-3.5 h-3.5 text-[#168A46]" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5 text-[#D5A04B]" />
                      )}
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      onClick={closeQuickView}
                      className="hidden md:flex w-8 h-8 rounded-xl bg-white border border-[#234B35]/14 text-[#152E20] hover:bg-[#152E20] hover:text-[#D5A04B] hover:border-[#152E20] items-center justify-center transition-colors"
                      aria-label="Close Quick View"
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Title, Quote Pill & Description */}
                <div className="gs-qv-stagger space-y-2">
                  <h3
                    id="quick-view-title"
                    className="font-serif text-3xl sm:text-[2.15rem] font-semibold text-[#152E20] leading-[1.08]"
                  >
                    {quickViewItem.name}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#D5A04B]/45 font-serif text-lg font-bold text-[#152E20]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D5A04B]" />
                      <span>{quickViewItem.priceLabel || 'Price on Request'}</span>
                    </span>
                    <span className="text-xs font-medium text-[#82977A]">
                      ({quickViewItem.unit})
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#152E20]/76 leading-relaxed pt-1">
                    {quickViewItem.description}
                  </p>
                </div>

                {/* Variant / Option Selector (Motion layoutId Spring Pills) */}
                {quickViewItem.variants && quickViewItem.variants.length > 0 && (
                  <div className="gs-qv-stagger space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#234B35]">
                      Select Option
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {quickViewItem.variants.map((v) => {
                        const isSelected = activeVariant === v;
                        return (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setQuickViewVariant(v)}
                            className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors overflow-hidden ${
                              isSelected
                                ? 'text-[#F5F2E9] border-[#234B35] shadow-xs'
                                : 'bg-white text-[#152E20] border-[#234B35]/15 hover:border-[#234B35]'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="qv-variant-pill"
                                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                className="absolute inset-0 bg-[#234B35]"
                              />
                            )}
                            <span className="relative z-10 inline-flex items-center gap-1.5">
                              {isSelected && <Check className="w-3 h-3 text-[#D5A04B]" />}
                              <span>{v}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Inline Quantity Stepper + Bulk Presets (Products Only) */}
                {isProduct && (
                  <div className="gs-qv-stagger p-3 rounded-2xl bg-white/85 border border-[#234B35]/12 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#234B35]">
                        Qty
                      </span>
                      <div className="inline-flex items-center rounded-xl border border-[#234B35]/18 bg-[#F5F2E9] p-0.5">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() => setQty((q) => Math.max(1, q - 1))}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[#152E20] hover:bg-white transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </motion.button>
                        <motion.span
                          key={qty}
                          initial={{ scale: 0.72, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                          className="min-w-[32px] text-center text-xs font-bold text-[#152E20]"
                        >
                          {qty}
                        </motion.span>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() => setQty((q) => q + 1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[#152E20] hover:bg-white transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </motion.button>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {QUICK_QTY_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setQty(preset)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                            qty === preset
                              ? 'bg-[#D5A04B] text-[#152E20] border-[#D5A04B]'
                              : 'bg-[#F5F2E9] text-[#234B35] border-[#234B35]/12 hover:border-[#234B35]'
                          }`}
                        >
                          ×{preset}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Compact Sliding Info Tabs (Specs vs Assurance) */}
                <div className="gs-qv-stagger space-y-2.5 pt-1">
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EBE6D8]/80 border border-[#234B35]/10">
                    {(
                      [
                        { id: 'specs', label: 'Key Specs' },
                        { id: 'assurance', label: isProduct ? 'Nursery & Delivery' : 'Execution Care' },
                      ] as const
                    ).map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`relative px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                            active ? 'text-[#F5F2E9]' : 'text-[#152E20]/75 hover:text-[#152E20]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="qv-info-tab"
                              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                              className="absolute inset-0 rounded-lg bg-[#152E20]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="min-h-[104px]">
                    <AnimatePresence mode="wait">
                      {activeTab === 'specs' ? (
                        <motion.ul
                          key="qv-specs"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22 }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#152E20]/85"
                        >
                          {quickViewItem.specs?.map((s) => (
                            <li
                              key={s}
                              className="flex items-start gap-2 p-2 rounded-xl bg-white/80 border border-[#234B35]/10"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#829B45] shrink-0 mt-0.5" />
                              <span className="leading-snug">{s}</span>
                            </li>
                          ))}
                        </motion.ul>
                      ) : (
                        <motion.div
                          key="qv-assurance"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22 }}
                          className="space-y-1.5"
                        >
                          {assurancePoints.map((pt) => {
                            const Icon = pt.icon;
                            return (
                              <div
                                key={pt.title}
                                className="flex items-start gap-2.5 p-2 rounded-xl bg-white/80 border border-[#234B35]/10"
                              >
                                <Icon className="w-3.5 h-3.5 text-[#D5A04B] shrink-0 mt-0.5" />
                                <div className="text-[11px] leading-snug">
                                  <span className="font-bold text-[#152E20]">{pt.title}: </span>
                                  <span className="text-[#152E20]/72">{pt.desc}</span>
                                </div>
                              </div>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* ==============================================================
                  ACTION FOOTER — BAG / QUOTE + DIRECT WHATSAPP + FULL DETAILS
              ============================================================== */}
              <div className="gs-qv-stagger pt-3 border-t border-[#234B35]/12 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {isProduct ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={handleAddToBag}
                      className="uiverse-btn-primary px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold shadow-md"
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-4 h-4 text-[#D5A04B]" />
                          <span>Added to Bag!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-[#D5A04B]" />
                          <span>Add {qty > 1 ? `(${qty}) ` : ''}to Bag</span>
                        </>
                      )}
                    </motion.button>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        closeQuickView();
                        jumpToContactWithSelection(quickViewItem.name);
                      }}
                      className="uiverse-btn-primary group px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold shadow-md"
                    >
                      <span>Request Custom Quote</span>
                      <ArrowRight className="w-4 h-4 text-[#D5A04B] transition-transform duration-300 group-hover:translate-x-1" />
                    </motion.button>
                  )}

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={handleDirectWhatsApp}
                    className="uiverse-btn-whatsapp px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Quote</span>
                  </motion.button>
                </div>

                {/* Bottom Row: Full PDP Link + Quick Gmail & Call Icons */}
                <div className="flex items-center gap-2">
                  <Link
                    href={`/shop/${quickViewItem.slug}`}
                    onClick={closeQuickView}
                    className="uiverse-btn-outline group flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold"
                  >
                    <span>View Full Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white border border-[#234B35]/16 text-[#152E20] hover:bg-[#152E20] hover:text-[#D5A04B] hover:border-[#152E20] flex items-center justify-center transition-colors shrink-0"
                    title={`Email Quote (${CONTACT.email})`}
                    aria-label="Send quote inquiry via Gmail"
                  >
                    <Mail className="w-4 h-4" />
                  </a>

                  <a
                    href={`tel:+91${CONTACT.phone1Raw}`}
                    className="w-10 h-10 rounded-xl bg-white border border-[#234B35]/16 text-[#152E20] hover:bg-[#152E20] hover:text-[#D5A04B] hover:border-[#152E20] flex items-center justify-center transition-colors shrink-0"
                    title={`Call ${CONTACT.phone1Display}`}
                    aria-label={`Call ${CONTACT.phone1Display}`}
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}