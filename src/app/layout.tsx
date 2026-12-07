import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/business";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-brand",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: {
    default: "Mareşal Endüstri | Mühendislik · Alüminyum · Geri Dönüşüm · Yazılım",
    template: "%s | Mareşal Endüstri",
  },
  description:
    "Mareşal Endüstri: savunma ve havacılık sanayii için sertifikalı alüminyum levha, çubuk, boru ve profil tedariki, hassas kesim, mühendislik, metal geri dönüşüm ve yazılım çözümleri. Ankara İvedik OSB.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: BUSINESS.url,
    siteName: "Mareşal Endüstri",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
  },
  verification: BUSINESS.googleVerification
    ? { google: BUSINESS.googleVerification }
    : undefined,
};

function LocalBusinessJsonLd() {
  const hasAddress =
    BUSINESS.address.streetAddress ||
    BUSINESS.address.addressLocality ||
    BUSINESS.address.postalCode;

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BUSINESS.url}/#organization`,
    name: BUSINESS.legalName,
    alternateName: BUSINESS.name,
    url: BUSINESS.url,
    logo: `${BUSINESS.url}/logo.png`,
    description:
      "Savunma ve havacılık sanayii için sertifikalı alüminyum tedariki ve hassas kesim, mühendislik, metal geri dönüşüm ve yazılım çözümleri.",
    email: BUSINESS.email,
    telephone: BUSINESS.phone,
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.address.streetAddress || undefined,
        addressLocality: BUSINESS.address.addressLocality,
        addressRegion: BUSINESS.address.addressRegion || undefined,
        postalCode: BUSINESS.address.postalCode || undefined,
        addressCountry: BUSINESS.address.addressCountry,
      },
    }),
    ...(BUSINESS.googleMapsUrl && { hasMap: BUSINESS.googleMapsUrl }),
    ...(BUSINESS.sameAs.length > 0 && { sameAs: BUSINESS.sameAs }),
    areaServed: "TR",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        <LocalBusinessJsonLd />
        {children}
      </body>
    </html>
  );
}
