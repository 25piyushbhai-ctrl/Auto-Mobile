import React from "react";
import { ExternalLink, Quote } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import { testimonialsData } from "@/src/data/testimonials";
import { SectionHeading } from "@/src/components/shared/SectionHeading";

export function TestimonialsSection() {
  const hasGoogleReviewUrl = Boolean(
    clientConfig.googleReviewUrl && clientConfig.googleReviewUrl.trim()
  );

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-white/10 bg-[#121215] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div id="testimonials-heading">
            <SectionHeading
              eyebrow={
                clientConfig.demoMode
                  ? "SAMPLE CLIENT FEEDBACK · DEMO CONTENT"
                  : "CLIENT IMPRESSIONS"
              }
              title={`What Drivers Value About ${clientConfig.companyName}`}
              description={
                clientConfig.demoMode
                  ? "Illustrative demo testimonial layout below — replace with verified Google or Instagram client reviews during launch."
                  : `Real feedback from vehicle owners across ${clientConfig.city} and surrounding communities.`
              }
            />
          </div>

          {hasGoogleReviewUrl && (
            <a
              href={clientConfig.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#18181B] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-white/30 whitespace-nowrap shrink-0"
            >
              <span>View Verified Google Reviews</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonialsData.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#18181B] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Quote
                    className="h-5 w-5 text-[var(--brand-accent)]/80"
                    aria-hidden="true"
                  />
                  {(item.isDemo || clientConfig.demoMode) && (
                    <span className="text-[11px] font-medium text-[#71717A]">
                      Demo Placeholder
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#E4E4E7]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-white/8 pt-4">
                <p className="text-xs font-semibold text-[#F8FAFC]">
                  {item.clientLabel}
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">{item.vehicle}</p>
                {(item.isDemo || clientConfig.demoMode) && (
                  <p className="mt-1.5 text-[11px] text-[#71717A]">
                    {item.attribution}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
