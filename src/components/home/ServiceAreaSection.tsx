"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Search,
} from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import {
  formatServiceAreasText,
  getServiceAreas,
} from "@/src/utils/clientHelpers";
import { serializeBookingParams } from "@/src/utils/estimator";
import { checkZipAvailability, ZipCheckResult } from "@/src/utils/zipCoverage";
import { MediaFrame } from "@/src/components/shared/MediaFrame";
import { SectionHeading } from "@/src/components/shared/SectionHeading";

export function ServiceAreaSection() {
  const [zipInput, setZipInput] = useState("");
  const [zipResult, setZipResult] = useState<ZipCheckResult | null>(null);

  const serviceAreas = getServiceAreas();

  function handleZipCheck(e: React.FormEvent) {
    e.preventDefault();
    setZipResult(checkZipAvailability(zipInput));
  }

  return (
    <section
      aria-labelledby="service-area-heading"
      className="border-t border-white/10 bg-[#121215] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual & Narrative */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div id="service-area-heading">
              <SectionHeading
                eyebrow="MOBILE DETAILING COVERAGE"
                title="Professional Detailing. Delivered to Your Driveway."
                description="Premium vehicle care at your home or office, subject to service-area availability. Skip waiting rooms and shuttle rides — our self-contained detailing setup comes straight to your residence or workplace."
              />
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-white/10">
              <MediaFrame
                src="/images/service-mobile-driveway.jpg"
                alt={`Mobile detailing service in ${formatServiceAreasText()} at a residential Texas driveway`}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right Coverage Card & Live ZIP Checker */}
          <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#18181B] p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[var(--brand-accent)]">
                    PRIMARY TEXAS SERVICE ZONES
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
                    {clientConfig.city} &amp; Surrounding Communities
                  </h3>
                </div>
                <MapPin
                  className="h-5 w-5 shrink-0 text-[var(--brand-accent)]"
                  aria-hidden="true"
                />
              </div>

              {/* Configured Cities Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {serviceAreas.map((city) => (
                  <div
                    key={city}
                    className="flex items-center gap-2.5 rounded-md border border-white/8 bg-[#121215] px-4 py-3"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[var(--brand-accent)]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#F8FAFC]">
                      {city}, TX
                    </span>
                  </div>
                ))}
              </div>

              {/* Mobile Convenience Highlights */}
              <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-[#A1A1AA]">
                {clientConfig.mobileServiceAvailable && (
                  <p className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]"
                      aria-hidden="true"
                    />
                    <span>
                      Home driveway or office parking lot service across {formatServiceAreasText()} — subject to safe workspace access and local property rules.
                    </span>
                  </p>
                )}
                {clientConfig.deionizedWaterAvailable && (
                  <p className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]"
                      aria-hidden="true"
                    />
                    <span>
                      Equipped with spot-free deionized water filtration to protect dark and metallic clear coats in bright Texas sun.
                    </span>
                  </p>
                )}
              </div>

              {/* Instant ZIP Code Availability Verification */}
              <div className="mt-7 rounded-lg border border-white/10 bg-[#09090B] p-5">
                <label
                  htmlFor="coverage-zip-input"
                  className="block text-xs font-medium tracking-[0.12em] text-[#F8FAFC]"
                >
                  CHECK YOUR TEXAS ZIP CODE
                </label>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Enter a 5-digit ZIP code to verify configured mobile routing before booking.
                </p>

                <form
                  onSubmit={handleZipCheck}
                  className="mt-3 flex flex-col gap-2.5 sm:flex-row"
                >
                  <input
                    id="coverage-zip-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    value={zipInput}
                    onChange={(e) => setZipInput(e.target.value)}
                    placeholder="e.g. 75070"
                    className="h-11 flex-1 rounded-md border border-white/15 bg-[#18181B] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[var(--brand-accent)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-5 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>Check Coverage</span>
                  </button>
                </form>

                {zipResult && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-4 rounded-md border p-3.5 text-xs leading-relaxed ${
                      zipResult.status === "available"
                        ? "border-emerald-500/30 bg-emerald-950/30 text-emerald-200"
                        : zipResult.status === "invalid"
                        ? "border-red-500/30 bg-red-950/30 text-red-200"
                        : "border-white/15 bg-[#18181B] text-[#E4E4E7]"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {zipResult.status === "available" ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <p>{zipResult.message}</p>
                        {zipResult.canProceedToBook && (
                          <Link
                            href={serializeBookingParams({
                              zipCode: zipResult.normalizedZip,
                              source: "services",
                            })}
                            className="mt-2 inline-flex items-center gap-1 font-semibold text-[var(--brand-accent)] underline-offset-4 hover:underline"
                          >
                            <span>Request appointment for ZIP {zipResult.normalizedZip}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="text-xs text-[#71717A]">
                Outside listed cities? Request a quote for multi-vehicle or ceramic visits.
              </p>
              <Link
                href="/book"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-accent)] hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Schedule Mobile Detail</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceAreaSection;
