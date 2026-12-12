import Script from "next/script";
import { GOOGLE_ADS_ID } from "@/lib/site";
import { CONSENT_STORAGE_KEY } from "@/lib/gtag";

/**
 * Loads the Google tag for Google Ads with Consent Mode v2. Rendered from the
 * root layout. Advertising storage is denied by default and only granted once
 * the visitor accepts in the cookie banner (see CookieBanner.tsx); a choice
 * saved on an earlier visit is applied before the tag sends anything.
 */
export default function GoogleTag() {
  return (
    <>
      {/* App Router: beforeInteractive is supported in the root layout, which renders this component. */}
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script id="google-consent-default" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
try {
  if (localStorage.getItem('${CONSENT_STORAGE_KEY}') === 'granted') {
    gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
  }
} catch (e) {}
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
