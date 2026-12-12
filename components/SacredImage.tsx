'use client';

import { useEffect, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Shield, Sun } from 'lucide-react';

interface SacredImageProps {
  src: string;
  fallbackImage?: StaticImageData;
  fallbackLabel?: string;
  fallbackSubtitle?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function SacredImage({
  src,
  fallbackImage,
  fallbackLabel,
  fallbackSubtitle,
  alt,
  className = 'object-cover',
  containerClassName = 'relative w-full h-72',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: SacredImageProps) {
  const [useFallback, setUseFallback] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      // Defer state update to avoid synchronous setState-in-effect warning
      queueMicrotask(() => setUseFallback(true));
    }
  }, [src]);

  if (useFallback) {
    if (fallbackImage) {
      return (
        <div className={containerClassName}>
          <Image
            src={fallbackImage}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={className}
          />
        </div>
      );
    }

    return (
      <div
        className={`${containerClassName} bg-gradient-to-br from-[#F5E6D3] via-[#FBF9F5] to-[#F3D7C7] border border-outline-variant/60 flex flex-col items-center justify-center p-6 text-center gap-3`}
        role="img"
        aria-label={alt}
      >
        <div className="w-14 h-14 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center shadow-xs">
          {fallbackLabel ? (
            <Shield className="w-7 h-7 text-primary" aria-hidden="true" />
          ) : (
            <Sun className="w-7 h-7 text-primary" aria-hidden="true" />
          )}
        </div>
        <div className="flex flex-col gap-1 max-w-xs">
          <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
            {fallbackLabel || alt}
          </span>
          {fallbackSubtitle && (
            <span className="text-[12px] leading-[18px] text-secondary font-medium">
              {fallbackSubtitle}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setUseFallback(true)}
        className={`w-full h-full ${className}`}
      />
    </div>
  );
}
