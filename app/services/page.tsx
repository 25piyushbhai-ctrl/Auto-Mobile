import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Droplets, Shield, Sparkles, Sun } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import { pricingConfig } from "@/src/config/pricingConfig";
import { servicesData, waxVsCeramicComparison } from "@/src/data/services";
import {
  buildBreadcrumbJsonLd,
  buildServicesJsonLd,
  formatCurrency,
  formatServiceAreasText,
} from "@/src/utils/clientHelpers";
import { serializeBookingParams } from "@/src/utils/estimator";
import { MediaFrame } from "@/src/components/shared/MediaFrame";
import { SectionHeading } from "@/src/components/shared/SectionHeading";
import { FinalCTASection } from "@/src/components/home/FinalCTASection";

export const metadata: Metadata = {
  title: `Detailing Services & Ceramic Coating in ${clientConfig.city}`,
  description: `Explore interior detailing, exterior detailing, full details, paint correction, ceramic coating, and maintenance plans from ${clientConfig.companyName} in ${formatServiceAreasText()}.`,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Detailing Services & Packages | ${clientConfig.companyName}`,
    description: `Transparent starting rates and studio-grade detailing protocols serving ${clientConfig.city}.`,
  },
};

const CERAMIC_HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: "Optical Depth & Gloss",
    text: "Enhances clear coat reflection sharpness and deepens rich dark or metallic paintwork after proper prep.",
  },
  {
    icon: Droplets,
    title: "Hydrophobic Water Behavior",
    text: "Encourages tight water beading and cleaner sheeting so rain and light road grime release more easily.",
  },
  {
    icon: Shield,
    title: "Surface Protection",
    text: "Provides a bonded sacrificial layer against UV rays, bug splatter, and everyday road contamination.",
  },
  {
    icon: Sun,
    title: "Simpler Routine Washes",
    text: "Slick coated panels reduce grime adhesion, making safe hand washing faster and less abrasive over time.",
  },
];

export default function ServicesPage() {
  const servicesJsonLd = buildServicesJsonLd();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services & Packages", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Page Header */}
      <section className="border-b border-white/10 bg-[#09090B] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-[#71717A]"
          >
            <Link href="/" className="hover:text-[#F8FAFC]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#F8FAFC]">Services &amp; Packages</span>
          </nav>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              titleAs="h1"
              eyebrow={`${clientConfig.city.toUpperCase()} · SERVICE MENU`}
              title="Bespoke Detailing, Paint Correction & Ceramic Protection."
              description={`Every service offered by ${clientConfig.companyName} is tailored to modern clear coats and luxury interiors across ${formatServiceAreasText()}.`}
            />

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/#estimator"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/15 bg-[#18181B] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 whitespace-nowrap"
              >
                Use Price Estimator
              </Link>
              <Link
                href="/book"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Quick Jump Anchors */}
          <div className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {servicesData.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.slug}`}
                className="rounded-md border border-white/10 bg-[#141417] px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[var(--brand-accent)]/50 hover:text-[#F8FAFC] whitespace-nowrap"
              >
                {svc.number}. {svc.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Breakdowns */}
      <section aria-label="Detailed service packages" className="bg-[#09090B] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] space-y-14 px-4 sm:px-6 lg:px-8">
          {servicesData.map((service, index) => {
            const isEven = index % 2 === 1;
            const quoteHref = serializeBookingParams({
              serviceId: service.estimatorServiceId,
              source: "services",
            });

            return (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-24 overflow-hidden rounded-xl border border-white/12 bg-[#141417]"
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Photo Column */}
                  <div
                    className={`lg:col-span-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <MediaFrame
                      src={service.image}
                      alt={service.imageAlt}
                      priority={index === 0}
                      aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      fallbackTitle={service.title}
                    />
                  </div>

                  {/* Content Column */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                        <div>
                          <p className="text-xs font-medium tracking-[0.14em] text-[var(--brand-accent)]">
                            {service.number}. {service.duration.toUpperCase()}
                          </p>
                          <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
                            {service.title}
                          </h2>
                        </div>

                        {service.startingPrice > 0 && (
                          <div className="text-left sm:text-right">
                            <p className="text-[11px] tracking-[0.12em] text-[#71717A]">
                              ESTIMATED STARTING
                            </p>
                            <p className="font-[family-name:var(--font-mono)] text-2xl font-semibold tabular-nums text-[var(--brand-accent)]">
                              {formatCurrency(service.startingPrice)}
                            </p>
                          </div>
                        )}
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-[#E4E4E7] sm:text-base">
                        {service.fullDescription}
                      </p>

                      {/* Ideal For */}
                      <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA]">
                        <span className="font-semibold text-[#F8FAFC]">Ideal for: </span>
                        {service.idealCustomer}
                      </p>

                      {/* Two-column Benefits & Included */}
                      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
                        <div>
                          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#F8FAFC]">
                            WHAT&apos;S INCLUDED
                          </h3>
                          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                            {service.included.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <Check
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent)]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#F8FAFC]">
                            KEY BENEFITS
                          </h3>
                          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                            {service.benefits.map((benefit) => (
                              <li key={benefit} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-accent)]"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                      <p className="text-xs text-[#71717A]">
                        {clientConfig.demoMode || pricingConfig.isDemoPricing
                          ? "Demo starting rate (Sedan/Coupe). Final quote confirmed upon inspection."
                          : pricingConfig.disclaimer}
                      </p>

                      <Link
                        href={quoteHref}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                      >
                        <span>Get Quote for {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Dedicated Premium Ceramic Coating Deep-Dive & Wax Comparison */}
      <section
        id="ceramic-coating-guide"
        aria-labelledby="ceramic-guide-heading"
        className="scroll-mt-24 border-t border-white/10 bg-[#121215] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div id="ceramic-guide-heading">
            <SectionHeading
              eyebrow="CERAMIC COATING ARCHITECTURE"
              title="Why Discerning Texas Owners Choose SiO2 Ceramic Protection."
              description="Modern ceramic coatings outperform traditional waxes in heat tolerance, gloss depth, and wash ease — while requiring honest preparation and realistic care expectations."
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERAMIC_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-white/10 bg-[#18181B] p-5"
                >
                  <Icon
                    className="h-5 w-5 text-[var(--brand-accent)]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Traditional Wax vs. Ceramic Coating Comparison Table */}
          <div className="mt-14 overflow-hidden rounded-xl border border-white/12 bg-[#18181B]">
            <div className="border-b border-white/10 px-6 py-5 sm:px-8">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
                Traditional Wax vs. Professional Ceramic Coating
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                An accurate, transparent breakdown to help you decide which protection fits how you drive and care for your vehicle.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-[#121215] text-xs font-semibold tracking-[0.12em] text-[#A1A1AA]">
                    <th scope="col" className="px-6 py-4 sm:px-8">
                      CHARACTERISTIC
                    </th>
                    <th scope="col" className="px-6 py-4">
                      TRADITIONAL WAX
                    </th>
                    <th scope="col" className="px-6 py-4 text-[var(--brand-accent)] sm:px-8">
                      CERAMIC COATING (SiO2)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {waxVsCeramicComparison.map((row) => (
                    <tr key={row.attribute} className="align-top">
                      <th
                        scope="row"
                        className="px-6 py-4 font-semibold text-[#F8FAFC] sm:px-8"
                      >
                        {row.attribute}
                      </th>
                      <td className="px-6 py-4 leading-relaxed text-[#A1A1AA]">
                        {row.wax}
                      </td>
                      <td className="px-6 py-4 leading-relaxed text-[#F8FAFC] sm:px-8">
                        {row.ceramic}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
