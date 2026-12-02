import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import { servicesData } from "@/src/data/services";
import { galleryItems } from "@/src/data/galleryData";
import { HeroSection } from "@/src/components/home/HeroSection";
import { TrustStrip } from "@/src/components/home/TrustStrip";
import { ServiceCard } from "@/src/components/services/ServiceCard";
import { VehicleEstimator } from "@/src/components/estimator/VehicleEstimator";
import { BeforeAfterCard } from "@/src/components/gallery/BeforeAfterCard";
import { ServiceAreaSection } from "@/src/components/home/ServiceAreaSection";
import { CeramicBenefitsSection } from "@/src/components/home/CeramicBenefitsSection";
import { TestimonialsSection } from "@/src/components/home/TestimonialsSection";
import { FinalCTASection } from "@/src/components/home/FinalCTASection";
import { SectionHeading } from "@/src/components/shared/SectionHeading";

export default function HomePage() {
  const featuredComparisons = galleryItems
    .filter((item) => item.hasComparison)
    .slice(0, 2);

  return (
    <>
      {/* A. Cinematic Hero */}
      <HeroSection />

      {/* B. Trust & Convenience Strip */}
      <TrustStrip />

      {/* C. Services Preview */}
      <section
        aria-labelledby="services-preview-heading"
        className="bg-[#09090B] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div id="services-preview-heading">
              <SectionHeading
                eyebrow="DETAILING & PROTECTION PACKAGES"
                title="Precision Care Tailored to Every Surface."
                description={`From routine cabin resets to multi-stage paint correction and SiO2 ceramic coatings, every treatment by ${clientConfig.companyName} follows studio-grade protocols.`}
              />
            </div>

            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-white/15 bg-[#18181B] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 md:self-auto whitespace-nowrap shrink-0"
            >
              <span>View All Packages</span>
              <ArrowRight className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Interactive Vehicle & Package Estimator */}
      <VehicleEstimator />

      {/* E. Before & After Transformation Preview */}
      <section
        aria-labelledby="transformations-preview-heading"
        className="border-t border-white/10 bg-[#121215] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div id="transformations-preview-heading">
              <SectionHeading
                eyebrow={
                  clientConfig.demoMode
                    ? "BEFORE & AFTER STUDIES · DEMO SHOWCASE"
                    : "BEFORE & AFTER TRANSFORMATIONS"
                }
                title="Optical Clarity You Can Measure Under Direct Light."
                description="Drag the comparison slider to inspect how swirl-marred clear coat transforms into crisp, deep reflection."
              />
            </div>

            <Link
              href="/gallery"
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-white/15 bg-[#18181B] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 md:self-auto whitespace-nowrap shrink-0"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featuredComparisons.map((item) => (
              <BeforeAfterCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* F. Ceramic Coating Benefits */}
      <CeramicBenefitsSection />

      {/* G. Mobile Detailing Experience & Service Area Coverage */}
      <ServiceAreaSection />

      {/* H. Reviews & Social Proof */}
      <TestimonialsSection />

      {/* I. Final Conversion CTA */}
      <FinalCTASection />
    </>
  );
}
