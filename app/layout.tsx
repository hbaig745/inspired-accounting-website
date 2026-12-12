import type { Metadata } from "next";
import { Libre_Baskerville, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GoogleTag from "@/components/consent/GoogleTag";
import CookieBanner from "@/components/consent/CookieBanner";
import PhoneClickTracker from "@/components/consent/PhoneClickTracker";
import { getSearchIndex } from "@/lib/search";
import {
  SITE_URL,
  BUSINESS,
  GOOGLE_BUSINESS_PROFILE_URL,
  GOOGLE_SITE_VERIFICATION,
} from "@/lib/site";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-baskerville",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Inspired Accounting | Chartered Certified Accountants Leicester",
    template: "%s | Inspired Accounting",
  },
  description:
    "Inspired Accounting — Chartered Certified Accountants in Leicester. Expert tax, payroll, bookkeeping, and business advisory services for growing businesses.",
  keywords: [
    "accountants leicester",
    "chartered accountants",
    "ACCA accountants",
    "tax returns leicester",
    "bookkeeping leicester",
    "payroll services",
    "VAT returns",
    "business accountant",
  ],
  authors: [{ name: "Inspired Accounting" }],
  // "./" gives every page a self-referencing canonical on the live domain.
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Inspired Accounting",
    url: "./",
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
};

// LocalBusiness structured data, so Google can match the site to the
// practice's Google Business Profile (same name, address and phone).
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  description: BUSINESS.description,
  url: SITE_URL,
  logo: `${SITE_URL}${BUSINESS.logo}`,
  image: `${SITE_URL}${BUSINESS.logo}`,
  telephone: BUSINESS.telephone,
  foundingDate: BUSINESS.foundingDate,
  address: { "@type": "PostalAddress", ...BUSINESS.address },
  areaServed: "Leicester",
  sameAs: [
    ...BUSINESS.sameAs,
    ...(GOOGLE_BUSINESS_PROFILE_URL ? [GOOGLE_BUSINESS_PROFILE_URL] : []),
  ],
  ...(GOOGLE_BUSINESS_PROFILE_URL ? { hasMap: GOOGLE_BUSINESS_PROFILE_URL } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${libreBaskerville.variable} ${dmSans.variable}`}
    >
      <body className="antialiased">
        <Navbar searchIndex={getSearchIndex()} />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
        <PhoneClickTracker />
        <GoogleTag />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
