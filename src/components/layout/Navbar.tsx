"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Instagram, Menu, Phone, X } from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import {
  getDisplayPhone,
  getInstagramHref,
  getPhoneHref,
  hasConfiguredPhone,
} from "@/src/utils/clientHelpers";

interface NavbarProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/book", label: "Book Online" },
];

export function Navbar({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  const instagramHref = getInstagramHref();
  const telHref = getPhoneHref("tel");
  const displayPhone = getDisplayPhone();
  const hasPhone = hasConfiguredPhone();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname, setIsMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? "border-b border-white/10 bg-[#09090B]/92 backdrop-blur-md"
            : "border-b border-white/5 bg-[#09090B]/75 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-8 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Zone 1: Clean single-line brand wordmark */}
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[0.14em] text-[#F8FAFC] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent)]"
          >
            {clientConfig.companyName}
          </Link>

          {/* Zone 2: Primary navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent)] ${
                    isActive
                      ? "text-[#F8FAFC]"
                      : "text-[#A1A1AA] hover:text-[#F8FAFC]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--brand-accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Instagram + Primary CTA (Desktop) & Hamburger (Mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            {instagramHref && (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${clientConfig.companyName} on Instagram`}
                className="hidden h-10 w-10 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F8FAFC] md:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <Link
              href="/book"
              className="hidden items-center justify-center rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 md:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              Get Instant Quote
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/12 bg-[#18181B] text-[#F8FAFC] transition-colors hover:border-white/25 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col border-l border-white/10 bg-[#09090B] p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-[0.14em] text-[#F8FAFC]">
                  {clientConfig.logoText || clientConfig.companyName}
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] hover:text-[#F8FAFC]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between rounded-md px-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-[#18181B] text-[var(--brand-accent)]"
                          : "text-[#F8FAFC] hover:bg-[#18181B]/70"
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-auto space-y-3 border-t border-white/10 pt-6">
                <Link
                  href="/book"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[var(--brand-accent)] px-4 text-sm font-semibold text-[#09090B]"
                >
                  Get Instant Quote
                </Link>

                {hasPhone && telHref && (
                  <a
                    href={telHref}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-[#18181B] px-4 text-sm font-medium text-[#F8FAFC]"
                  >
                    <Phone className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
                    <span>Call {displayPhone}</span>
                  </a>
                )}

                {instagramHref && (
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 text-sm text-[#A1A1AA] hover:text-[#F8FAFC]"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    <span>{clientConfig.instagramHandle}</span>
                  </a>
                )}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
