import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { clientConfig } from "@/src/config/clientConfig";
import {
  buildBreadcrumbJsonLd,
  formatServiceAreasText,
} from "@/src/utils/clientHelpers";
import { SectionHeading } from "@/src/components/shared/SectionHeading";
import { GalleryGrid } from "@/src/components/gallery/GalleryGrid";
import { FinalCTASection } from "@/src/components/home/FinalCTASection";

export const metadata: Metadata = {
  title: `Before & After Detailing Gallery in ${clientConfig.city}`,
  description: `Inspect paint correction, ceramic coating, interior detailing, and mobile exterior results from ${clientConfig.companyName} across ${formatServiceAreasText()}.`,
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: `Gallery & Transformations | ${clientConfig.companyName}`,
    description: `Automotive detailing photography portfolio and interactive before/after finish comparisons.`,
  },
};

export default function GalleryPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery & Transformations", path: "/gallery" },
  ]);

  return (
    <>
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
            <span className="text-[#F8FAFC]">Gallery &amp; Transformations</span>
          </nav>

          <SectionHeading
            titleAs="h1"
            eyebrow={
              clientConfig.demoMode
                ? "PORTFOLIO SHOWCASE · DEMO PHOTOGRAPHY"
                : `${clientConfig.city.toUpperCase()} · PORTFOLIO`
            }
            title="Every Reflection Tells the Story."
            description={
              clientConfig.demoMode
                ? "Sample automotive detailing photography demonstrating interactive before/after comparisons and category filtering. Replace with verified client Instagram photos before presentation."
                : `Browse recent interior restorations, paint correction studies, and ceramic-coated finishes completed by ${clientConfig.companyName}.`
            }
          />
        </div>
      </section>

      {/* Portfolio & Before/After Grid */}
      <section aria-label="Detailing portfolio gallery" className="bg-[#09090B] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
