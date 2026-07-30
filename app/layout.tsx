import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const SITE = "https://novexa-global.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Novexa Global - Global Sourcing, Procurement & Trade",
    template: "%s · Novexa Global",
  },
  description:
    "Novexa Global connects businesses to vetted suppliers and manufacturers across 18+ countries - sourcing, quality verification, negotiation and delivery, managed end to end.",
  keywords: [
    "global sourcing",
    "procurement company India",
    "import export consulting",
    "supply chain support",
    "sourcing agent India",
    "vendor management",
  ],
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Novexa Global",
    title: "Novexa Global - Global Sourcing, Procurement & Trade",
    description:
      "Source products, verify suppliers, negotiate confidently and scale internationally with a sourcing partner that owns the outcome.",
  },
  twitter: { card: "summary_large_image", title: "Novexa Global", description: "Connecting businesses to global supply networks." },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Novexa Global Pvt Ltd",
  url: SITE,
  description: "International sourcing, procurement, import-export and supply chain solutions.",
  areaServed: "Worldwide",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${inter.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
