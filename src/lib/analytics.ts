"use client";

import { sendGAEvent } from "@next/third-parties/google";

type GAEventParams = Record<string, string | number | boolean | undefined>;

/**
 * Safely sends a custom GA4 event via @next/third-parties/google.
 * Silently no-ops if GA4 is unconfigured or blocked in the browser.
 */
export function trackEvent(eventName: string, params?: GAEventParams): void {
  try {
    if (typeof window === "undefined") return;
    sendGAEvent("event", eventName, params ?? {});
  } catch {
    // Ignore analytics errors so user flows are never interrupted
  }
}

/**
 * Updates Google Consent Mode analytics storage preference when a visitor
 * explicitly chooses "Essential Only" or "Accept All" in CookieConsent.
 */
export function updateAnalyticsConsent(granted: boolean): void {
  try {
    if (typeof window === "undefined") return;
    const gtag = (
      window as Window & {
        gtag?: (...args: unknown[]) => void;
      }
    ).gtag;
    if (typeof gtag === "function") {
      gtag("consent", "update", {
        analytics_storage: granted ? "granted" : "denied",
      });
    }
  } catch {
    // Ignore consent sync errors
  }
}
