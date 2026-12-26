'use client';

import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import {
  CheckCircle2,
  ShoppingBag,
  MessageCircle,
  Check,
  Sparkles,
  X,
  ArrowUpRight,
  Trash2,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

type ToastVariant = 'whatsapp' | 'bag' | 'removed' | 'clipboard' | 'default';

interface ToastMeta {
  variant: ToastVariant;
  eyebrow: string;
  accentBg: string;
  accentText: string;
  barGradient: string;
  showBagAction: boolean;
}

function classifyToast(message: string): ToastMeta {
  const lower = message.toLowerCase();

  if (lower.includes('whatsapp')) {
    return {
      variant: 'whatsapp',
      eyebrow: 'WhatsApp Desk',
      accentBg: 'bg-[#25D366]/20 border-[#25D366]/40',
      accentText: 'text-[#6EE79A]',
      barGradient: 'from-[#168A46] via-[#25D366] to-[#D5A04B]',
      showBagAction: false,
    };
  }

  if (lower.includes('removed') || lower.includes('cleared')) {
    return {
      variant: 'removed',
      eyebrow: 'Inquiry Bag Updated',
      accentBg: 'bg-[#D5A04B]/18 border-[#D5A04B]/40',
      accentText: 'text-[#D5A04B]',
      barGradient: 'from-[#82977A] via-[#D5A04B] to-[#C86E2D]',
      showBagAction: false,
    };
  }

  if (
    lower.includes('bag') ||
    lower.includes('added') ||
    lower.includes('quantity') ||
    lower.includes('quote')
  ) {
    return {
      variant: 'bag',
      eyebrow: 'Inquiry Bag',
      accentBg: 'bg-[#829B45]/22 border-[#829B45]/45',
      accentText: 'text-[#B6D984]',
      barGradient: 'from-[#829B45] via-[#D5A04B] to-[#F5F2E9]',
      showBagAction: true,
    };
  }

  if (lower.includes('copied') || lower.includes('copy')) {
    return {
      variant: 'clipboard',
      eyebrow: 'Copied to Clipboard',
      accentBg: 'bg-[#D5A04B]/20 border-[#D5A04B]/45',
      accentText: 'text-[#D5A04B]',
      barGradient: 'from-[#D5A04B] via-[#829B45] to-[#F5F2E9]',
      showBagAction: false,
    };
  }

  return {
    variant: 'default',
    eyebrow: 'Gardenscape Studio',
    accentBg: 'bg-[#D5A04B]/18 border-[#D5A04B]/40',
    accentText: 'text-[#D5A04B]',
    barGradient: 'from-[#234B35] via-[#829B45] to-[#D5A04B]',
    showBagAction: false,
  };
}

export function Toast() {
  const { toastMsg, cartCount, setCartOpen } = useCart();

  const sheenRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);

  const [dismissedMsg, setDismissedMsg] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Reset local dismissal whenever a new toast message arrives or clears
  useEffect(() => {
    setDismissedMsg(null);
    setIsHovered(false);
  }, [toastMsg]);

  const visibleMessage =
    toastMsg && toastMsg !== dismissedMsg ? toastMsg : null;

  const meta = useMemo(
    () => (visibleMessage ? classifyToast(visibleMessage) : null),
    [visibleMessage]
  );

  // GSAP entrance glass sheen + depleting golden-olive countdown bar
  useEffect(() => {
    if (!visibleMessage) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let sheenTween: gsap.core.Tween | null = null;
    if (sheenRef.current) {
      sheenTween = gsap.fromTo(
        sheenRef.current,
        { xPercent: -170, opacity: 0.55 },
        {
          xPercent: 280,
          opacity: 0,
          duration: 0.95,
          delay: 0.1,
          ease: 'power2.inOut',
        }
      );
    }

    if (progressRef.current) {
      gsap.set(progressRef.current, { scaleX: 1, transformOrigin: 'left center' });
      progressTweenRef.current = gsap.to(progressRef.current, {
        scaleX: 0,
        duration: 2.8,
        ease: 'none',
      });
    }

    return () => {
      sheenTween?.kill();
      progressTweenRef.current?.kill();
    };
  }, [visibleMessage]);

  // Pause visual progress bar while user hovers over the toast
  useEffect(() => {
    if (!progressTweenRef.current) return;
    if (isHovered) {
      progressTweenRef.current.pause();
    } else {
      progressTweenRef.current.play();
    }
  }, [isHovered]);

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleDismiss = () => {
    if (toastMsg) setDismissedMsg(toastMsg);
  };

  const handleDragEnd = (
    _event: globalThis.MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x > 65 || info.velocity.x > 300) {
      handleDismiss();
    }
  };

  const renderLeadingIcon = (variant: ToastVariant) => {
    switch (variant) {
      case 'whatsapp':
        return <MessageCircle className="w-4 h-4" />;
      case 'bag':
        return <ShoppingBag className="w-4 h-4" />;
      case 'removed':
        return <Trash2 className="w-4 h-4" />;
      case 'clipboard':
        return <Check className="w-4 h-4" />;
      default:
        return <CheckCircle2 className="w-4 h-4" />;
    }
  };

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-20 right-3 sm:bottom-22 sm:right-5 z-50 flex justify-end max-w-[calc(100vw-1.5rem)]"
    >
      <AnimatePresence mode="wait">
        {visibleMessage && meta && (
          <motion.div
            key={visibleMessage}
            role="status"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 140 }}
            dragElastic={{ left: 0.05, right: 0.45 }}
            onDragEnd={handleDragEnd}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseMove={handleSpotlightMove}
            className="gs-grain group/toast pointer-events-auto relative overflow-hidden w-full sm:w-auto sm:min-w-[300px] sm:max-w-[400px] rounded-2xl gs-glass-dark text-[#F5F2E9] border border-[#D5A04B]/45 shadow-[0_22px_55px_-12px_rgba(10,24,16,0.58)] cursor-grab active:cursor-grabbing"
          >
            {/* Cursor-Tracking Warm Ochre Radial Spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover/toast:opacity-100 transition-opacity duration-400"
              style={{
                background:
                  'radial-gradient(220px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(213, 160, 75, 0.22), transparent 65%)',
              }}
            />

            {/* GSAP Diagonal Glass Sheen Sweep */}
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-20 -skew-x-24 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0"
            />

            {/* Main Toast Content */}
            <div className="relative z-10 px-4 py-3.5 flex items-center gap-3">
              {/* Spring-Animated Contextual Icon Emblem */}
              <motion.div
                initial={{ scale: 0.5, rotate: -14 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 480, damping: 20, delay: 0.04 }}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${meta.accentBg} ${meta.accentText}`}
              >
                {renderLeadingIcon(meta.variant)}
              </motion.div>

              {/* Eyebrow + Message */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-2.5 h-2.5 text-[#D5A04B] shrink-0" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D5A04B] truncate">
                    {meta.eyebrow}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] font-semibold text-[#F5F2E9] leading-snug mt-0.5 break-words">
                  {visibleMessage}
                </p>
              </div>

              {/* Contextual Quick Action: Open Inquiry Bag */}
              {meta.showBagAction && cartCount > 0 && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    handleDismiss();
                    setCartOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#D5A04B] hover:bg-[#E5B45F] text-[#152E20] text-[11px] font-bold transition-colors shrink-0 shadow-xs"
                >
                  <span>Bag ({cartCount})</span>
                  <ArrowUpRight className="w-3 h-3" />
                </motion.button>
              )}

              {/* Tactile Dismiss Button */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={handleDismiss}
                className="w-7 h-7 rounded-lg bg-[#F5F2E9]/8 hover:bg-[#F5F2E9]/18 text-[#F5F2E9]/75 hover:text-white flex items-center justify-center transition-colors shrink-0"
                aria-label="Dismiss notification"
                title="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </motion.button>
            </div>

            {/* Bottom Depleting GSAP Countdown Hairline */}
            <div className="relative z-10 h-[2.5px] w-full bg-[#F5F2E9]/10 overflow-hidden">
              <div
                ref={progressRef}
                className={`h-full w-full bg-gradient-to-r ${meta.barGradient}`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}