'use client';

import { useId } from 'react';

export interface GardenscapeLogoProps {
  variant?: 'full' | 'horizontal' | 'mark';
  theme?: 'light' | 'dark';
  className?: string;
}

export function GardenscapeLogo({
  variant = 'full',
  theme = 'light',
  className = '',
}: GardenscapeLogoProps) {
  const isDark = theme === 'dark';
  const strokeColor = isDark ? '#F5F2E9' : '#1A3A27';
  const textColor = isDark ? '#F5F2E9' : '#1A3A27';
  const subTextColor = isDark ? '#D7E0D5' : '#1A3A27';
  const accentGold = '#D5A04B';

  const clipId = `gs-arch-clip-${useId()}`;

  const renderEmblemMark = (sizeClass: string) => (
    <svg
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={sizeClass}
      role="img"
      aria-label="Gardenscape Agritech Emblem"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M 18 206 L 18 106 A 82 82 0 0 1 182 106 L 182 206 Z" />
        </clipPath>
      </defs>

      {/* Warm Ivory Arch Interior Background */}
      <path
        d="M 18 206 L 18 106 A 82 82 0 0 1 182 106 L 182 206 Z"
        fill="#F5F2E9"
      />

      <g clipPath={`url(#${clipId})`}>
        {/* Golden Ochre Rising Sun */}
        <circle cx="100" cy="108" r="32" fill="#E39B2B" />

        {/* Left Minimalist Greenhouse / House Silhouette */}
        <g fill="#1A3A27">
          <path d="M 32 134 L 32 110 L 45 96 L 58 110 L 58 120 L 66 120 L 66 134 Z" />
          <rect x="41" y="114" width="7" height="7" fill="#F5F2E9" />
        </g>

        {/* Right Sleek Cypress / Tree Silhouettes */}
        <g fill="#1A3A27">
          <path d="M 142 132 C 141 114, 146 98, 150 92 C 154 98, 158 114, 156 132 Z" />
          <path d="M 160 130 C 160 118, 164 106, 167 102 C 170 106, 173 118, 172 130 Z" />
        </g>

        {/* Rolling Sage / Olive Green Hills */}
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

        {/* Warm Terracotta / Ochre Contour Wave */}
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

        {/* Radiating Perspective Agricultural Field Rows */}
        <g>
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
            d="M 100 171 C 99 146, 100 124, 101 102"
            stroke="#F5F2E9"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 100 112 C 82 112, 68 99, 67 82 C 84 81, 97 92, 100 108 Z"
            fill="#F5F2E9"
            stroke="#F5F2E9"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M 101 107 C 103 85, 117 69, 137 66 C 136 88, 122 105, 103 108 Z"
            fill="#F5F2E9"
            stroke="#F5F2E9"
            strokeWidth="6"
            strokeLinejoin="round"
          />

          <path
            d="M 100 170 C 99 146, 100 124, 101 104"
            stroke="#1A3A27"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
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

      {/* Outer Arch Window Frame */}
      <path
        d="M 14 210 L 14 106 A 86 86 0 0 1 186 106 L 186 210 Z"
        stroke={strokeColor}
        strokeWidth="5"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );

  if (variant === 'mark') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderEmblemMark('w-11 h-12')}
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        {renderEmblemMark('w-10 h-11 shrink-0')}
        <div className="flex flex-col leading-none">
          <span
            className="font-serif text-lg sm:text-xl font-bold tracking-[0.06em] uppercase"
            style={{ color: textColor }}
          >
            GARDENSCAPE
          </span>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="h-[1.5px] w-3.5 rounded-full" style={{ backgroundColor: accentGold }} />
            <span
              className="font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.3em] uppercase"
              style={{ color: subTextColor }}
            >
              AGRITECH
            </span>
            <span className="h-[1.5px] w-3.5 rounded-full" style={{ backgroundColor: accentGold }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center text-center ${className}`}>
      {renderEmblemMark('w-32 h-36 sm:w-36 sm:h-40')}
      <div className="mt-3.5 flex flex-col items-center">
        <span
          className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.08em] uppercase leading-none"
          style={{ color: textColor }}
        >
          GARDENSCAPE
        </span>
        <div className="flex items-center justify-center gap-3 mt-2 w-full">
          <span className="h-[1.5px] w-9 rounded-full" style={{ backgroundColor: accentGold }} />
          <span
            className="font-sans text-[11px] font-semibold tracking-[0.34em] uppercase"
            style={{ color: subTextColor }}
          >
            AGRITECH
          </span>
          <span className="h-[1.5px] w-9 rounded-full" style={{ backgroundColor: accentGold }} />
        </div>
      </div>
    </div>
  );
}
