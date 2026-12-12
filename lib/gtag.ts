/**
 * Small helpers around the Google tag (gtag.js) for Google Ads conversion
 * tracking. The tag itself is loaded by components/consent/GoogleTag.tsx.
 */

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Where the visitor's cookie choice is remembered in their browser. */
export const CONSENT_STORAGE_KEY = "ia-cookie-consent";

/** Fired to reopen the cookie banner (e.g. from "Cookie settings" in the footer). */
export const OPEN_COOKIE_SETTINGS_EVENT = "ia:open-cookie-settings";

export type ConsentChoice = "granted" | "denied";

export function readConsent(): ConsentChoice | null {
  try {
    const v = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage can be blocked (private mode, strict settings); the choice
    // still applies for this page view.
  }
  applyConsent(choice);
}

/** Tell the Google tag what the visitor chose (Google Consent Mode v2). */
export function applyConsent(choice: ConsentChoice) {
  if (typeof window.gtag !== "function") return;
  window.gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  });
}

/** Convert a UK phone number to the +44 format Google expects. */
function toE164(phone: string): string | undefined {
  const digits = phone.replace(/[^\d+]/g, "");
  if (!digits) return undefined;
  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (digits.startsWith("0")) return `+44${digits.slice(1)}`;
  return undefined;
}

/**
 * Record a Google Ads conversion. Optional email/phone are passed as
 * enhanced-conversions data; the Google tag hashes them before sending and
 * Google only uses them if the visitor accepted advertising cookies.
 */
export function trackConversion(
  sendTo: string,
  userData?: { email?: string; phone?: string },
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (userData) {
    const email = userData.email?.trim().toLowerCase();
    const phone = userData.phone ? toE164(userData.phone) : undefined;
    if (email || phone) {
      window.gtag("set", "user_data", {
        ...(email ? { email } : {}),
        ...(phone ? { phone_number: phone } : {}),
      });
    }
  }
  window.gtag("event", "conversion", { send_to: sendTo });
}
