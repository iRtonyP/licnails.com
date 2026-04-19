import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://licnails.com"),
  title: {
    default: "Life In Color Nail Spa | Nail Salon in Murrysville, PA",
    template: "%s | Life In Color Nail Spa",
  },
  description:
    "Life In Color Nail Spa in Murrysville, PA. Expert solar nails, acrylics, gel manicures, gel pedicures, Gel-X, Poly Gel, dip powder & more. Walk-ins welcome. Call (724) 201-2299.",
  keywords: [
    "Life in Color Nails",
    "Life in Color Nail Spa",
    "Life In Color Nail Spa Murrysville",
    "LiC Nails",
    "licnails.com",
    "nail salon murrysville pa",
    "nail spa murrysville",
    "solar nails murrysville",
    "acrylic nails murrysville pa",
    "gel manicure murrysville",
    "gel pedicure murrysville",
    "nail salon near me",
    "nail salon westmoreland county",
    "gel x nails murrysville",
    "poly gel nails pittsburgh",
    "dip powder nails murrysville",
    "nail art murrysville pa",
    "4873 william penn hwy murrysville",
  ],
  authors: [{ name: "Life In Color Nail Spa" }],
  creator: "Life In Color Nail Spa",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://licnails.com",
    siteName: "Life In Color Nail Spa",
    title: "Life In Color Nail Spa | Nail Salon in Murrysville, PA",
    description:
      "Expert solar nails, acrylics, gel manicures, pedicures & more in Murrysville, PA. Walk-ins welcome · (724) 201-2299",
    images: [
      {
        url: "/lic-nails-logo.png",
        width: 1200,
        height: 630,
        alt: "Life In Color Nail Spa — Murrysville PA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Life In Color Nail Spa | Murrysville, PA",
    description:
      "Expert solar nails, acrylics, gel manicures, pedicures & more. Walk-ins welcome · (724) 201-2299",
    images: ["/lic-nails-logo.png"],
  },
  alternates: {
    canonical: "https://licnails.com",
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
};

// Local Business JSON-LD Schema
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  name: "Life In Color Nail Spa",
  image: "https://licnails.com/lic-nails-logo.png",
  "@id": "https://licnails.com",
  url: "https://licnails.com",
  telephone: "+17242012299",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4873 William Penn Hwy",
    addressLocality: "Murrysville",
    addressRegion: "PA",
    postalCode: "15668",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.4223471,
    longitude: -79.6628811,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "14:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "115",
  },
  sameAs: ["https://www.instagram.com/lifeincolornailspa"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
