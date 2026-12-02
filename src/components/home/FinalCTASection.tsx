import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import {
  formatServiceAreasText,
  getDisplayPhone,
  getPhoneHref,
  hasConfiguredPhone,
} from "@/src/utils/clientHelpers";

export function FinalCTASection() {
  const hasPhone = hasConfiguredPhone();
  const displayPhone = getDisplayPhone();
  const smsHref = getPhoneHref(
    "sms",
    `Hi ${clientConfig.companyName}, I would like to request a detailing quote.`
  );
  const telHref = getPhoneHref("tel");

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-t border-white/10 bg-[#09090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#18181B] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,179,8,0.12),transparent_55%)]"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[var(--brand-accent)]">
                {clientConfig.city.toUpperCase()} · PRIVATE MOBILE CARE
              </p>
              <h2
                id="final-cta-heading"
                className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
                style={{ textWrap: "balance" }}
              >
                Ready to Bring Back the Showroom Shine?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                Request your tailored quote from {clientConfig.companyName}. Serving{" "}
                {formatServiceAreasText()} with transparent starting pricing and convenient scheduling.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center shrink-0">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
              >
                <span>Get Instant Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {hasPhone && (smsHref || telHref) && (
                <a
                  href={smsHref || telHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#202024] px-6 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
                >
                  <Phone
                    className="h-4 w-4 text-[var(--brand-accent)]"
                    aria-hidden="true"
                  />
                  <span>Call / Text {displayPhone}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTASection;
