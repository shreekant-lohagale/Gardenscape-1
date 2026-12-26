'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ChevronRight,
  CheckCircle2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Plus,
  Minus,
  Expand,
  X,
  Sparkles,
  Leaf,
  Compass,
  ShieldCheck,
  Truck,
  Layers,
  Mail,
  Share2,
  Check,
  Phone,
  Sprout,
  Clock,
  PackageCheck,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { ProductCard } from '@/components/shop/ProductCard';
import { CONTACT } from '@/data/contact';
import { buildWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';
import { useCart } from '@/context/CartContext';
import type { CatalogItem } from '@/types';

interface ProductDetailClientProps {
  item: CatalogItem;
  relatedItems: CatalogItem[];
}

type DetailTabId = 'specs' | 'delivery' | 'wholesale';

const BULK_QTY_PRESETS = [1, 5, 10, 25, 50];

const PRODUCT_DELIVERY_POINTS = [
  {
    icon: Sprout,
    title: 'Nursery Acclimatization Check',
    detail: 'Every plant is inspected for root stability, foliage health, and pest-free soil before dispatch.',
  },
  {
    icon: PackageCheck,
    title: 'Protective Transit Packaging',
    detail: 'Breathable sleeves, stabilized root balls, and cushioned planter crating for damage-free arrival.',
  },
  {
    icon: Truck,
    title: 'Scheduled Delivery & Placement',
    detail: 'Coordinated doorstep or project-site drop-off with optional on-site repotting and soil setup.',
  },
];

const SERVICE_DELIVERY_POINTS = [
  {
    icon: Compass,
    title: 'Site Assessment & Zoning',
    detail: 'Sunlight mapping, drainage grading, and architectural layout calibrated to your property.',
  },
  {
    icon: Layers,
    title: 'Turnkey Hardscape & Softscape',
    detail: 'Single-team coordination covering civil preparation, irrigation, lighting conduits, and planting.',
  },
  {
    icon: Clock,
    title: 'Handover & Ongoing Care',
    detail: 'Structured stage sign-offs with optional seasonal Annual Maintenance Contracts (AMC).',
  },
];

const WHOLESALE_BENEFITS = [
  'Dedicated trade quotes for architects, builders, resorts, and commercial campuses',
  'Uniform batch sizing across bulk ornamental trees, hedges, and architectural planters',
  'Custom potting media ratios (washed low-EC cocopeat, organic manure, enriched loam)',
  'Direct scheduling via WhatsApp desks or studio email with zero upfront checkout friction',
];

export function ProductDetailClient({ item, relatedItems }: ProductDetailClientProps) {
  const {
    addToBag,
    getCartQty,
    setCartOpen,
    jumpToContactWithSelection,
    clientType,
    showToast,
  } = useCart();

  const isProduct = item.type === 'product';
  const specsList = item.specs ?? [];
  const qtyInBag = getCartQty(item.id);

  const pageRef = useRef<HTMLElement | null>(null);
  const imageFrameRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const [selectedVariant, setSelectedVariant] = useState<string>(
    item.variants?.[0] || item.unit
  );
  const [qty, setQty] = useState<number>(1);
  const [customNote, setCustomNote] = useState<string>('');
  const [activeTab, setActiveTab] = useState<DetailTabId>('specs');
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [isImageHovered, setIsImageHovered] = useState<boolean>(false);

  // 3D spring tilt for the architectural photo frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);

  // GSAP Entrance & ScrollTrigger Choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.gs-pdp-crumb', {
        y: -12,
        opacity: 0,
        duration: 0.55,
        clearProps: 'transform,opacity',
      })
        .from(
          '.gs-pdp-media',
          {
            y: 30,
            scale: 0.96,
            opacity: 0,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        .from(
          '.gs-pdp-title-line',
          {
            yPercent: 112,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.65'
        )
        .from(
          '.gs-pdp-stagger',
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
          '-=0.52'
        );

      gsap.from('.gs-pdp-banner', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-pdp-banner',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.gs-pdp-related-card', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gs-pdp-related-grid',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.to('.gs-pdp-bg-lines', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: pageRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, [item.id]);

  // GSAP diagonal glass sheen sweep when hovering the product hero photo
  useEffect(() => {
    if (!isImageHovered || !sheenRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tween = gsap.fromTo(
      sheenRef.current,
      { xPercent: -170, opacity: 0.55 },
      {
        xPercent: 280,
        opacity: 0,
        duration: 0.95,
        ease: 'power2.inOut',
        overwrite: 'auto',
      }
    );

    return () => {
      tween.kill();
    };
  }, [isImageHovered]);

  // Lightbox scroll lock & Escape handler
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen]);

  const handleImageMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = imageFrameRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleImageLeave = () => {
    setIsImageHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleAddToBag = () => {
    if (item.type !== 'product') return;
    addToBag(item, selectedVariant, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const buildDirectItemMessage = () => {
    const noteText = customNote.trim()
      ? `${customNote.trim()} (Requested from ${item.name} detail page)`
      : `Instant WhatsApp quote request from detail page for ${item.name}.`;

    return buildWhatsAppMessage(
      {
        name: item.type === 'product' ? 'Instant Product Quote' : 'Instant Service Quote',
        phone: 'Will share on chat',
        email: '',
        city: '',
        notes: noteText,
      },
      clientType,
      [item.name],
      item.type === 'product'
        ? [
            {
              id: item.id,
              name: item.name,
              variant: selectedVariant,
              price: item.price ?? null,
              image: item.image,
              qty,
            },
          ]
        : []
    );
  };

  const handleInstantWhatsAppOrder = (desk: 'primary' | 'secondary' = 'primary') => {
    const message = buildDirectItemMessage();
    const targetNumber = desk === 'secondary' ? CONTACT.wa2 : CONTACT.wa1;
    const deskLabel = desk === 'secondary' ? CONTACT.phone2Display : CONTACT.phone1Display;
    window.open(getWhatsAppUrl(targetNumber, message), '_blank', 'noopener,noreferrer');
    showToast(`Opening WhatsApp (${deskLabel}) for ${item.name}`);
  };

  const handleCopyShareLink = async () => {
    try {
      const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      showToast('Copied offering link');
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Ignore silently if clipboard is unavailable
    }
  };

  const gmailHref = getGmailComposeUrl(
    CONTACT.email,
    `Quote Request: ${item.name} (${selectedVariant}) — Gardenscape Agritech`,
    buildDirectItemMessage()
  );

  const infoTabs: { id: DetailTabId; label: string; count?: number }[] = [
    { id: 'specs', label: 'Specifications', count: specsList.length },
    { id: 'delivery', label: isProduct ? 'Delivery & Care' : 'Execution Flow' },
    { id: 'wholesale', label: 'Bulk & Trade' },
  ];

  const deliveryPoints = isProduct ? PRODUCT_DELIVERY_POINTS : SERVICE_DELIVERY_POINTS;

  return (
    <main
      ref={pageRef}
      className="gs-grain relative overflow-hidden py-8 sm:py-14 bg-[#F5F2E9]"
    >
      {/* Ambient Botanical Glow Orbs & Architectural Linework */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-20 w-[440px] h-[440px] rounded-full bg-[#829B45]/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 w-[480px] h-[480px] rounded-full bg-[#D5A04B]/12 blur-[130px]" />

        <svg
          className="gs-pdp-bg-lines absolute inset-0 w-full h-full opacity-[0.05] text-[#234B35]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 210 C 310 90, 620 350, 1020 190 C 1240 100, 1380 180, 1520 140"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 690 C 340 570, 660 800, 1080 640 C 1280 560, 1400 650, 1520 610"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <line x1="180" y1="0" x2="180" y2="900" stroke="currentColor" strokeDasharray="4 10" />
          <line x1="1260" y1="0" x2="1260" y2="900" stroke="currentColor" strokeDasharray="4 10" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================
            TOP BREADCRUMB BAR + BACK TO CATALOG & SHARE ACTIONS
        ================================================================ */}
        <div className="gs-pdp-crumb flex flex-wrap items-center justify-between gap-3 mb-7">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#82977A]"
          >
            <Link href="/" className="hover:text-[#152E20] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <Link href="/shop" className="hover:text-[#152E20] transition-colors">
              Shop &amp; Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-[#152E20] font-semibold">{item.name}</span>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#829B45]" />
              <span>All Offerings</span>
            </Link>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
              aria-label="Copy link to share"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#168A46]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#D5A04B]" />
                  <span>Share</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* ================================================================
            MAIN ARCHITECTURAL PRODUCT / SERVICE DETAIL SPLIT
        ================================================================ */}
        <div className="uiverse-card rounded-[2rem] bg-white/95 border border-[#234B35]/14 p-5 sm:p-8 lg:p-10 shadow-[0_24px_70px_-24px_rgba(21,46,32,0.18)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* ==============================================================
              LEFT COLUMN — 3D SPRING-TILTING PHOTO FRAME & ASSURANCE CARDS
          ============================================================== */}
          <div className="gs-pdp-media lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div
              ref={imageFrameRef}
              onMouseEnter={() => setIsImageHovered(true)}
              onMouseMove={handleImageMove}
              onMouseLeave={handleImageLeave}
              style={{ perspective: 1200 }}
              className="relative"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="p-2.5 rounded-[2rem] border border-[#D5A04B]/55 bg-gradient-to-b from-[#FAF8F2] to-[#EBE6D8]/80 shadow-xl"
              >
                <div
                  onClick={() => setLightboxOpen(true)}
                  className="group relative h-[340px] sm:h-[470px] rounded-[1.5rem] overflow-hidden bg-[#152E20] cursor-zoom-in"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-106 transition-transform duration-700 ease-out"
                  />

                  {/* Subtle Editorial Bottom Gradient */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E2016]/75 via-transparent to-[#0E2016]/15" />

                  {/* GSAP Diagonal Glass Sheen */}
                  <div
                    ref={sheenRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-28 -skew-x-24 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0"
                  />

                  {/* Top-Left Badge */}
                  <span
                    className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur-md border shadow-md ${
                      isProduct
                        ? 'bg-[#FAF8F2]/92 text-[#152E20] border-white/60'
                        : 'bg-[#152E20]/90 text-[#D5A04B] border-[#D5A04B]/45'
                    }`}
                  >
                    {isProduct ? (
                      <Leaf className="w-3.5 h-3.5 text-[#829B45]" />
                    ) : (
                      <Compass className="w-3.5 h-3.5 text-[#D5A04B]" />
                    )}
                    <span>{item.badge}</span>
                  </span>

                  {/* Top-Right Fullscreen Zoom Button */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxOpen(true);
                    }}
                    className="absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-[#FAF8F2]/90 backdrop-blur-md border border-white/60 text-[#152E20] hover:bg-[#152E20] hover:text-[#D5A04B] flex items-center justify-center shadow-md transition-colors"
                    aria-label={`Inspect ${item.name} fullscreen`}
                    title="View Fullscreen"
                  >
                    <Expand className="w-4 h-4" />
                  </motion.button>

                  {/* Bottom Photo Caption Strip */}
                  <div className="pointer-events-none absolute bottom-4 inset-x-4 z-10 flex items-end justify-between gap-3 text-[#F5F2E9]">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                        {item.category}
                      </p>
                      <p className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
                        {selectedVariant}
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#152E20]/75 backdrop-blur-md border border-[#F5F2E9]/20 text-[10px] font-semibold">
                      Click to Zoom
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 3 Micro-Assurance Badges Under Image */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-[#FAF8F2] border border-[#234B35]/12 text-center space-y-1">
                <ShieldCheck className="w-4 h-4 text-[#829B45] mx-auto" />
                <p className="text-[11px] font-bold text-[#152E20] leading-tight">
                  {isProduct ? 'Nursery Inspected' : 'Turnkey Quality'}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF8F2] border border-[#234B35]/12 text-center space-y-1">
                <Sparkles className="w-4 h-4 text-[#D5A04B] mx-auto" />
                <p className="text-[11px] font-bold text-[#152E20] leading-tight">
                  Custom Quote Only
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF8F2] border border-[#234B35]/12 text-center space-y-1">
                <Truck className="w-4 h-4 text-[#234B35] mx-auto" />
                <p className="text-[11px] font-bold text-[#152E20] leading-tight">
                  {isProduct ? 'Retail & Bulk' : 'Site Execution'}
                </p>
              </div>
            </div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN — DETAILS, CONFIGURATOR, ACTIONS & TABBED SPECS
          ============================================================== */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow, Editorial Title & Quote Pill */}
            <div className="space-y-3">
              <div className="gs-pdp-stagger flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#234B35]/8 border border-[#234B35]/14 text-[10px] font-bold uppercase tracking-[0.2em] text-[#234B35]">
                  <span className="uiverse-pulse-dot" />
                  <span>{item.category}</span>
                </span>

                {qtyInBag > 0 && (
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#829B45]/16 border border-[#829B45]/35 text-[11px] font-bold text-[#234B35] hover:bg-[#829B45] hover:text-white transition-colors"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>{qtyInBag} already in Bag • View</span>
                  </button>
                )}
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#152E20] leading-[1.04] tracking-tight">
                <span className="gs-reveal-mask block">
                  <span className="gs-pdp-title-line block">{item.name}</span>
                </span>
              </h1>

              {/* Quote Status Row (Zero Upfront Pricing) */}
              <div className="gs-pdp-stagger flex flex-wrap items-center gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FAF8F2] border border-[#D5A04B]/45 font-serif text-xl sm:text-2xl font-bold text-[#152E20]">
                  <Sparkles className="w-4 h-4 text-[#D5A04B]" />
                  <span>{item.priceLabel || 'Price on Request'}</span>
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#82977A]">
                  • {item.unit}
                </span>
              </div>
            </div>

            <p className="gs-pdp-stagger text-sm sm:text-base text-[#152E20]/78 leading-relaxed">
              {item.description}
            </p>

            {/* Variant Selector (Motion layoutId Spring Pills) */}
            {item.variants && item.variants.length > 0 && (
              <div className="gs-pdp-stagger space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#234B35]">
                    Select Option / Variant
                  </p>
                  <span className="text-xs font-semibold text-[#82977A]">{selectedVariant}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors overflow-hidden ${
                          active
                            ? 'text-[#F5F2E9] border-[#234B35] shadow-sm'
                            : 'bg-[#FAF8F2] text-[#152E20] border-[#234B35]/16 hover:border-[#234B35]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="pdp-variant-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                            className="absolute inset-0 bg-[#234B35]"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          {active && <Check className="w-3.5 h-3.5 text-[#D5A04B]" />}
                          <span>{variant}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Picker + Wholesale Bulk Presets (Products only) */}
            {isProduct && (
              <div className="gs-pdp-stagger p-4 rounded-2xl bg-[#FAF8F2] border border-[#234B35]/12 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#234B35] block">
                      Quantity Required
                    </span>
                    <span className="text-[11px] text-[#82977A]">
                      Retail single pieces or bulk project quantities
                    </span>
                  </div>

                  <div className="inline-flex items-center rounded-xl border border-[#234B35]/18 bg-white p-1 shadow-xs">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.86 }}
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-[#152E20] hover:bg-[#F5F2E9] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </motion.button>

                    <motion.span
                      key={qty}
                      initial={{ scale: 0.72, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                      className="min-w-[44px] text-center text-sm font-bold text-[#152E20]"
                    >
                      {qty}
                    </motion.span>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.86 }}
                      onClick={() => setQty((q) => q + 1)}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-[#152E20] hover:bg-[#F5F2E9] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Quick Bulk Preset Chips */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#234B35]/10">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#82977A] mr-1">
                    Quick Set:
                  </span>
                  {BULK_QTY_PRESETS.map((preset) => {
                    const isSelected = qty === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setQty(preset)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                          isSelected
                            ? 'bg-[#D5A04B] text-[#152E20] border-[#D5A04B]'
                            : 'bg-white text-[#234B35] border-[#234B35]/14 hover:border-[#234B35]'
                        }`}
                      >
                        {preset === 1 ? '1 Unit' : `${preset} Units`}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Custom Requirement Note for Direct Quote */}
            <div className="gs-pdp-stagger space-y-1.5">
              <label
                htmlFor="pdp-custom-note"
                className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#234B35]"
              >
                Optional Site / Delivery Note
              </label>
              <input
                id="pdp-custom-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder={
                  isProduct
                    ? 'e.g., Delivery city, preferred plant height, or pot color...'
                    : 'e.g., Approximate area in sq.ft, city, or preferred visit date...'
                }
                className="uiverse-input w-full px-4 py-3 rounded-xl bg-[#FAF8F2] border border-[#234B35]/16 text-xs sm:text-sm text-[#152E20] placeholder:text-[#82977A]"
              />
            </div>

            {/* Primary Action Buttons Cluster */}
            <div className="gs-pdp-stagger space-y-3 pt-1">
              {isProduct ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAddToBag}
                    className="uiverse-btn-primary px-6 py-4 rounded-xl text-sm font-semibold shadow-md"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4 text-[#D5A04B]" />
                        <span>Added to Inquiry Bag!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-[#D5A04B]" />
                        <span>Add {qty > 1 ? `(${qty}) ` : ''}to Inquiry Bag</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleInstantWhatsAppOrder('primary')}
                    className="uiverse-btn-whatsapp px-6 py-4 rounded-xl text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Quote Now</span>
                  </motion.button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => jumpToContactWithSelection(item.name)}
                    className="uiverse-btn-primary group px-6 py-4 rounded-xl text-sm font-semibold shadow-md"
                  >
                    <span>Request Site Quote</span>
                    <ArrowRight className="w-4 h-4 text-[#D5A04B] transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleInstantWhatsAppOrder('primary')}
                    className="uiverse-btn-whatsapp px-6 py-4 rounded-xl text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Discuss on WhatsApp</span>
                  </motion.button>
                </div>
              )}

              {/* Secondary Direct Channels Bar (Desk 2 + Call + Gmail) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleInstantWhatsAppOrder('secondary')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAF8F2] border border-[#168A46]/30 text-[11px] font-semibold text-[#152E20] hover:bg-[#168A46] hover:text-white hover:border-[#168A46] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Desk 2 WhatsApp</span>
                </button>

                <a
                  href={`tel:+91${CONTACT.phone1Raw}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAF8F2] border border-[#234B35]/16 text-[11px] font-semibold text-[#152E20] hover:border-[#234B35] hover:bg-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
                  <span>Call {CONTACT.phone1Raw}</span>
                </a>

                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAF8F2] border border-[#234B35]/16 text-[11px] font-semibold text-[#152E20] hover:border-[#234B35] hover:bg-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D5A04B]" />
                  <span>Email Quote</span>
                </a>
              </div>
            </div>

            {/* ==============================================================
                TABBED SPECIFICATIONS, DELIVERY & WHOLESALE PANEL
            ============================================================== */}
            <div className="gs-pdp-stagger pt-5 border-t border-[#234B35]/12 space-y-4">
              {/* Sliding Tab Switcher */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[#EBE6D8]/80 border border-[#234B35]/10"
                role="tablist"
                aria-label="Product specifications and service details"
              >
                {infoTabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                        active
                          ? 'text-[#F5F2E9]'
                          : 'text-[#152E20]/75 hover:text-[#152E20]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="pdp-info-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#152E20] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                      {typeof tab.count === 'number' && (
                        <span
                          className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full ${
                            active
                              ? 'bg-[#D5A04B] text-[#152E20] font-bold'
                              : 'bg-[#234B35]/10 text-[#234B35]'
                          }`}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Animated Tab Content */}
              <div className="min-h-[168px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'specs' && (
                    <motion.ul
                      key="tab-specs"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                    >
                      {specsList.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF8F2] border border-[#234B35]/10 text-xs sm:text-sm text-[#152E20]/88"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#829B45] shrink-0 mt-0.5" />
                          <span className="leading-snug">{spec}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}

                  {activeTab === 'delivery' && (
                    <motion.div
                      key="tab-delivery"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-2.5"
                    >
                      {deliveryPoints.map((point) => {
                        const Icon = point.icon;
                        return (
                          <div
                            key={point.title}
                            className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF8F2] border border-[#234B35]/10"
                          >
                            <div className="w-8 h-8 rounded-lg bg-[#234B35]/10 text-[#234B35] flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs sm:text-sm font-bold text-[#152E20]">
                                {point.title}
                              </p>
                              <p className="text-xs text-[#152E20]/72 mt-0.5 leading-relaxed">
                                {point.detail}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}

                  {activeTab === 'wholesale' && (
                    <motion.div
                      key="tab-wholesale"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#234B35]/12 space-y-2.5"
                    >
                      {WHOLESALE_BENEFITS.map((benefit) => (
                        <div
                          key={benefit}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#152E20]/85"
                        >
                          <Sparkles className="w-4 h-4 text-[#D5A04B] shrink-0 mt-0.5" />
                          <span className="leading-snug">{benefit}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            DARK FOREST TURNKEY & BULK CONSULTATION SPOTLIGHT STRIP
        ================================================================ */}
        <div
          onMouseMove={handleSpotlightMove}
          className="gs-pdp-banner uiverse-card-dark mt-10 sm:mt-12 rounded-[1.85rem] p-6 sm:p-8 text-[#F5F2E9] shadow-xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                <Compass className="w-3.5 h-3.5" />
                <span>Need Architectural Guidance?</span>
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-tight">
                Pair {item.name} With Complete Site Planning &amp; Execution
              </h2>
              <p className="text-xs sm:text-sm text-[#F5F2E9]/74">
                Share site photos or drawings on WhatsApp—our landscape team will recommend ideal
                sizing, vessel finishes, and soil mixes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => jumpToContactWithSelection(item.name)}
                className="uiverse-btn-primary px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-[#D5A04B]/45"
              >
                <span>Open Project Form</span>
                <ArrowUpRight className="w-4 h-4 text-[#D5A04B]" />
              </button>
              <button
                type="button"
                onClick={() => handleInstantWhatsAppOrder('primary')}
                className="uiverse-btn-whatsapp px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Specialist</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================
            RELATED OFFERINGS GRID
        ================================================================ */}
        {relatedItems.length > 0 && (
          <section className="mt-16 sm:mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#829B45] mb-1.5">
                  You May Also Need
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20]">
                  Related <span className="italic font-medium gs-text-shimmer pr-1">Offerings</span>
                </h2>
              </div>

              <Link
                href="/shop"
                className="uiverse-btn-outline px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold w-fit"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="gs-pdp-related-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedItems.map((rel) => (
                <div key={rel.id} className="gs-pdp-related-card h-full">
                  <ProductCard item={rel} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ====================================================================
          FULLSCREEN IMAGE INSPECTION LIGHTBOX (MOTION ANIMATEPRESENCE)
      ==================================================================== */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#0E2016]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen image of ${item.name}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[2rem] overflow-hidden bg-[#152E20] border border-[#D5A04B]/40 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-[#152E20]/80 backdrop-blur-md text-[#F5F2E9] hover:bg-[#D5A04B] hover:text-[#152E20] flex items-center justify-center transition-colors"
                aria-label="Close fullscreen preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-[65vh] sm:h-[74vh] w-full">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0E2016]/90 via-[#0E2016]/45 to-transparent text-[#F5F2E9] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                      {item.category} • {selectedVariant}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5">
                      {item.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    className="px-4 py-2 rounded-xl bg-[#FAF8F2]/15 hover:bg-[#D5A04B] hover:text-[#152E20] text-xs font-bold transition-colors"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}