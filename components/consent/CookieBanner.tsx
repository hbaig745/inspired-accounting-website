"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  readConsent,
  saveConsent,
  type ConsentChoice,
} from "@/lib/gtag";

/**
 * Cookie banner: asks before any advertising cookies are set. Shown until the
 * visitor chooses, and again whenever "Cookie settings" is clicked.
 */
export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (readConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  function choose(choice: ConsentChoice) {
    saveConsent(choice);
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie choices"
      className="fixed inset-x-0 bottom-0 z-50 p-4 md:p-6 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-3xl bg-navy text-white border-t-4 border-[#A89B8C] shadow-2xl px-6 py-5 md:px-8 md:py-6">
        <h2 className="font-baskerville text-lg text-white">Your cookie choices</h2>
        <p className="mt-2 text-white/70 text-sm leading-relaxed">
          We use essential cookies to run this site. With your permission, we&apos;d also like to use
          Google Ads cookies to see which of our adverts lead to enquiries. We don&apos;t use them to
          build a profile of you. You can change your mind at any time — see our{" "}
          <Link
            href="/cookies"
            className="text-white underline underline-offset-2 decoration-white/40 hover:decoration-white"
          >
            Cookie Policy
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => choose("granted")}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-navy text-sm font-medium tracking-wide transition-colors duration-200 hover:bg-[rgb(238,234,229)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            Accept cookies
          </button>
          <button
            type="button"
            onClick={() => choose("denied")}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/30 text-white text-sm font-medium tracking-wide transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            Essential only
          </button>
        </div>
      </div>
    </div>
  );
}
