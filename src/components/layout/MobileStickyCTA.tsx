"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Phone, Calculator } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import { getPhoneHref, hasConfiguredPhone } from "@/src/utils/clientHelpers";

interface MobileStickyCTAProps {
  hidden?: boolean;
}

export function MobileStickyCTA({ hidden = false }: MobileStickyCTAProps) {
  const pathname = usePathname();
  const hasPhone = hasConfiguredPhone();
  const smsHref = getPhoneHref(
    "sms",
    `Hi ${clientConfig.companyName}, I would like to request a detailing quote.`
  );
  const telHref = getPhoneHref("tel");

  // Hide when chatbot/menu is open or when already filling out /book
  if (hidden || pathname === "/book") {
    return null;
  }

  return (
    <motion.div
      initial={{ y: 72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-white/12 bg-[#18181B]/95 px-3 py-2 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        {hasPhone && (smsHref || telHref) ? (
          <a
            href={smsHref || telHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#202024] px-3 text-xs font-semibold text-[#F8FAFC] transition-colors active:bg-white/10 whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
            <span>Call / Text Now</span>
          </a>
        ) : (
          <Link
            href="/book"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#202024] px-3 text-xs font-semibold text-[#F8FAFC] whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
        )}

        <Link
          href={pathname === "/" ? "/#estimator" : "/book"}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-3 text-xs font-semibold text-[#09090B] transition-opacity active:opacity-90 whitespace-nowrap"
        >
          <Calculator className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Get Instant Quote</span>
        </Link>
      </div>
    </motion.div>
  );
}

export default MobileStickyCTA;
