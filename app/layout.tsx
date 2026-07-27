import type { Metadata, Viewport } from "next";
import { Young_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://julien-mercier-nutritionniste.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Julien Mercier — Nutritionniste rééducateur en nutrition | Dijon · Fontaine-lès-Dijon · Auxonne",
  description:
    "Julien Mercier, nutritionniste rééducateur en nutrition à Dijon, Fontaine-lès-Dijon et Auxonne. Mise en place d'une alimentation santé sans restriction : perte de poids, forme, performance sportive. Rééquilibrage alimentaire individualisé.",
  keywords: [
    "nutritionniste",
    "Dijon",
    "Fontaine-lès-Dijon",
    "Auxonne",
    "rééquilibrage alimentaire",
    "rééducation nutritionnelle",
    "perte de poids",
  ],
  openGraph: {
    title: "Julien Mercier — Nutritionniste rééducateur en nutrition",
    description:
      "Rééquilibrage alimentaire individualisé à Fontaine-lès-Dijon et Auxonne. Réussir sans trop de restrictions, sans frustration, sans faim.",
    url: siteUrl,
    siteName: "Julien Mercier — Nutritionniste",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Julien Mercier — Nutritionniste rééducateur en nutrition",
    description:
      "Rééquilibrage alimentaire individualisé à Fontaine-lès-Dijon et Auxonne.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: "/" },
  // Maquette de démonstration : le praticien et ses coordonnées sont fictifs, la page
  // ne doit pas concurrencer de vrais cabinets dans les résultats de recherche.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fcfbf7",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#fontaine`,
      name: "Julien Mercier — Nutritionniste rééducateur en nutrition",
      description:
        "Rééquilibrage alimentaire individualisé : perte de poids, forme, rhumatisme, optimisation de la performance sportive.",
      url: siteUrl,
      telephone: "+33639981234",
      email: "contact@example.com",
      priceRange: "30 € - 50 €",
      image: `${siteUrl}/photos/portrait-julien-mercier.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "12 rue des Lilas",
        postalCode: "21121",
        addressLocality: "Fontaine-lès-Dijon",
        addressCountry: "FR",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#auxonne`,
      name: "Julien Mercier — Nutritionniste rééducateur en nutrition (Auxonne)",
      url: siteUrl,
      telephone: "+33639981234",
      email: "contact@example.com",
      priceRange: "30 € - 50 €",
      address: {
        "@type": "PostalAddress",
        streetAddress: "45 route des Vergers",
        postalCode: "21130",
        addressLocality: "Villers-les-Pots",
        addressCountry: "FR",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${youngSerif.variable} ${hanken.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
