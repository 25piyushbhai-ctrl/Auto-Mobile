import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { clientConfig } from "@/src/config/clientConfig";
import {
  buildLocalBusinessJsonLd,
  formatServiceAreasText,
  getCanonicalBaseUrl,
} from "@/src/utils/clientHelpers";
import { SiteShell } from "@/src/components/layout/SiteShell";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteTitle = `Premium Mobile Auto Detailing in ${clientConfig.city} | ${clientConfig.companyName}`;
const siteDescription = `Professional mobile auto detailing, paint correction, and ceramic coating in ${clientConfig.city} and ${formatServiceAreasText()}.`;
const baseUrl = getCanonicalBaseUrl();

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s | ${clientConfig.companyName}`,
  },
  description: siteDescription,
  ...(baseUrl ? { metadataBase: new URL(baseUrl) } : {}),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: clientConfig.companyName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = buildLocalBusinessJsonLd();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${manrope.variable} ${jetBrainsMono.variable} dark scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#09090B] font-[family-name:var(--font-sans)] tracking-[0.012em] text-[#F8FAFC] antialiased selection:bg-[#EAB308]/30 selection:text-[#F8FAFC]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
