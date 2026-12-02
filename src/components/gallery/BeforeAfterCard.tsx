"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeftRight, Expand } from "lucide-react";

export interface BeforeAfterItem {
  id: string;
  vehicle: string;
  serviceLabel: string;
  beforeImage: string;
  afterImage: string;
  caption: string;
  notes?: string;
}

interface BeforeAfterCardProps {
  item: BeforeAfterItem;
  onExpand?: () => void;
  priority?: boolean;
}

export function BeforeAfterCard({
  item,
  onExpand,
  priority = false,
}: BeforeAfterCardProps) {
  const [position, setPosition] = useState(52);

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#18181B]">
      {/* Interactive Comparison Viewport */}
      <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-[#09090B]">
        {/* After Image (Full Background) */}
        <Image
          src={item.afterImage}
          alt={`${item.vehicle} after ${item.serviceLabel}`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          referrerPolicy="no-referrer"
          className="object-cover"
        />

        {/* Before Image (Clipped by slider position) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.beforeImage}
            alt={`${item.vehicle} before ${item.serviceLabel}`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>

        {/* Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-[var(--brand-accent)] shadow-[0_0_12px_rgba(0,0,0,0.9)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#09090B]/90 text-[var(--brand-accent)] shadow-lg">
            <ArrowLeftRight className="h-4 w-4" />
          </div>
        </div>

        {/* Clean Corner Labels */}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded bg-black/75 px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#F8FAFC] backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 z-10 rounded bg-black/75 px-2.5 py-1 text-[11px] font-medium tracking-wider text-[var(--brand-accent)] backdrop-blur-sm">
          After
        </span>

        {/* Accessible Range Input Covering Frame */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after finish for ${item.vehicle}`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Caption Footer */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium text-[var(--brand-accent)]">
              {item.serviceLabel}
            </p>
            {onExpand && (
              <button
                type="button"
                onClick={onExpand}
                aria-label={`Inspect ${item.vehicle} in lightbox`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F8FAFC]"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect</span>
              </button>
            )}
          </div>
          <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
            {item.vehicle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
            {item.caption}
          </p>
        </div>

        {item.notes && (
          <p className="mt-4 border-t border-white/8 pt-3 text-xs text-[#71717A]">
            {item.notes}
          </p>
        )}
      </div>
    </article>
  );
}

export default BeforeAfterCard;
