"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Car } from "lucide-react";

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  className = "",
  imageClassName = "",
  fallbackTitle,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#18181B] ${aspectClass} ${className}`}
    >
      {!hasError && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`object-cover ${imageClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#18181B] via-[#202024] to-[#09090B] p-6 text-center">
          <Car
            className="mb-2.5 h-8 w-8 text-[var(--brand-accent)]/70"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-[#F8FAFC]">
            {fallbackTitle || alt}
          </p>
        </div>
      )}
    </div>
  );
}

export default MediaFrame;
