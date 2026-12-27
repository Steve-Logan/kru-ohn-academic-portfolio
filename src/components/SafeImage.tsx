"use client";

import { useEffect, useRef, useState } from "react";
import { FlaskConical, ImageIcon, User } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  variant?: "avatar" | "gallery";
  fallbackLabel?: string;
  fallbackSublabel?: string;
  priority?: boolean;
}

/**
 * Renders a standard <img> with graceful editorial fallback UI
 * so missing local files under /public/images/ never break layout or show broken icons.
 */
export function SafeImage({
  src,
  alt,
  className = "",
  variant = "gallery",
  fallbackLabel,
  fallbackSublabel,
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true);
    }
  }, [src]);

  if (hasError || !src) {
    if (variant === "avatar") {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900 text-white select-none ${className}`}
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-sky-400/50 bg-white/10 backdrop-blur-sm">
            {fallbackLabel ? (
              <span className="text-3xl font-bold tracking-wider">
                {fallbackLabel}
              </span>
            ) : (
              <User className="h-10 w-10 text-sky-200" aria-hidden="true" />
            )}
          </div>
          {fallbackSublabel && (
            <p className="mt-4 px-4 text-center text-sm font-medium text-sky-100">
              {fallbackSublabel}
            </p>
          )}
          <span className="mt-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-slate-200">
            /images/profile.jpg
          </span>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 p-6 text-center text-slate-700 select-none ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200 bg-white text-sky-700 shadow-xs">
          {variant === "gallery" ? (
            <FlaskConical className="h-6 w-6" aria-hidden="true" />
          ) : (
            <ImageIcon className="h-6 w-6" aria-hidden="true" />
          )}
        </div>
        {fallbackLabel && (
          <p className="mt-3 max-w-[260px] text-sm font-semibold text-slate-800">
            {fallbackLabel}
          </p>
        )}
        {fallbackSublabel && (
          <p className="mt-1 text-xs font-medium text-slate-600">
            {fallbackSublabel}
          </p>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
