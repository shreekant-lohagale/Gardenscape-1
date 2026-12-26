'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, RefreshCw, Sparkles } from 'lucide-react';

export interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Prioritize loading for above-the-fold hero imagery */
  priority?: boolean;
  /** Custom responsive sizes attribute */
  sizes?: string;
  /** Show botanical shimmer skeleton while image loads (default: true) */
  showShimmer?: boolean;
  /** Smooth blur-to-sharp Motion reveal once loaded (default: true) */
  enableReveal?: boolean;
  /** Enable optional GSAP diagonal glass sheen on hover (default: false) */
  enableSheen?: boolean;
  /** Show interactive Retry button on full-sized error fallback (default: true) */
  allowRetry?: boolean;
  /** Optional editorial caption overlay pill */
  caption?: string;
}

const IMAGE_CLASS_PATTERN =
  /^(?:(?:[a-z0-9-]+:)*)(?:object-|grayscale|contrast-|brightness-|saturate-|sepia|blur-|invert|hue-rotate-|mix-blend-|opacity-|scale-|rotate-|translate-|skew-|origin-|transition|duration-|ease-|delay-)/;

const POSITION_CLASS_PATTERN = /\b(?:absolute|fixed|sticky|relative)\b/;

function splitImageClasses(className: string) {
  const tokens = className.trim().split(/\s+/).filter(Boolean);
  const wrapperTokens: string[] = [];
  const imgTokens: string[] = [];

  for (const token of tokens) {
    if (IMAGE_CLASS_PATTERN.test(token)) {
      imgTokens.push(token);
    } else {
      wrapperTokens.push(token);
    }
  }

  const wrapperClassRaw = wrapperTokens.join(' ');
  const hasPosition = POSITION_CLASS_PATTERN.test(wrapperClassRaw);

  return {
    wrapperClass: `${hasPosition ? '' : 'relative'} ${wrapperClassRaw}`.trim(),
    imgClass: imgTokens.join(' '),
  };
}

function buildRetrySrc(src: string, attempt: number): string {
  if (!src || attempt === 0) return src;
  if (src.startsWith('data:') || src.startsWith('blob:')) return src;
  const separator = src.includes('?') ? '&' : '?';
  return `${src}${separator}gs_retry=${attempt}`;
}

export function SafeImage({
  src,
  alt,
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  showShimmer = true,
  enableReveal = true,
  enableSheen = false,
  allowRetry = true,
  caption,
}: SafeImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const fallbackRef = useRef<HTMLDivElement | null>(null);

  const [failed, setFailed] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState<number>(0);
  const [isCompact, setIsCompact] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const { wrapperClass, imgClass } = useMemo(
    () => splitImageClasses(className),
    [className]
  );

  const resolvedSrc = useMemo(
    () => buildRetrySrc(src, retryCount),
    [src, retryCount]
  );

  // Reset image status cleanly whenever `src` changes (e.g., ProcessSection / QuickViewModal)
  useEffect(() => {
    setFailed(false);
    setLoaded(false);
    setRetryCount(0);
  }, [src]);

  // Immediately reveal browser-cached images whose onLoad may already have fired
  useEffect(() => {
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [resolvedSrc]);

  // Auto-detect small thumbnail containers so fallback layout stays clean and never overflows
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;

    const checkSize = () => {
      const rect = node.getBoundingClientRect();
      setIsCompact(rect.width < 150 || rect.height < 130);
    };

    checkSize();
    const observer = new ResizeObserver(checkSize);
    observer.observe(node);

    return () => observer.disconnect();
  }, [failed]);

  // Subtle GSAP ambient float on the botanical fallback crest
  useEffect(() => {
    if (!failed && src) return;
    if (!fallbackRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.gs-fallback-leaf', {
        y: -5,
        rotation: 4,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, fallbackRef);

    return () => ctx.revert();
  }, [failed, src]);

  // Optional GSAP diagonal glass sheen sweep on hover
  useEffect(() => {
    if (!enableSheen || !isHovered || !sheenRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tween = gsap.fromTo(
      sheenRef.current,
      { xPercent: -170, opacity: 0.55 },
      {
        xPercent: 270,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.inOut',
        overwrite: 'auto',
      }
    );

    return () => {
      tween.kill();
    };
  }, [enableSheen, isHovered]);

  const handleRetry = () => {
    setFailed(false);
    setLoaded(false);
    setRetryCount((prev) => prev + 1);
  };

  // ========================================================================
  // ARCHITECTURAL BOTANICAL FALLBACK (AUTO-COMPACT FOR SMALL THUMBNAILS)
  // ========================================================================
  if (failed || !src) {
    return (
      <div
        ref={(el) => {
          containerRef.current = el;
          fallbackRef.current = el;
        }}
        className={`gs-grain overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-[#152E20] via-[#234B35] to-[#1A3A27] text-[#F5F2E9]/90 text-center select-none ${
          isCompact ? 'p-2' : 'p-6'
        } ${wrapperClass}`}
        role="img"
        aria-label={alt}
      >
        {/* Subtle Topographic Botanical Linework */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.1] text-[#F5F2E9]"
          viewBox="0 0 400 300"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-20 80 C 90 30, 180 140, 300 70 C 350 40, 390 85, 430 60"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-20 220 C 100 170, 210 270, 330 200 C 370 175, 400 215, 430 195"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="150"
            r="95"
            stroke="#D5A04B"
            strokeWidth="0.9"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Warm Ambient Center Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-36 h-36 rounded-full bg-[#D5A04B]/16 blur-2xl"
        />

        {isCompact ? (
          /* Compact Thumbnail Fallback */
          <div className="relative z-10 flex items-center justify-center">
            <Leaf className="gs-fallback-leaf w-5 h-5 text-[#D5A04B] opacity-90" />
          </div>
        ) : (
          /* Rich Editorial Architectural Fallback */
          <div className="relative z-10 flex flex-col items-center max-w-[260px] space-y-2.5">
            <div className="w-12 h-14 rounded-t-full rounded-b-xl bg-[#F5F2E9]/10 border border-[#D5A04B]/45 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <Leaf className="gs-fallback-leaf w-6 h-6 text-[#D5A04B]" />
            </div>

            <div className="space-y-1">
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#D5A04B]">
                Gardenscape Agritech
              </p>
              <span className="font-serif text-base sm:text-lg font-medium tracking-wide text-[#F5F2E9] line-clamp-2 block leading-snug">
                {alt}
              </span>
            </div>

            {allowRetry && src && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRetry();
                }}
                className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F2E9]/12 hover:bg-[#D5A04B] text-[#F5F2E9] hover:text-[#152E20] border border-[#F5F2E9]/20 hover:border-[#D5A04B] text-[11px] font-semibold transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reload Image</span>
              </motion.button>
            )}
          </div>
        )}
      </div>
    );
  }

  // ========================================================================
  // MAIN ENHANCED IMAGE WITH BOTANICAL SHIMMER & MOTION REVEAL
  // ========================================================================
  return (
    <div
      ref={containerRef}
      onMouseEnter={enableSheen ? () => setIsHovered(true) : undefined}
      onMouseLeave={enableSheen ? () => setIsHovered(false) : undefined}
      className={`overflow-hidden ${wrapperClass}`}
    >
      {/* Uiverse-Inspired Botanical Skeleton Shimmer Overlay */}
      <AnimatePresence>
        {showShimmer && !loaded && (
          <motion.div
            key="gs-img-shimmer"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-[#1A3A27]/90 via-[#234B35]/85 to-[#152E20]/90 flex items-center justify-center overflow-hidden"
          >
            {/* Animated Diagonal Light Wave */}
            <motion.div
              initial={{ x: '-120%' }}
              animate={{ x: '220%' }}
              transition={{
                duration: 1.55,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-y-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-[#F5F2E9]/18 to-transparent"
            />

            {!isCompact && (
              <motion.div
                animate={{ scale: [0.94, 1.06, 0.94], opacity: [0.45, 0.85, 0.45] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-10 h-10 rounded-full bg-[#F5F2E9]/8 border border-[#D5A04B]/30 flex items-center justify-center"
              >
                <Leaf className="w-4 h-4 text-[#D5A04B]" />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Motion Blur-to-Crisp Image Layer */}
      <motion.div
        initial={enableReveal ? { opacity: 0, scale: 1.03 } : false}
        animate={
          enableReveal
            ? {
                opacity: loaded ? 1 : 0,
                scale: loaded ? 1 : 1.03,
              }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full"
      >
        <Image
          ref={imgRef}
          src={resolvedSrc}
          alt={alt}
          width={1200}
          height={800}
          sizes={sizes}
          priority={priority}
          unoptimized
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full ${imgClass || 'object-cover'}`}
        />
      </motion.div>

      {/* Optional GSAP Diagonal Hover Sheen */}
      {enableSheen && (
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24 -skew-x-24 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0"
        />
      )}

      {/* Optional Glassmorphic Editorial Caption Pill */}
      {caption && loaded && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#152E20]/75 backdrop-blur-md border border-[#F5F2E9]/18 text-[10px] font-semibold text-[#F5F2E9] shadow-md"
        >
          <Sparkles className="w-3 h-3 text-[#D5A04B]" />
          <span>{caption}</span>
        </motion.div>
      )}
    </div>
  );
}