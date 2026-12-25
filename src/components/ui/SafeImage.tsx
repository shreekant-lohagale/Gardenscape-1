'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Leaf } from 'lucide-react';

export interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A3A27] via-[#234B35] to-[#4F8A3A] text-[#F5F2E9]/85 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-8 h-8 text-[#D5A04B] mb-2 opacity-80" />
        <span className="font-serif text-sm tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      unoptimized
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
