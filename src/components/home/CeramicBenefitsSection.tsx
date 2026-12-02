import React from "react";
import Link from "next/link";
import { ArrowRight, Droplets, Shield, Sparkles, Sun } from "lucide-react";
import { MediaFrame } from "@/src/components/shared/MediaFrame";
import { SectionHeading } from "@/src/components/shared/SectionHeading";

const CERAMIC_PILLARS = [
  {
    icon: Sparkles,
    title: "Deep Optical Gloss",
    description:
      "Chemically bonds over freshly refined paintwork to amplify reflection clarity, metallic flake depth, and rich dark-color richness.",
  },
  {
    icon: Droplets,
    title: "Hydrophobic Water Beading",
    description:
      "Tight surface tension encourages rain, rinse water, and light road film to bead and sheet cleanly off painted panels.",
  },
  {
    icon: Shield,
    title: "Clear Coat Surface Protection",
    description:
      "Adds a durable sacrificial barrier designed to help resist UV oxidation, bug splatter etching, and environmental fallout.",
  },
  {
    icon: Sun,
    title: "Effortless Routine Maintenance",
    description:
      "Contaminants bond far less stubbornly to coated clear coat, making safe bi-weekly hand washes noticeably quicker and cleaner.",
  },
];

export function CeramicBenefitsSection() {
  return (
    <section
      aria-labelledby="ceramic-benefits-heading"
      className="border-t border-white/10 bg-[#09090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Macro Visual */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/12 bg-[#18181B] lg:h-full">
              <MediaFrame
                src="/images/service-ceramic-beading.jpg"
                alt="Hydrophobic water beading on dark obsidian ceramic coated paintwork"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          {/* Right Benefits Breakdown */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div id="ceramic-benefits-heading">
              <SectionHeading
                eyebrow="CERAMIC COATING PROTECTION"
                title="Engineered for Gloss, Clarity, and Texas Sun."
                description="Professional SiO2 ceramic protection delivers lasting hydrophobic behavior and a sleek, glass-like finish far beyond conventional waxes."
              />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CERAMIC_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-lg border border-white/10 bg-[#141417] p-5"
                  >
                    <Icon
                      className="h-5 w-5 text-[var(--brand-accent)]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <p className="max-w-md text-xs leading-relaxed text-[#71717A]">
                Realistic expectations: ceramic coatings enhance gloss, UV/chemical resistance, and wash ease — they are not scratch-proof or rock-chip proof, and longevity depends on wash habits and storage.
              </p>

              <Link
                href="/services#ceramic-coating-guide"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--brand-accent)]/40 bg-[#18181B] px-5 py-2.5 text-sm font-semibold text-[var(--brand-accent)] transition-colors hover:border-[var(--brand-accent)] whitespace-nowrap shrink-0"
              >
                <span>Compare Wax vs. Ceramic</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CeramicBenefitsSection;
