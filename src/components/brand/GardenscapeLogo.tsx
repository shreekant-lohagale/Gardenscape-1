'use client';

import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';

export interface GardenscapeLogoProps {
  variant?: 'full' | 'horizontal' | 'mark';
  theme?: 'light' | 'dark';
  className?: string;
  /** Enable initial GSAP SVG draw-in & sprout bloom animation (default: true) */
  animated?: boolean;
  /** Enable tactile hover bloom, sun rise & glass sheen sweep (default: true) */
  interactive?: boolean;
  /** Optional subtitle tagline below the full vertical lockup */
  showTagline?: boolean;
}

export function GardenscapeLogo({
  variant = 'full',
  theme = 'light',
  className = '',
  animated = true,
  interactive = true,
  showTagline = false,
}: GardenscapeLogoProps) {
  const isDark = theme === 'dark';
  const strokeColor = isDark ? '#F5F2E9' : '#152E20';
  const textColor = isDark ? '#F5F2E9' : '#152E20';
  const subTextColor = isDark ? '#D7E0D5' : '#234B35';
  const accentGold = '#D5A04B';

  const rawId = useId().replace(/:/g, '');
  const clipId = `gs-arch-clip-${rawId}`;
  const skyGradId = `gs-sky-grad-${rawId}`;
  const sunGradId = `gs-sun-grad-${rawId}`;
  const sheenGradId = `gs-sheen-grad-${rawId}`;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const archPathRef = useRef<SVGPathElement | null>(null);
  const sheenRef = useRef<SVGRectElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // GSAP initial entrance choreography (draw arch + sun rise + hills + sprouting plant)
  useEffect(() => {
    if (!animated || !rootRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Draw the outer architectural arch frame
      if (archPathRef.current) {
        const pathLength = archPathRef.current.getTotalLength();
        gsap.set(archPathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
        tl.to(archPathRef.current, {
          strokeDashoffset: 0,
          duration: 0.95,
          ease: 'power2.inOut',
        });
      }

      // 2. Golden sun rises softly behind the rolling hills
      tl.from(
        '.gs-logo-sun',
        {
          y: 26,
          scale: 0.72,
          opacity: 0,
          transformOrigin: '100px 108px',
          duration: 0.75,
        },
        '-=0.68'
      )
        // 3. Architecture & cypress silhouettes rise into place
        .from(
          '.gs-logo-horizon',
          {
            y: 12,
            opacity: 0,
            stagger: 0.08,
            duration: 0.55,
          },
          '-=0.52'
        )
        // 4. Rolling contours & perspective rows settle smoothly
        .from(
          '.gs-logo-terrain',
          {
            y: 14,
            opacity: 0,
            stagger: 0.06,
            duration: 0.55,
          },
          '-=0.48'
        )
        // 5. Central stem grows upward & leaves unfurl organically
        .from(
          '.gs-logo-sprout',
          {
            scaleY: 0,
            opacity: 0,
            transformOrigin: '100px 171px',
            duration: 0.65,
            ease: 'back.out(1.4)',
          },
          '-=0.38'
        )
        .from(
          '.gs-logo-leaf-left',
          {
            scale: 0,
            rotation: -18,
            transformOrigin: '99px 109px',
            duration: 0.55,
            ease: 'back.out(1.8)',
          },
          '-=0.35'
        )
        .from(
          '.gs-logo-leaf-right',
          {
            scale: 0,
            rotation: 18,
            transformOrigin: '102px 106px',
            duration: 0.55,
            ease: 'back.out(1.8)',
          },
          '-=0.42'
        );

      // Subtle living sun-aura breath loop
      gsap.to('.gs-logo-sun-halo', {
        scale: 1.14,
        opacity: 0.36,
        transformOrigin: '100px 108px',
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [animated]);

  // Interactive GSAP hover micro-choreography: sun glow lift, gentle leaf sway & diagonal glass sheen
  useEffect(() => {
    if (!interactive || !rootRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (isHovered) {
        gsap.to('.gs-logo-sun', {
          y: -5,
          scale: 1.06,
          transformOrigin: '100px 108px',
          duration: 0.45,
          ease: 'power2.out',
        });
        gsap.to('.gs-logo-leaf-left', {
          rotation: -6,
          transformOrigin: '99px 109px',
          duration: 0.45,
          ease: 'back.out(2)',
        });
        gsap.to('.gs-logo-leaf-right', {
          rotation: 6,
          transformOrigin: '102px 106px',
          duration: 0.45,
          ease: 'back.out(2)',
        });
        if (sheenRef.current) {
          gsap.fromTo(
            sheenRef.current,
            { x: -240, opacity: 0.65 },
            { x: 260, opacity: 0, duration: 0.85, ease: 'power2.inOut', overwrite: 'auto' }
          );
        }
      } else {
        gsap.to('.gs-logo-sun', {
          y: 0,
          scale: 1,
          transformOrigin: '100px 108px',
          duration: 0.45,
          ease: 'power2.out',
        });
        gsap.to(['.gs-logo-leaf-left', '.gs-logo-leaf-right'], {
          rotation: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)',
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [isHovered, interactive]);

  const renderEmblemMark = (sizeClass: string) => (
    <motion.div
      whileHover={interactive ? { scale: 1.05, y: -1.5 } : undefined}
      whileTap={interactive ? { scale: 0.96 } : undefined}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      className="relative inline-flex items-center justify-center shrink-0"
    >
      {/* Subtle Ambient Warm Ochre Glow Behind Arch on Hover */}
      {interactive && (
        <motion.span
          aria-hidden="true"
          animate={{
            opacity: isHovered ? (isDark ? 0.42 : 0.28) : 0,
            scale: isHovered ? 1.15 : 0.85,
          }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute inset-0 rounded-t-full rounded-b-xl bg-[#D5A04B] blur-md -z-10"
        />
      )}

      <svg
        viewBox="0 0 200 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeClass} drop-shadow-[0_2px_6px_rgba(21,46,32,0.14)]`}
        role="img"
        aria-label="Gardenscape Agritech Emblem"
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M 18 206 L 18 106 A 82 82 0 0 1 182 106 L 182 206 Z" />
          </clipPath>

          {/* Soft Warm Ivory-to-Morning-Glow Sky Gradient */}
          <linearGradient id={skyGradId} x1="100" y1="22" x2="100" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FAF7EE" />
            <stop offset="68%" stopColor="#F5F2E9" />
            <stop offset="100%" stopColor="#EFE5CE" />
          </linearGradient>

          {/* Luminous Ochre Sun Gradient */}
          <radialGradient id={sunGradId} cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F3BE5A" />
            <stop offset="65%" stopColor="#E39B2B" />
            <stop offset="100%" stopColor="#CF8122" />
          </radialGradient>

          {/* Uiverse Diagonal Glass Sheen Gradient */}
          <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm Ivory Arch Interior Background */}
        <path
          d="M 18 206 L 18 106 A 82 82 0 0 1 182 106 L 182 206 Z"
          fill={`url(#${skyGradId})`}
        />

        <g clipPath={`url(#${clipId})`}>
          {/* Soft Breathing Sun Halo + Golden Ochre Rising Sun */}
          <g className="gs-logo-sun">
            <circle
              className="gs-logo-sun-halo"
              cx="100"
              cy="108"
              r="42"
              fill="#E39B2B"
              opacity="0.18"
            />
            <circle cx="100" cy="108" r="32" fill={`url(#${sunGradId})`} />
          </g>

          {/* Left Minimalist Greenhouse / House Silhouette */}
          <g className="gs-logo-horizon" fill="#1A3A27">
            <path d="M 32 134 L 32 110 L 45 96 L 58 110 L 58 120 L 66 120 L 66 134 Z" />
            <rect x="41" y="114" width="7" height="7" fill="#F5F2E9" />
          </g>

          {/* Right Sleek Cypress / Tree Silhouettes */}
          <g className="gs-logo-horizon" fill="#1A3A27">
            <path d="M 142 132 C 141 114, 146 98, 150 92 C 154 98, 158 114, 156 132 Z" />
            <path d="M 160 130 C 160 118, 164 106, 167 102 C 170 106, 173 118, 172 130 Z" />
          </g>

          {/* Rolling Sage / Olive Green Hills */}
          <g className="gs-logo-terrain">
            <path
              d="M 12 138 Q 55 122, 100 134 T 188 126 L 188 158 L 12 158 Z"
              fill="#4F8A3A"
            />
            <path
              d="M 12 146 Q 58 132, 102 144 T 188 136 L 188 164 L 12 164 Z"
              fill="#6EA344"
            />
            {/* Ivory Ribbon Separator */}
            <path
              d="M 12 153 Q 58 140, 102 151 T 188 144"
              stroke="#F5F2E9"
              strokeWidth="4"
              fill="none"
            />
          </g>

          {/* Warm Terracotta / Ochre Contour Wave */}
          <g className="gs-logo-terrain">
            <path
              d="M 12 155 Q 58 142, 102 153 T 188 146 L 188 176 L 12 176 Z"
              fill="#C86E2D"
            />
            <path
              d="M 12 164 Q 58 152, 102 162 T 188 156 L 188 178 L 12 178 Z"
              fill="#DF8134"
            />
            {/* Ivory Base Before Perspective Rows */}
            <path
              d="M 12 172 Q 58 160, 102 170 T 188 164 L 188 212 L 12 212 Z"
              fill="#F5F2E9"
            />
          </g>

          {/* Radiating Perspective Agricultural Field Rows */}
          <g className="gs-logo-terrain">
            <polygon points="100,169 14,174 14,186" fill="#1A3A27" />
            <polygon points="100,169 14,189 14,204" fill="#4F8A3A" />
            <polygon points="100,169 18,208 46,208" fill="#1A3A27" />
            <polygon points="100,169 52,208 76,208" fill="#4F8A3A" />
            <polygon points="100,169 81,208 97,208" fill="#1A3A27" />
            <polygon points="100,169 103,208 119,208" fill="#4F8A3A" />
            <polygon points="100,169 124,208 148,208" fill="#1A3A27" />
            <polygon points="100,169 154,208 182,208" fill="#4F8A3A" />
            <polygon points="100,169 186,202 186,186" fill="#1A3A27" />
            <polygon points="100,169 186,182 186,168" fill="#4F8A3A" />
          </g>

          {/* Central Sprouting Plant with Warm Ivory Separation Stroke */}
          <g>
            <path
              className="gs-logo-sprout"
              d="M 100 171 C 99 146, 100 124, 101 102"
              stroke="#F5F2E9"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <g className="gs-logo-leaf-left">
              <path
                d="M 100 112 C 82 112, 68 99, 67 82 C 84 81, 97 92, 100 108 Z"
                fill="#F5F2E9"
                stroke="#F5F2E9"
                strokeWidth="6"
                strokeLinejoin="round"
              />
            </g>
            <g className="gs-logo-leaf-right">
              <path
                d="M 101 107 C 103 85, 117 69, 137 66 C 136 88, 122 105, 103 108 Z"
                fill="#F5F2E9"
                stroke="#F5F2E9"
                strokeWidth="6"
                strokeLinejoin="round"
              />
            </g>

            <path
              className="gs-logo-sprout"
              d="M 100 170 C 99 146, 100 124, 101 104"
              stroke="#1A3A27"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <g className="gs-logo-leaf-left">
              <path
                d="M 99 111 C 83 111, 70 99, 69 84 C 84 83, 96 93, 99 108 Z"
                fill="#1A3A27"
              />
              <path
                d="M 96 106 C 88 100, 81 94, 75 88"
                stroke="#F5F2E9"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
            <g className="gs-logo-leaf-right">
              <path
                d="M 102 106 C 104 86, 117 71, 135 68 C 134 88, 121 103, 104 107 Z"
                fill="#1A3A27"
              />
              <path
                d="M 105 103 C 113 92, 121 82, 130 73"
                stroke="#F5F2E9"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Uiverse Diagonal Glass Sheen Sweep Across Emblem */}
          <rect
            ref={sheenRef}
            x="-240"
            y="-20"
            width="95"
            height="270"
            fill={`url(#${sheenGradId})`}
            transform="skewX(-22)"
            opacity="0"
            className="pointer-events-none"
          />
        </g>

        {/* Subtle Inner Warm Gold Architectural Hairline */}
        <path
          d="M 20 205 L 20 106 A 80 80 0 0 1 180 106 L 180 205 Z"
          stroke={accentGold}
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Outer Arch Window Frame (GSAP Draw-In Path) */}
        <path
          ref={archPathRef}
          d="M 14 210 L 14 106 A 86 86 0 0 1 186 106 L 186 210 Z"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </motion.div>
  );

  const hoverHandlers = interactive
    ? {
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
      }
    : {};

  if (variant === 'mark') {
    return (
      <div
        ref={rootRef}
        {...hoverHandlers}
        className={`inline-flex items-center justify-center select-none ${className}`}
      >
        {renderEmblemMark('w-11 h-12')}
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div
        ref={rootRef}
        {...hoverHandlers}
        className={`group/logo inline-flex items-center gap-3 select-none ${className}`}
      >
        {renderEmblemMark('w-10 h-11')}

        <div className="flex flex-col leading-none">
          <motion.span
            animate={
              interactive
                ? { letterSpacing: isHovered ? '0.09em' : '0.06em' }
                : undefined
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-lg sm:text-xl font-bold uppercase transition-colors duration-300"
            style={{ color: textColor }}
          >
            GARDENSCAPE
          </motion.span>

          <div className="flex items-center gap-1.5 mt-1">
            <motion.span
              animate={interactive ? { width: isHovered ? 20 : 14 } : undefined}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              className="h-[1.5px] rounded-full"
              style={{ width: 14, backgroundColor: accentGold }}
            />
            <span
              className="font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.3em] uppercase transition-colors duration-300"
              style={{ color: isHovered && interactive ? accentGold : subTextColor }}
            >
              AGRITECH
            </span>
            <motion.span
              animate={interactive ? { width: isHovered ? 20 : 14 } : undefined}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              className="h-[1.5px] rounded-full"
              style={{ width: 14, backgroundColor: accentGold }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      {...hoverHandlers}
      className={`group/logo inline-flex flex-col items-center text-center select-none ${className}`}
    >
      {renderEmblemMark('w-32 h-36 sm:w-36 sm:h-40')}

      <div className="mt-4 flex flex-col items-center">
        <motion.span
          animate={
            interactive
              ? { letterSpacing: isHovered ? '0.12em' : '0.08em' }
              : undefined
          }
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-2xl sm:text-3xl font-bold uppercase leading-none"
          style={{ color: textColor }}
        >
          GARDENSCAPE
        </motion.span>

        <div className="flex items-center justify-center gap-3 mt-2 w-full">
          <motion.span
            animate={interactive ? { width: isHovered ? 46 : 36 } : undefined}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="h-[1.5px] rounded-full"
            style={{ width: 36, backgroundColor: accentGold }}
          />
          <span
            className="font-sans text-[11px] font-semibold tracking-[0.34em] uppercase transition-colors duration-300"
            style={{ color: isHovered && interactive ? accentGold : subTextColor }}
          >
            AGRITECH
          </span>
          <motion.span
            animate={interactive ? { width: isHovered ? 46 : 36 } : undefined}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="h-[1.5px] rounded-full"
            style={{ width: 36, backgroundColor: accentGold }}
          />
        </div>

        {showTagline && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="mt-2.5 text-[10px] font-semibold tracking-[0.26em] uppercase"
            style={{ color: isDark ? '#D5A04B' : '#82977A' }}
          >
            Where Nature Meets Innovation
          </motion.p>
        )}
      </div>
    </div>
  );
}