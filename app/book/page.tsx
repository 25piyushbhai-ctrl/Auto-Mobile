import type { Metadata } from "next";
import React, { Suspense } from "react";
import Link from "next/link";
import { clientConfig } from "@/src/config/clientConfig";
import {
  buildBreadcrumbJsonLd,
  formatServiceAreasText,
} from "@/src/utils/clientHelpers";
import { SectionHeading } from "@/src/components/shared/SectionHeading";
import { BookingForm } from "@/src/components/booking/BookingForm";

export const metadata: Metadata = {
  title: `Book Mobile Auto Detailing in ${clientConfig.city}`,
  description: `Request an instant detailing quote or mobile appointment with ${clientConfig.companyName} serving ${formatServiceAreasText()}.`,
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: `Book Online & Request a Quote | ${clientConfig.companyName}`,
    description: `Schedule interior detailing, paint correction, or ceramic coating in ${clientConfig.city}.`,
  },
};

function BookingFormFallback() {
  return (
    <div className="rounded-xl border border-white/10 bg-[#18181B] p-8 text-sm text-[#A1A1AA]">
      Loading booking form…
    </div>
  );
}

export default function BookPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Book Online", path: "/book" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Page Header */}
      <section className="border-b border-white/10 bg-[#09090B] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-[#71717A]"
          >
            <Link href="/" className="hover:text-[#F8FAFC]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#F8FAFC]">Book Online</span>
          </nav>

          <SectionHeading
            titleAs="h1"
            eyebrow={`${clientConfig.city.toUpperCase()} · ONLINE INQUIRY & BOOKING`}
            title={`Schedule Your Detail with ${clientConfig.companyName}.`}
            description={`Tell us about your vehicle, select your preferred package, and send your inquiry directly. Mobile appointments serve ${formatServiceAreasText()}, subject to ZIP coverage and schedule availability.`}
          />
        </div>
      </section>

      {/* Main Booking Form & Contact Channels */}
      <section
        aria-label="Online booking form and direct contact options"
        className="bg-[#09090B] py-14 pb-24 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<BookingFormFallback />}>
            <BookingForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
