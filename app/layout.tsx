import type { Metadata, Viewport } from "next";
import "./globals.css";
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';

export const metadata: Metadata = {
  title: "Huria Tyres | Authorised BKT & Yokohama Dealer | Karnal",
  description:
    "Huria Tyres is an authorised BKT and Yokohama dealer located opposite Gurudwara, VPO Nigdhu, District Karnal, Haryana. Trusted for over 20 years for genuine tyres for bikes, cars, tractors and commercial vehicles.",
  keywords: [
    "tyre dealer Karnal",
    "BKT tyres Karnal",
    "Yokohama tyres Karnal",
    "tractor tyres Haryana",
    "BKT authorised dealer Nigdhu",
    "Huria Tyres",
    "VPO Nigdhu tyres",
    "tyre shop Karnal Haryana",
  ],
  authors: [{ name: "Huria Tyres" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Huria Tyres | Authorised BKT & Yokohama Dealer | Karnal",
    description:
      "Authorised BKT & Yokohama dealer — Opposite Gurudwara, VPO Nigdhu, Karnal, Haryana. 20+ years of trust.",
    type: "website",
    locale: "en_IN",
    siteName: "Huria Tyres",
  },
  twitter: {
    card: "summary_large_image",
    title: "Huria Tyres | Authorised BKT & Yokohama Dealer | Karnal",
    description:
      "Authorised BKT & Yokohama dealer in VPO Nigdhu, Karnal, Haryana. Trusted for 20+ years.",
  },
  alternates: {
    canonical: "https://huriatyres.com",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
};

const schemaOrgLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  name: "Huria Tyres",
  description:
    "Authorised BKT and Yokohama tyre dealer in VPO Nigdhu, Karnal, Haryana. Serving farmers, car owners, truck owners for 20+ years.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Opposite Gurudwara, VPO Nigdhu",
    addressLocality: "Nigdhu",
    addressRegion: "Haryana",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.38,
    longitude: 76.98,
  },
  telephone: ["+919896890033", "+917027800050"],
  openingDays: "Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday",
  priceRange: "₹₹",
  hasMap: "https://maps.google.com/?q=VPO+Nigdhu+District+Karnal+Haryana+India",
  sameAs: [],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgLocalBusiness) }}
        />
      </head>
      <body className="grain">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
