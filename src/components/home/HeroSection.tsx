"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import {
  formatServiceAreasText,
  getDisplayPhone,
  getPhoneHref,
  getYearsExperienceClaim,
  hasConfiguredPhone,
} from "@/src/utils/clientHelpers";

export function HeroSection() {
  const headline =
    clientConfig.heroHeadline || "Your Car Deserves More Than a Wash.";
  const subheadline =
    clientConfig.heroSubheadline ||
    "Premium mobile detailing and advanced paint protection, delivered directly to your driveway.";
  const heroImage = clientConfig.heroImage || "/images/hero-atelier.jpg";

  const hasPhone = hasConfiguredPhone();
  const displayPhone = getDisplayPhone();
  const telHref = getPhoneHref("tel");
  const yearsClaim = getYearsExperienceClaim();

  const trustHighlights: string[] = [];
  if (clientConfig.mobileServiceAvailable) {
    trustHighlights.push(`Mobile Service · ${formatServiceAreasText()}`);
  } else {
    trustHighlights.push(`Serving ${clientConfig.city}`);
  }
  if (clientConfig.deionizedWaterAvailable) {
    trustHighlights.push("Spot-Free Deionized Water");
  }
  if (clientConfig.licensedAndInsured) {
    trustHighlights.push("Licensed & Insured in Texas");
  }
  if (yearsClaim) {
    trustHighlights.push(yearsClaim);
  }

  return (
    <section
      aria-label="Hero showcase"
      className="relative overflow-hidden bg-[#09090B]"
    >
      {/* Subtle architectural vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,179,8,0.08),transparent_55%)]"
      />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-6 px-4 py-7 sm:px-6 md:gap-10 md:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-6"
        >
          <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--brand-accent)] sm:text-xs">
            {clientConfig.city} · MOBILE DETAILING &amp; CERAMIC STUDIO
          </p>

          <h1
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#F8FAFC] sm:mt-4"
            style={{ textWrap: "balance" }}
          >
            {headline}
          </h1>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:mt-5 sm:text-lg">
            {subheadline}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-3">
            <Link
              href="/#estimator"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-6 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity duration-150 hover:opacity-90 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              <span>Get My Instant Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/services"
              className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/15 bg-[#18181B] px-6 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-white/30 hover:bg-[#202024] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              Explore Our Services
            </Link>
          </div>

          {/* Direct Phone Call Line (when configured) */}
          {hasPhone && telHref && (
            <div className="mt-4 flex items-center gap-2 text-xs text-[#A1A1AA] sm:mt-5">
              <Phone className="h-3.5 w-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
              <span>Direct line:</span>
              <a
                href={telHref}
                className="font-medium text-[#F8FAFC] underline-offset-4 hover:underline"
              >
                {displayPhone}
              </a>
            </div>
          )}

          {/* Clean Unboxed Trust Indicators */}
          {trustHighlights.length > 0 && (
            <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-[#A1A1AA] sm:mt-8 sm:pt-6">
              {trustHighlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[var(--brand-accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        {/* Right Cinematic Automotive Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/12 bg-[#18181B] lg:h-full lg:min-h-[460px] lg:aspect-auto">
            <Image
              src={heroImage}
              alt={`${clientConfig.companyName} luxury automotive ceramic coating and detailing finish in ${clientConfig.city}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[var(--brand-accent)]">
                  ATELIER FINISH STANDARD
                </p>
                <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                  Paint Correction · Ceramic Coating · Mobile Care
                </p>
              </div>
              <p className="hidden text-right text-xs text-[#A1A1AA] sm:block">
                {clientConfig.city}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
