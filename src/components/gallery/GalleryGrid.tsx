"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, Instagram, X } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import { galleryCategories, galleryItems } from "@/src/data/galleryData";
import { getInstagramHandle, getInstagramHref } from "@/src/utils/clientHelpers";
import { BeforeAfterCard } from "./BeforeAfterCard";
import { MediaFrame } from "@/src/components/shared/MediaFrame";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const instagramHref = getInstagramHref();
  const instagramHandle = getInstagramHandle();

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return galleryItems;
    return galleryItems.filter((item) => item.serviceCategory === activeCategory);
  }, [activeCategory]);

  const comparisonItems = useMemo(
    () => filteredItems.filter((item) => item.hasComparison),
    [filteredItems]
  );

  const portfolioItems = useMemo(
    () => filteredItems.filter((item) => !item.hasComparison),
    [filteredItems]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="space-y-12">
      {/* Category Filter Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Filter gallery by service category"
          className="flex flex-wrap items-center gap-2"
        >
          {galleryCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)] ${
                  isSelected
                    ? "bg-[var(--brand-accent)] font-semibold text-[#09090B]"
                    : "border border-white/10 bg-[#18181B] text-[#A1A1AA] hover:border-white/25 hover:text-[#F8FAFC]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#71717A]">
          Showing {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "study" : "studies"}
          {clientConfig.demoMode ? " · Demo photography" : ""}
        </p>
      </div>

      {/* Featured Interactive Before / After Comparisons */}
      {comparisonItems.length > 0 && (
        <div>
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
              Interactive Before &amp; After Studies
            </h2>
            <span className="text-xs text-[#71717A]">
              Drag divider to compare finish
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {comparisonItems.map((item, idx) => {
              const globalIdx = filteredItems.findIndex((x) => x.id === item.id);
              return (
                <BeforeAfterCard
                  key={item.id}
                  item={item}
                  priority={idx === 0}
                  onExpand={() => setLightboxIndex(globalIdx)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Portfolio Grid */}
      {portfolioItems.length > 0 && (
        <div>
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
              Atelier Finish Portfolio
            </h2>
            <span className="text-xs text-[#71717A]">
              Select any photo for full-frame view
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map((item) => {
              const globalIdx = filteredItems.findIndex((x) => x.id === item.id);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#18181B] transition-colors hover:border-white/25"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(globalIdx)}
                    aria-label={`View ${item.vehicle} — ${item.serviceLabel} in lightbox`}
                    className="relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
                  >
                    <MediaFrame
                      src={item.imageUrl}
                      alt={`${item.vehicle} — ${item.serviceLabel}`}
                      aspectClass="aspect-[4/3]"
                      imageClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-black/70 text-[#F8FAFC] opacity-85 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-medium text-[var(--brand-accent)]">
                        {item.serviceLabel}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                        {item.vehicle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.caption}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-white/8 pt-3 text-xs text-[#71717A]">
                      {item.notes}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Instagram & Booking Callout */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-white/10 bg-[#18181B] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] text-[var(--brand-accent)]">
            LATEST WORK &amp; REELS
          </p>
          <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
            Follow {clientConfig.companyName} for Daily Transformations
          </h3>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            See recent paint corrections, ceramic applications, and interior resets across {clientConfig.city}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {instagramHref && (
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#202024] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 whitespace-nowrap"
            >
              <Instagram className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
              <span>{instagramHandle || "Instagram"}</span>
            </a>
          )}
          <Link
            href="/book"
            className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90 whitespace-nowrap"
          >
            Book Your Vehicle
          </Link>
        </div>
      </div>

      {/* Accessible Lightbox Viewer */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeLightboxItem.vehicle} gallery lightbox`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#121215]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div>
                  <p className="text-xs font-medium text-[var(--brand-accent)]">
                    {activeLightboxItem.serviceLabel}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                    {activeLightboxItem.vehicle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#A1A1AA] hover:bg-white/5 hover:text-[#F8FAFC]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#09090B]">
                <Image
                  src={activeLightboxItem.imageUrl}
                  alt={`${activeLightboxItem.vehicle} — ${activeLightboxItem.serviceLabel}`}
                  fill
                  sizes="90vw"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-[#F8FAFC] transition-colors hover:border-[var(--brand-accent)]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % filteredItems.length
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-[#F8FAFC] transition-colors hover:border-[var(--brand-accent)]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-center">
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {activeLightboxItem.caption}
                </p>
                <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[#71717A] shrink-0">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GalleryGrid;
