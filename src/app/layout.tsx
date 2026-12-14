import type { Metadata, Viewport } from "next";
import "./globals.css";
import { barlow, jakarta, source } from "./fonts";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { business, yearsInBusiness } from "@/content/site";
import { JsonLd, organizationJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Austin Roof Repair & Replacement Since 1979 | J-Conn Roofing", template: "%s | J-Conn Roofing" },
  description: `Family-owned Austin roofer for ${yearsInBusiness()} years. Roof leak repair, storm and hail damage, flat roofs and full re-roofs. Free, no-obligation estimates.`,
  openGraph: { type: "website", siteName: "J-Conn Roofing & Repair", locale: "en_US" },
  // Concept site: keep it out of search indexes so it never competes with J-Conn's real site.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#12263F", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${jakarta.variable} ${source.variable} ${barlow.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 rounded-lg bg-chartreuse-400 px-4 py-3 font-display font-bold text-navy-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
        <SiteHeader phone={business.phone} phoneHref={business.phoneHref} hours={business.hours.label} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <SiteFooter />
        <MobileCtaBar phoneHref={business.phoneHref} />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
