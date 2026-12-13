import React, { useState } from 'react';
import { CarFront } from 'lucide-react';

export function FoxBrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#131b2e" />
      <path
        d="M9 12L16.5 16.5L20 14L23.5 16.5L31 12L28.5 23.5L20 30.5L11.5 23.5L9 12Z"
        fill="#fe932c"
      />
      <path
        d="M11.5 23.5L20 30.5L28.5 23.5L23.5 20L20 22.5L16.5 20L11.5 23.5Z"
        fill="#ffdcc3"
      />
      <circle cx="16.5" cy="20" r="1.4" fill="#131b2e" />
      <circle cx="23.5" cy="20" r="1.4" fill="#131b2e" />
      <path d="M18.5 26.5L20 28.5L21.5 26.5H18.5Z" fill="#131b2e" />
    </svg>
  );
}

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SmartImage({ src, alt, className = '', fallbackLabel }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#131b2e] via-[#1e2942] to-[#2f1500] text-white/90 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CarFront className="w-8 h-8 text-[#fe932c] mb-2" />
        <span className="text-xs font-medium tracking-wide text-white/80">
          {fallbackLabel || 'Fox Travel Taxis · Victoria Falls'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
