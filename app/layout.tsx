import type { Metadata } from "next";
import { Mulish, JetBrains_Mono, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import DeferredChrome from "@/components/layout/DeferredChrome";
import { site } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";
import { BUSINESS_ID } from "@/lib/seo";
import StickyCommunities from "@/components/sections/StickyCommunities";
import ScrollProgress from "@/components/motion/ScrollProgress";
import ScrollCraftMount from "@/components/motion/ScrollCraftMount";
import GlassLight from "@/components/motion/GlassLight";
import ScrollToTop from "@/components/motion/ScrollToTop";
import { reloadToTop } from "@/components/motion/reloadToTop";

const mulish = Mulish({ subsets: ["latin"], variable: "--font-mulish", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", preload: false });
const hero = Barlow_Condensed({ subsets: ["latin"], variable: "--font-barlow", display: "optional", weight: ["700", "800", "900"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Bluffton & Hilton Head Pressure Washing | No BS Power Wash`,
    template: `%s | No BS Power Wash`,
  },
  description:
    "Owner-operated pressure washing and soft washing in Bluffton, Hilton Head Island, Beaufort, and the SC Lowcountry. Houses, roofs, driveways. Call 843-321-9345.",
  openGraph: {
    siteName: site.name,
    title: "No BS Power Wash | No Games. Just Clean.",
    description: "Pressure washing and soft washing across the South Carolina Lowcountry. Call or text 843-321-9345 for a free quote.",
    url: site.url,
    type: "website",
    locale: "en_US",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "No BS Power Wash: No Games. Just Clean. Pressure washer streams cutting clean paths across dark concrete, with the No BS emblem." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "No BS Power Wash | No Games. Just Clean.",
    description: "Pressure washing and soft washing across the South Carolina Lowcountry.",
    images: ["/social-share.jpg"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": BUSINESS_ID,
  name: site.name,
  legalName: site.legalName,
  alternateName: "No BS Power Wash",
  description:
    "Owner-operated pressure washing, power washing, and soft washing company serving homes and businesses in Bluffton, Hilton Head Island, Beaufort, Okatie, Hardeeville, and Ridgeland, South Carolina.",
  url: site.url,
  telephone: "+1-843-321-9345",
  email: site.email,
  logo: `${site.url}/brand/nobs-logo.webp`,
  image: [`${site.url}/social-share.jpg`, `${site.url}/results/clean-bright-vinyl-siding-after-a-house-wash.webp`],
  founder: { "@type": "Person", name: site.owner, jobTitle: "Owner" },
  address: { "@type": "PostalAddress", addressLocality: "Bluffton", addressRegion: "SC", addressCountry: "US" },
  areaServed: locations.map((l) => ({
    "@type": "City",
    name: l.cityName,
    containedInPlace: { "@type": "State", name: "South Carolina" },
    url: `${site.url}/service-areas/${l.slug}`,
  })),
  knowsAbout: ["Soft washing", "Pressure washing", "House washing", "Roof cleaning", "Concrete cleaning", "Algae and mildew removal", "Gloeocapsa magma roof streaks"],
  slogan: site.tagline,
  sameAs: site.socials.map((social) => social.href),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Exterior cleaning services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.shortName, url: `${site.url}/services/${s.slug}` },
    })),
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en-US",
  publisher: { "@id": BUSINESS_ID },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${mulish.variable} ${jetbrains.variable} ${hero.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: reloadToTop }} />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM-readable site summary" />
      </head>
      <body className="min-h-screen bg-ink text-white antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        {/* Global kinetic shader + chat launcher deferred after first paint */}
        <DeferredChrome />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-electric focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Nav />
        <ScrollProgress />
        <main id="main" className="relative">{children}</main>
        <Footer />
        <StickyCommunities />
        <ScrollCraftMount />
        <GlassLight />
        <ScrollToTop />
      </body>
    </html>
  );
}
