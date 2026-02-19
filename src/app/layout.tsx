import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cryoflux.com"),
  title: {
    default: "CryoFlux | Wholesale Refrigerant Gas Supplier — USA & Europe",
    template: "%s | CryoFlux Refrigerant Supply",
  },
  description:
    "ISO-certified wholesale refrigerant gas supplier for commercial HVAC, industrial refrigeration, and cold chain operators. R-410A, R-22, R-134a, R-32 and more. Fast international delivery to the USA and Europe.",
  keywords: [
    "refrigerant gas supplier",
    "wholesale refrigerant",
    "R-410A supplier",
    "R-22 refrigerant",
    "R-134a supplier",
    "R-32 refrigerant",
    "industrial refrigerant",
    "HVAC refrigerant wholesale",
    "refrigerant distributor USA",
    "refrigerant supplier Europe",
    "buy refrigerant gas bulk",
    "commercial refrigerant supply",
  ],
  authors: [{ name: "CryoFlux International" }],
  creator: "CryoFlux International",
  publisher: "CryoFlux International",
  category: "Industrial Supply",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["en_GB", "de_DE", "fr_FR"],
    url: "https://www.cryoflux.com",
    siteName: "CryoFlux",
    title: "CryoFlux | Wholesale Refrigerant Gas Supplier — USA & Europe",
    description:
      "ISO-certified wholesale refrigerant gas supplier. R-410A, R-22, R-134a, R-32 and HFO blends for HVAC, cold chain, and industrial use. Request a quote in minutes.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CryoFlux — Wholesale Refrigerant Gas Supplier serving USA and Europe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CryoFlux | Wholesale Refrigerant Gas Supplier",
    description:
      "ISO-certified wholesale refrigerant gas supplier. R-410A, R-22, R-134a, R-32. Fast delivery to USA & Europe.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.cryoflux.com",
    languages: {
      "en-US": "https://www.cryoflux.com",
      "en-GB": "https://www.cryoflux.com/en-gb",
      "de-DE": "https://www.cryoflux.com/de",
      "fr-FR": "https://www.cryoflux.com/fr",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "REPLACE_WITH_GOOGLE_VERIFICATION_CODE",
    // bing: "REPLACE_WITH_BING_VERIFICATION_CODE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect for Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "CryoFlux International",
              url: "https://www.cryoflux.com",
              logo: "https://www.cryoflux.com/logo.png",
              description:
                "ISO-certified wholesale refrigerant gas supplier serving HVAC contractors, industrial operators, and distributors across the USA and Europe.",
              foundingDate: "2012",
              areaServed: [
                { "@type": "Country", name: "United States" },
                { "@type": "Country", name: "United Kingdom" },
                { "@type": "Country", name: "Germany" },
                { "@type": "Country", name: "France" },
                { "@type": "Country", name: "Netherlands" },
                { "@type": "Country", name: "Italy" },
                { "@type": "Country", name: "Spain" },
              ],
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+1-800-CRYOFLUX",
                  contactType: "sales",
                  areaServed: "US",
                  availableLanguage: "English",
                },
                {
                  "@type": "ContactPoint",
                  email: "supply@cryoflux.com",
                  contactType: "customer support",
                  availableLanguage: ["English", "German", "French"],
                },
              ],
              sameAs: [
                "https://www.linkedin.com/company/cryoflux",
              ],
              hasCredential: [
                { "@type": "EducationalOccupationalCredential", name: "ISO 9001:2015" },
                { "@type": "EducationalOccupationalCredential", name: "ISO 14001:2015" },
                { "@type": "EducationalOccupationalCredential", name: "EPA Section 608 Certified" },
                { "@type": "EducationalOccupationalCredential", name: "EU F-Gas Regulation Compliant" },
              ],
            }),
          }}
        />
      </head>
      <body>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
