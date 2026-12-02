import React from "react";
import {
  Award,
  CalendarCheck,
  Droplets,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getTrustBadges, TrustBadgeItem } from "@/src/utils/clientHelpers";

function BadgeIcon({ icon }: { icon: TrustBadgeItem["icon"] }) {
  const cls = "h-5 w-5 text-[var(--brand-accent)] shrink-0";
  switch (icon) {
    case "map-pin":
      return <MapPin className={cls} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "calendar":
      return <CalendarCheck className={cls} aria-hidden="true" />;
    case "award":
      return <Award className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function TrustStrip() {
  const badges = getTrustBadges().slice(0, 4);

  return (
    <section
      aria-label="Service standards and guarantees"
      className="border-y border-white/10 bg-[#121215]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
            badges.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-start gap-3.5 border-white/8 lg:border-r lg:pr-6 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#18181B]">
                <BadgeIcon icon={badge.icon} />
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#F8FAFC]">
                  {badge.label}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustStrip;
