'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Eye,
  Plus,
  Minus,
  ChevronRight,
  ArrowUpRight,
  ShoppingBag,
  MessageCircle,
  Leaf,
  Compass,
  Sparkles,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';
import type { CatalogItem } from '@/types';

interface ProductCardProps {
  item: CatalogItem;
}

export function ProductCard({ item }: ProductCardProps) {
  const {
    getCartQty,
    addToBag,
    updateQty,
    openQuickView,
    jumpToContactWithSelection,
  } = useCart();

  const isProduct = item.type === 'product';
  const qtyInBag = getCartQty(item.id);

  const cardRef = useRef<HTMLElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const prevQtyRef = useRef<number>(qtyInBag);

  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Subtle 3D perspective spring tilt driven by cursor position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  // GSAP diagonal glass sheen sweep across the product photography on hover
  useEffect(() => {
    if (!isHovered || !sheenRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tween = gsap.fromTo(
      sheenRef.current,
      { xPercent: -160, opacity: 0.55 },
      {
        xPercent: 260,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.inOut',
        overwrite: 'auto',
      }
    );

    return () => {
      tween.kill();
    };
  }, [isHovered]);

  // Brief celebratory "Added" pulse whenever item quantity increases from 0
  useEffect(() => {
    if (qtyInBag > prevQtyRef.current) {
      setJustAdded(true);
      const timer = setTimeout(() => setJustAdded(false), 1100);
      prevQtyRef.current = qtyInBag;
      return () => clearTimeout(timer);
    }
    prevQtyRef.current = qtyInBag;
  }, [qtyInBag]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    mouseX.set(relX / rect.width - 0.5);
    mouseY.set(relY / rect.height - 0.5);

    e.currentTarget.style.setProperty('--mouse-x', `${relX}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${relY}px`);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleAddToBag = () => {
    if (item.type !== 'product') return;
    addToBag(item);
  };

  const directItemWhatsAppUrl = getWhatsAppUrl(
    CONTACT.wa1,
    `Hello Gardenscape Agritech! I would like a custom quote for "${item.name}" (${item.category}).`
  );

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.article
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`catalog-card uiverse-card group relative h-full bg-white/95 rounded-[1.75rem] overflow-hidden flex flex-col justify-between transition-shadow duration-500 ${
          qtyInBag > 0
            ? 'ring-2 ring-[#829B45]/60 shadow-[0_20px_48px_-18px_rgba(35,75,53,0.28)]'
            : 'shadow-[0_10px_30px_-16px_rgba(21,46,32,0.14)]'
        }`}
      >
        {/* Subtle Cursor-Tracking Warm Ivory/Ochre Surface Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(320px circle at var(--mouse-x, 50%) var(--mouse-y, 0%), rgba(213, 160, 75, 0.12), transparent 62%)',
          }}
        />

        {/* ================================================================
            TOP SECTION — FULL-BLEED PHOTOGRAPHY + FLOATING ACTION DOCK
        ================================================================ */}
        <div className="relative z-10 flex-1 flex flex-col">
          <div className="relative h-56 sm:h-60 overflow-hidden bg-[#152E20]/10">
            <Link href={`/shop/${item.slug}`} className="block w-full h-full">
              <SafeImage
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover scale-[1.01] group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </Link>

            {/* Editorial Bottom Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E2016]/70 via-[#0E2016]/10 to-[#0E2016]/20 opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

            {/* GSAP Diagonal Glass Sheen Sweep */}
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 -skew-x-24 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0"
            />

            {/* Top-Left Category / Type Badge */}
            <span
              className={`absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md border pointer-events-none shadow-sm ${
                isProduct
                  ? 'bg-[#FAF8F2]/92 text-[#152E20] border-white/60'
                  : 'bg-[#152E20]/90 text-[#D5A04B] border-[#D5A04B]/40'
              }`}
            >
              {isProduct ? (
                <Leaf className="w-3 h-3 text-[#829B45]" />
              ) : (
                <Compass className="w-3 h-3 text-[#D5A04B]" />
              )}
              <span>{item.badge}</span>
            </span>

            {/* Top-Right Quick-View Trigger Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => openQuickView(item)}
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-xl bg-[#FAF8F2]/92 backdrop-blur-md border border-white/60 text-[#152E20] flex items-center justify-center hover:bg-[#152E20] hover:text-[#D5A04B] hover:border-[#D5A04B]/40 transition-colors shadow-md"
              aria-label={`Quick view ${item.name}`}
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </motion.button>

            {/* Active "In Bag" Status Indicator Pill (Visible whenever qtyInBag > 0) */}
            <AnimatePresence>
              {qtyInBag > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.85 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#829B45] text-white text-[10px] font-bold uppercase tracking-wider shadow-md group-hover:opacity-0 transition-opacity duration-300"
                >
                  <ShoppingBag className="w-3 h-3" />
                  <span>{qtyInBag} in Bag</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Sliding Glassmorphic Hover Action Bar at Bottom of Photo */}
            <div className="absolute inset-x-3 bottom-3 z-20 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350 ease-out flex items-center justify-between gap-1.5 p-1.5 rounded-2xl bg-[#152E20]/82 backdrop-blur-md border border-[#F5F2E9]/18 shadow-xl">
              <button
                type="button"
                onClick={() => openQuickView(item)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl text-[11px] font-semibold text-[#F5F2E9] hover:bg-[#F5F2E9]/14 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>Quick View</span>
              </button>

              <span className="h-4 w-[1px] bg-[#F5F2E9]/18" aria-hidden="true" />

              <Link
                href={`/shop/${item.slug}`}
                className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-xl text-[11px] font-semibold text-[#F5F2E9] hover:bg-[#F5F2E9]/14 transition-colors"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]" />
              </Link>

              <a
                href={directItemWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-xl bg-[#168A46] hover:bg-[#1DA856] text-white flex items-center justify-center shrink-0 transition-colors"
                aria-label={`Ask about ${item.name} on WhatsApp`}
                title="Quick Ask on WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* ==============================================================
              MIDDLE SECTION — EDITORIAL TITLE, DESCRIPTION & MICRO-SPECS
          ============================================================== */}
          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div>
              {/* Category Eyebrow + Live Availability Pulse */}
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82977A] truncate">
                  {item.category}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#234B35]/80 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#829B45]" />
                  <span>{isProduct ? 'Nursery Ready' : 'Turnkey'}</span>
                </span>
              </div>

              {/* Serif Product Title with Editorial Hover Shift */}
              <Link href={`/shop/${item.slug}`} className="block group/title mt-1.5">
                <h3 className="font-serif text-[1.55rem] font-semibold text-[#152E20] leading-snug group-hover/title:text-[#234B35] transition-colors flex items-start justify-between gap-2">
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D5A04B] shrink-0 mt-1 opacity-0 -translate-x-1 transition-all duration-300 group-hover/title:opacity-100 group-hover/title:translate-x-0" />
                </h3>
              </Link>

              {/* Concise Editorial Description */}
              <p className="text-xs sm:text-[13px] text-[#152E20]/72 mt-2 leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>

            {/* Subtle Capability Tags */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F5F2E9] border border-[#234B35]/10 text-[10px] font-semibold text-[#234B35]">
                <ShieldCheck className="w-3 h-3 text-[#829B45]" />
                <span>{isProduct ? 'Retail & Wholesale' : 'End-to-End Execution'}</span>
              </span>
              {item.unit && (
                <span className="px-2.5 py-1 rounded-lg bg-[#FAF8F2] border border-[#234B35]/10 text-[10px] font-medium text-[#82977A] truncate max-w-[140px]">
                  {item.unit}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ================================================================
            FOOTER — QUOTE STATUS & MORPHING ADD-TO-BAG / STEPPER CONTROL
        ================================================================ */}
        <div className="relative z-10 px-5 pb-5 pt-3.5 bg-gradient-to-t from-[#FAF8F2]/90 to-transparent border-t border-[#234B35]/10 flex items-center justify-between gap-2.5">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#152E20] truncate">
              <Sparkles className="w-3.5 h-3.5 text-[#D5A04B] shrink-0" />
              <span className="truncate">{item.priceLabel || 'Price on Request'}</span>
            </p>
            <p className="text-[10px] font-medium text-[#82977A] mt-0.5 truncate">
              {isProduct ? 'Quote shared on WhatsApp' : 'Custom site estimate'}
            </p>
          </div>

          <div className="shrink-0">
            {isProduct ? (
              <AnimatePresence mode="wait" initial={false}>
                {qtyInBag > 0 ? (
                  <motion.div
                    key="qty-stepper"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 26 }}
                    className="inline-flex items-center rounded-xl bg-[#152E20] text-[#F5F2E9] p-1 shadow-md border border-[#D5A04B]/40"
                  >
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.84 }}
                      onClick={() => updateQty(item.id, -1)}
                      className="w-7 h-7 flex items-center justify-center hover:bg-white/15 rounded-lg transition-colors"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </motion.button>

                    <motion.span
                      key={qtyInBag}
                      initial={{ scale: 0.65, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 520, damping: 20 }}
                      className="min-w-[26px] text-center text-xs font-bold text-[#D5A04B]"
                    >
                      {qtyInBag}
                    </motion.span>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.84 }}
                      onClick={() => updateQty(item.id, 1)}
                      className="w-7 h-7 flex items-center justify-center hover:bg-white/15 rounded-lg transition-colors"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.button
                    key="add-to-bag"
                    type="button"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                    onClick={handleAddToBag}
                    className="uiverse-btn-primary px-3.5 py-2.5 rounded-xl text-xs font-semibold shadow-sm"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D5A04B]" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 text-[#D5A04B]" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            ) : (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => jumpToContactWithSelection(item.name)}
                className="uiverse-btn-outline group/quote px-3.5 py-2.5 rounded-xl text-xs font-semibold"
              >
                <span>Request Quote</span>
                <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/quote:translate-x-0.5" />
              </motion.button>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}