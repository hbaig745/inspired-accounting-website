/**
 * Single source of truth for the site's public address and business details.
 * Used by metadata (canonical URLs), robots.txt, sitemap.xml and the
 * LocalBusiness structured data, so Google sees one consistent name,
 * address and phone number (NAP) everywhere.
 */

/** The live domain, with no trailing slash. */
export const SITE_URL = "https://inspired-accounting.co.uk";

export const BUSINESS = {
  name: "Inspired Accounting",
  legalName: "Gower Accountancy (Midlands) Limited",
  description:
    "Chartered Certified Accountants in Leicester, regulated by ACCA. Tax, payroll, bookkeeping, VAT and business advisory services.",
  telephone: "+44 116 220 6019",
  foundingDate: "2006",
  address: {
    streetAddress: "250 Humberstone Road",
    addressLocality: "Leicester",
    postalCode: "LE5 0EG",
    addressCountry: "GB",
  },
  logo: "/logos/Inspired%20Accounting%20Logo%20Full%20Color.png",
  /** Official profiles, used as schema.org `sameAs` links. */
  sameAs: [
    "https://www.facebook.com/profile.php?id=61551728076860",
    "https://www.instagram.com/inspiredaccounts/",
    "https://www.youtube.com/channel/UC7gpYOBAohfXYGRA1zHJsXg",
    "https://www.tiktok.com/@inspiredaccounting",
  ],
};

/**
 * Google Business Profile link (the "Share" link from the profile, e.g.
 * https://maps.app.goo.gl/...). When set, it is added to the structured data
 * so Google ties the website and the profile together. Leave empty until known.
 */
export const GOOGLE_BUSINESS_PROFILE_URL = "https://share.google/Tyc1UnCF44Oc5f16r";

/**
 * Google Search Console HTML-tag verification code (the `content` value only).
 * Leave empty if the domain is verified by DNS instead.
 */
export const GOOGLE_SITE_VERIFICATION = "";

/**
 * Google Ads (account 877-744-0158). The tag only sets advertising cookies
 * after a visitor accepts them in the cookie banner (Google Consent Mode).
 */
export const GOOGLE_ADS_ID = "AW-18620252279";

/** Google Ads conversion actions ("send_to" values). */
export const GOOGLE_ADS_CONVERSIONS = {
  contactForm: "AW-18620252279/pbDTCJvas8odEPeA6q5F",
  phoneClick: "AW-18620252279/7JD4CMiltModEPeA6q5F",
};
