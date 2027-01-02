import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Cormorant_Garamond, Inter } from "next/font/google";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PartnerLogos } from "@/components/layout/PartnerLogos";
import { ReelStrip } from "@/components/layout/ReelStrip";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/shared/JsonLd";
import { SITE } from "@/lib/constants";
import { loadDestinationCatalog } from "@/lib/destinations/catalog";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});
const catalog = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "African Home Adventure Safaris · Private Kenya & Tanzania Safaris",
    template: "%s · African Home Adventure Safaris",
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: SITE.domain },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: SITE.name,
    images: [{ url: "/images/destinations/maasai-mara.png", alt: "Elephants at sunset on the Maasai Mara" }],
  },
};

const agency = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: SITE.name,
  url: SITE.domain,
  email: SITE.email,
  telephone: SITE.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: ["Kenya", "Tanzania"],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const visibleDestinationSlugs = (await loadDestinationCatalog()).map((item) => item.slug);
  return (
    <html lang="en" data-theme="aha" className={`${inter.variable} ${display.variable} ${catalog.variable}`}>
      <body className={`${catalog.className} min-w-0 overflow-x-hidden bg-white text-charcoal antialiased`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <SiteChrome>
          <Header visibleDestinationSlugs={visibleDestinationSlugs} />
        </SiteChrome>
        <main id="main">{children}</main>
        <SiteChrome>
          <ReelStrip />
          <PartnerLogos />
          <Footer />
          <FloatingActions />
        </SiteChrome>
        <JsonLd data={agency} />
      </body>
    </html>
  );
}
