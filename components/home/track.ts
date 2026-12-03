type Params = Record<string, unknown>;

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

/**
 * Sends a homepage event to GA4 (or the dataLayer when gtag isn't loaded),
 * Microsoft Clarity and, unless `pixel` is false, the Meta Pixel. A missing or
 * failing tracker never breaks the page.
 */
export function track(name: string, params: Params = {}, { pixel = true } = {}) {
  try {
    const w = window as AnalyticsWindow;
    if (typeof w.gtag === "function") w.gtag("event", name, params);
    else (w.dataLayer = w.dataLayer || []).push({ event: name, ...params });
    if (pixel && typeof w.fbq === "function") w.fbq("trackCustom", name, params);
    if (typeof w.clarity === "function") w.clarity("event", name);
  } catch {
    // analytics must never break the page
  }
}
