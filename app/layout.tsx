import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { site, images } from "@/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
export const metadata: Metadata = {
  title: { default: `${site.businessName} | Roofing Contractor in ${site.city}, ${site.state}`, template: `%s | ${site.businessName}` },
  description: `Top-rated roof replacement, repair, storm damage and commercial roofing in ${site.city}, ${site.state}. Free inspections and insurance claim help.`,
  openGraph: { title: site.businessName, description: site.tagline, type: "website", images: [{ url: images.ogImage, width: 1200, height: 630 }] },
};
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const head = Barlow_Condensed({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-head", display: "swap" });
const jsonLd = {
  "@context": "https://schema.org", "@type": "RoofingContractor", name: site.businessName, telephone: site.phoneNumber, email: site.email,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.state }, areaServed: site.serviceAreas,
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating, reviewCount: site.reviewCount },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const t = site.themeColors;
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`} style={{ "--primary": t.primary, "--accent": t.accent, "--bg": t.background } as CSSProperties}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header /><main>{children}</main><Footer /><MobileBar />
      </body>
    </html>
  );
}
