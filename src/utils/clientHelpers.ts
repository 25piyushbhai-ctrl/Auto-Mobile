import { clientConfig } from "../config/clientConfig";
import { servicesData } from "../data/services";

export interface TrustBadgeItem {
  id: string;
  label: string;
  description: string;
  icon: "map-pin" | "droplets" | "shield" | "sparkles" | "calendar" | "award";
}

export function sanitizePhoneDigits(phone?: string): string {
  if (!phone) return "";
  return phone.replace(/[^\d]/g, "");
}

export function hasConfiguredPhone(config = clientConfig): boolean {
  const digits = sanitizePhoneDigits(config.phoneNumber);
  return digits.length >= 10 && !/x/i.test(config.phoneNumber || "");
}

export function getDisplayPhone(config = clientConfig): string {
  if (!config.phoneNumber || !config.phoneNumber.trim()) return "";
  const digits = sanitizePhoneDigits(config.phoneNumber);
  if (digits.length === 11 && digits.startsWith("1")) {
    return `(${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return config.phoneNumber.trim();
}

export function getPhoneHref(
  scheme: "tel" | "sms",
  body?: string,
  config = clientConfig
): string {
  if (!hasConfiguredPhone(config)) return "";
  const digits = sanitizePhoneDigits(config.phoneNumber);
  const e164 = digits.length === 10 ? `+1${digits}` : `+${digits}`;
  if (scheme === "tel") {
    return `tel:${e164}`;
  }
  if (body && body.trim()) {
    return `sms:${e164}?&body=${encodeURIComponent(body.trim())}`;
  }
  return `sms:${e164}`;
}

export function getWhatsAppHref(message?: string, config = clientConfig): string {
  if (!hasConfiguredPhone(config)) return "";
  const digits = sanitizePhoneDigits(config.phoneNumber);
  const waNumber = digits.length === 10 ? `1${digits}` : digits;
  const query = message && message.trim() ? `?text=${encodeURIComponent(message.trim())}` : "";
  return `https://wa.me/${waNumber}${query}`;
}

export function getInstagramHandle(config = clientConfig): string {
  const raw = (config.instagramHandle || "").trim();
  if (!raw) return "";
  return raw.startsWith("@") ? raw : `@${raw}`;
}

export function getInstagramHref(config = clientConfig): string {
  if (config.instagramUrl && config.instagramUrl.trim()) {
    return config.instagramUrl.trim();
  }
  const handle = getInstagramHandle(config).replace(/^@/, "");
  if (!handle) return "";
  return `https://instagram.com/${handle}`;
}

export function hasConfiguredEmail(config = clientConfig): boolean {
  return Boolean(config.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email.trim()));
}

export function getEmailHref(subject?: string, body?: string, config = clientConfig): string {
  if (!hasConfiguredEmail(config)) return "";
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const qs = params.toString();
  return `mailto:${config.email.trim()}${qs ? `?${qs}` : ""}`;
}

export function getYearsExperienceClaim(config = clientConfig): string | null {
  const years = Number(config.yearsInBusiness);
  if (!Number.isFinite(years) || years <= 0) return null;
  return `${Math.floor(years)}+ Years of Automotive Care`;
}

export function getServiceAreas(config = clientConfig): string[] {
  if (!Array.isArray(config.serviceAreas)) return [];
  return config.serviceAreas.map((area) => String(area).trim()).filter(Boolean);
}

export function formatServiceAreasText(config = clientConfig): string {
  const areas = getServiceAreas(config);
  if (areas.length === 0) return config.city || "North Texas";
  if (areas.length === 1) return areas[0];
  if (areas.length === 2) return `${areas[0]} & ${areas[1]}`;
  return `${areas.slice(0, -1).join(", ")}, & ${areas[areas.length - 1]}`;
}

export function formatCurrency(amount: number, config = clientConfig): string {
  const currency = config.currency || "USD";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function getTrustBadges(config = clientConfig): TrustBadgeItem[] {
  const badges: TrustBadgeItem[] = [];

  if (config.mobileServiceAvailable) {
    badges.push({
      id: "mobile-service",
      label: "We Come to Your Home or Office",
      description: "Self-contained mobile studio brought directly to your driveway or workplace.",
      icon: "map-pin",
    });
  }

  if (config.deionizedWaterAvailable) {
    badges.push({
      id: "deionized-water",
      label: "Spot-Free Deionized Water",
      description: "Mineral-free rinse filtration designed to prevent water spotting under Texas sun.",
      icon: "droplets",
    });
  }

  if (config.licensedAndInsured) {
    badges.push({
      id: "licensed-insured",
      label: "Licensed & Insured in Texas",
      description: "Verified Texas coverage for peace of mind with daily drivers and collector cars.",
      icon: "shield",
    });
  }

  badges.push({
    id: "paint-care",
    label: "Atelier-Grade Paint Care",
    description: "pH-neutral chemistry, swirl-safe wash methods, and calibrated machine polishing.",
    icon: "sparkles",
  });

  badges.push({
    id: "online-booking",
    label: "Streamlined Online Quotes",
    description: "Build an instant vehicle estimate and dispatch your booking request in under a minute.",
    icon: "calendar",
  });

  const expClaim = getYearsExperienceClaim(config);
  if (expClaim) {
    badges.push({
      id: "experience",
      label: expClaim,
      description: "Dedicated experience across luxury sedans, performance SUVs, and exotic finishes.",
      icon: "award",
    });
  }

  return badges;
}

export function getCanonicalBaseUrl(config = clientConfig): string {
  if (config.websiteUrl && config.websiteUrl.trim()) {
    return config.websiteUrl.trim().replace(/\/+$/, "");
  }
  if (typeof process !== "undefined" && process.env?.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, "");
  }
  return "";
}

export function buildLocalBusinessJsonLd(config = clientConfig): Record<string, unknown> {
  const baseUrl = getCanonicalBaseUrl(config);
  const areas = getServiceAreas(config);
  const instagramHref = getInstagramHref(config);
  const sameAs = [instagramHref, config.facebookUrl, config.googleReviewUrl]
    .map((u) => (u || "").trim())
    .filter(Boolean);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["AutomotiveBusiness", "LocalBusiness"],
    name: config.companyName,
    description: `Mobile auto detailing, paint correction, and ceramic coating serving ${config.city} and ${formatServiceAreasText(config)}.`,
    areaServed: areas.map((area) => ({
      "@type": "City",
      name: `${area}, TX`,
    })),
    priceRange: "$$",
  };

  if (baseUrl) {
    schema.url = baseUrl;
  }

  if (hasConfiguredPhone(config)) {
    schema.telephone = config.phoneNumber;
  }

  if (hasConfiguredEmail(config)) {
    schema.email = config.email;
  }

  if (config.businessAddress && config.businessAddress.trim()) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: config.businessAddress.trim(),
      addressLocality: config.city,
      addressRegion: "TX",
      addressCountry: "US",
    };
  }

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  if (config.businessHours && Object.keys(config.businessHours).length > 0) {
    schema.openingHours = Object.entries(config.businessHours).map(
      ([day, hours]) => `${day} ${hours}`
    );
  }

  return schema;
}

export function buildServicesJsonLd(config = clientConfig): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${config.companyName} Detailing Services`,
    itemListElement: servicesData.map((svc, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: svc.title,
        description: svc.shortDescription,
        provider: {
          "@type": "AutomotiveBusiness",
          name: config.companyName,
        },
        areaServed: getServiceAreas(config),
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  crumbs: Array<{ name: string; path: string }>,
  config = clientConfig
): Record<string, unknown> {
  const baseUrl = getCanonicalBaseUrl(config);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      ...(baseUrl ? { item: `${baseUrl}${crumb.path}` } : {}),
    })),
  };
}
