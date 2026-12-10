"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** next/image with an on-brand local fallback so a failed image never shows a broken icon. */
export function SafeImage({ alt, className = "", ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`absolute inset-0 flex items-center justify-center bg-stone text-charcoal/60 ${className}`}
      >
        <svg width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M3 29 16 3l13 26" />
          <path d="M9 21c4-3 8 3 14 0" />
        </svg>
      </div>
    );
  }
  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
