import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatCurrency } from "@/src/utils/clientHelpers";
import { MediaFrame } from "@/src/components/shared/MediaFrame";

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  startingPrice?: number;
  duration: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
}

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#18181B] transition-colors duration-200 hover:border-white/25">
      <Link href={`/services#${service.slug}`} className="block overflow-hidden">
        <MediaFrame
          src={service.image}
          alt={service.imageAlt}
          aspectClass="aspect-[4/3]"
          imageClassName="transition-transform duration-300 group-hover:scale-[1.03]"
          fallbackTitle={service.title}
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#A1A1AA]">
            <span>
              {service.number}. {service.duration}
            </span>
            {typeof service.startingPrice === "number" && service.startingPrice > 0 && (
              <span className="font-[family-name:var(--font-mono)] font-medium tabular-nums text-[var(--brand-accent)]">
                From {formatCurrency(service.startingPrice)}
              </span>
            )}
          </div>

          <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
            <Link
              href={`/services#${service.slug}`}
              className="transition-colors hover:text-[var(--brand-accent)]"
            >
              {service.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            {service.shortDescription}
          </p>
        </div>

        <div className="mt-5 border-t border-white/8 pt-4">
          <Link
            href={`/services#${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#F8FAFC] transition-colors group-hover:text-[var(--brand-accent)]"
          >
            <span>Learn More</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
