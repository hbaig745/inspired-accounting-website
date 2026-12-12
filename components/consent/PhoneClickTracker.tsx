"use client";

import { useEffect } from "react";
import { GOOGLE_ADS_CONVERSIONS } from "@/lib/site";
import { trackConversion } from "@/lib/gtag";

/** Counts a click on any of the site's phone links as a Google Ads conversion. */
export default function PhoneClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      if (target?.closest?.('a[href^="tel:"]')) {
        trackConversion(GOOGLE_ADS_CONVERSIONS.phoneClick);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
