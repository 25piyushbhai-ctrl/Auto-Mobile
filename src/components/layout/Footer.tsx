"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone, X } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import { servicesData } from "@/src/data/services";
import {
  getDisplayPhone,
  getEmailHref,
  getInstagramHandle,
  getInstagramHref,
  getPhoneHref,
  getServiceAreas,
  hasConfiguredEmail,
  hasConfiguredPhone,
} from "@/src/utils/clientHelpers";

export function Footer() {
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(null);

  const serviceAreas = getServiceAreas();
  const hasPhone = hasConfiguredPhone();
  const displayPhone = getDisplayPhone();
  const telHref = getPhoneHref("tel");
  const hasEmail = hasConfiguredEmail();
  const emailHref = getEmailHref();
  const instagramHref = getInstagramHref();
  const instagramHandle = getInstagramHandle();
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-white/10 bg-[#09090B] pb-24 pt-16 text-[#A1A1AA] md:pb-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link
                href="/"
                className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[0.14em] text-[#F8FAFC]"
              >
                {clientConfig.companyName}
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
                {clientConfig.mobileServiceAvailable
                  ? `Mobile auto detailing, paint correction, and ceramic protection serving ${clientConfig.city} and surrounding North Texas communities.`
                  : `Precision auto detailing, paint correction, and ceramic protection serving ${clientConfig.city}.`}
              </p>

              {clientConfig.demoMode && (
                <p className="mt-4 text-xs leading-relaxed text-[#71717A]">
                  Demo Showroom Preview · Sample pricing, demo photography, and placeholder reviews shown for presentation.
                </p>
              )}
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F8FAFC]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="transition-colors hover:text-[#F8FAFC]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="transition-colors hover:text-[#F8FAFC]">
                    Services &amp; Packages
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="transition-colors hover:text-[#F8FAFC]">
                    Before &amp; After Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/book" className="transition-colors hover:text-[#F8FAFC]">
                    Book Online
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F8FAFC]">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {servicesData.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.slug}`}
                      className="transition-colors hover:text-[#F8FAFC]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Areas */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F8FAFC]">
                Service Areas
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                    <span>{area}, TX</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F8FAFC]">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {hasPhone && telHref && (
                  <li>
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#F8FAFC]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                      <span>{displayPhone}</span>
                    </a>
                  </li>
                )}

                {hasEmail && emailHref && (
                  <li>
                    <a
                      href={emailHref}
                      className="inline-flex items-center gap-2 break-all transition-colors hover:text-[#F8FAFC]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                      <span>{clientConfig.email}</span>
                    </a>
                  </li>
                )}

                {instagramHref && (
                  <li>
                    <a
                      href={instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#F8FAFC]"
                    >
                      <Instagram className="h-3.5 w-3.5 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                      <span>{instagramHandle || "Instagram"}</span>
                    </a>
                  </li>
                )}

                {clientConfig.businessAddress && (
                  <li className="text-xs leading-relaxed text-[#71717A]">
                    {clientConfig.businessAddress}
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
            <p>
              &copy; {year} {clientConfig.companyName}. Serving {clientConfig.city}.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal("privacy")}
                className="transition-colors hover:text-[#F8FAFC]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("terms")}
                className="transition-colors hover:text-[#F8FAFC]"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Accessible Privacy / Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-lg border border-white/12 bg-[#18181B] p-6 text-[#F8FAFC] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2
                id="legal-modal-title"
                className="font-[family-name:var(--font-display)] text-lg font-semibold"
              >
                {legalModal === "privacy" ? "Privacy Policy" : "Terms of Service"}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#A1A1AA] hover:bg-white/5 hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {legalModal === "privacy" ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                <p>
                  {clientConfig.companyName} uses inquiry details submitted on this website (such as your name, contact number, vehicle model, and service ZIP code) solely to prepare detailing estimates and coordinate appointment scheduling.
                </p>
                <p>
                  We do not sell or share your personal contact details with unrelated third-party marketers. Inquiries sent via SMS, WhatsApp, or email are handled directly by {clientConfig.companyName}.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                <p>
                  All online estimates displayed by {clientConfig.companyName} are starting figures subject to an in-person inspection of vehicle size, paint condition, pet hair, staining, or excessive contamination.
                </p>
                <p>
                  Mobile detailing appointments are subject to weather conditions, safe residential or commercial parking access, and service-area availability across {clientConfig.city} and surrounding areas. Final appointment confirmation is provided directly by {clientConfig.companyName}.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-md bg-[var(--brand-accent)] px-4 py-2 text-sm font-semibold text-[#09090B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Footer;
